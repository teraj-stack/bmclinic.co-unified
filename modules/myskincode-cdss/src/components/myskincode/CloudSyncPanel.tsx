import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { trackEvent, Events } from "@/lib/analytics";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const LS_KEY = "msc.session.cloud.v1";

export type CloudStepStatus = {
  takenAt: number;
  y: number;
  sharpness: number;
  contrast: number;
  stepLabel?: string;
};

export type CloudShot = {
  stepId: string;
  dataUrl: string;
  takenAt: number;
};

type Visit = { id: string; client_name: string; created_at: string };
type Session = { id: string; title: string; visit_id: string; created_at: string };

type Props = {
  persistedStatus: Record<string, CloudStepStatus>;
  shots: CloudShot[];
  onMerge: (entries: Record<string, CloudStepStatus>) => void;
  onRemove?: (stepId: string) => void;
};

function dataUrlToBlob(dataUrl: string): Blob {
  const [meta, b64] = dataUrl.split(",");
  const mime = /:([^;]+);/.exec(meta)?.[1] ?? "image/jpeg";
  const bin = atob(b64);
  const buf = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
  return new Blob([buf], { type: mime });
}

export function CloudSyncPanel({ persistedStatus, shots, onMerge, onRemove }: Props) {
  const [userId, setUserId] = useState<string | null>(null);
  const [visits, setVisits] = useState<Visit[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [visitId, setVisitId] = useState<string>("");
  const [sessionId, setSessionId] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [autoSync, setAutoSync] = useState(true);
  const [lastSyncAt, setLastSyncAt] = useState<number | null>(null);
  const [newTitle, setNewTitle] = useState("");

  const pushedRef = useRef<Record<string, number>>({}); // stepId -> takenAt pushed
  const uploadedPhotosRef = useRef<Set<string>>(new Set()); // stepId
  const persistedRef = useRef(persistedStatus);
  useEffect(() => { persistedRef.current = persistedStatus; }, [persistedStatus]);

  type Conflict = { stepId: string; local: CloudStepStatus; remote: CloudStepStatus };
  const [conflicts, setConflicts] = useState<Record<string, Conflict>>({});
  const [conflictOpen, setConflictOpen] = useState(false);

  const metricsDiffer = (a: CloudStepStatus, b: CloudStepStatus) => {
    const eps = 1e-3;
    return (
      Math.abs(a.y - b.y) > eps ||
      Math.abs(a.sharpness - b.sharpness) > eps ||
      Math.abs(a.contrast - b.contrast) > eps
    );
  };

  const queueConflict = useCallback((stepId: string, local: CloudStepStatus, remote: CloudStepStatus) => {
    setConflicts((prev) => ({ ...prev, [stepId]: { stepId, local, remote } }));
    setConflictOpen(true);
  }, []);

  // Auth
  useEffect(() => {
    let mounted = true;
    supabase.auth.getUser().then(({ data }) => {
      if (!mounted) return;
      setUserId(data.user?.id ?? null);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
      setUserId(s?.user?.id ?? null);
    });
    return () => { mounted = false; sub.subscription.unsubscribe(); };
  }, []);

  // Restore last selection
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) {
        const j = JSON.parse(raw);
        if (typeof j.visitId === "string") setVisitId(j.visitId);
        if (typeof j.sessionId === "string") setSessionId(j.sessionId);
        if (typeof j.autoSync === "boolean") setAutoSync(j.autoSync);
      }
    } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify({ visitId, sessionId, autoSync }));
    } catch { /* ignore */ }
  }, [visitId, sessionId, autoSync]);

  // Load visits when user known
  useEffect(() => {
    if (!userId) { setVisits([]); return; }
    setLoading(true);
    supabase.from("visits")
      .select("id, client_name, created_at")
      .order("created_at", { ascending: false })
      .limit(50)
      .then(({ data, error }) => {
        if (error) {
          toast.error("Nie udało się wczytać wizyt z chmury.", { description: error.message });
          setVisits([]);
        } else {
          setVisits((data ?? []) as Visit[]);
        }
        setLoading(false);
      });
  }, [userId]);

  // Load sessions when visit changes
  useEffect(() => {
    if (!visitId) { setSessions([]); return; }
    supabase.from("msc_sessions")
      .select("id, title, visit_id, created_at")
      .eq("visit_id", visitId)
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (error) {
          toast.error("Nie udało się wczytać sesji.", { description: error.message });
          setSessions([]);
        } else {
          setSessions((data ?? []) as Session[]);
        }
      });
  }, [visitId]);

  // Pull statuses on session change
  const pullStatuses = useCallback(async (sid: string) => {
    const { data, error } = await supabase.from("msc_step_statuses")
      .select("step_id, y, sharpness, contrast, taken_at")
      .eq("session_id", sid);
    if (error) {
      toast.error("Nie udało się pobrać statusów.", { description: error.message });
      return;
    }
    const entries: Record<string, CloudStepStatus> = {};
    const pushedMap: Record<string, number> = {};
    const detected: Conflict[] = [];
    const local = persistedRef.current;
    for (const row of data ?? []) {
      const takenAt = row.taken_at ? new Date(row.taken_at).getTime() : Date.now();
      const remote: CloudStepStatus = {
        takenAt,
        y: Number(row.y ?? 0),
        sharpness: Number(row.sharpness ?? 0),
        contrast: Number(row.contrast ?? 0),
      };
      const localEntry = local[row.step_id];
      const isDirty = localEntry && pushedRef.current[row.step_id] !== localEntry.takenAt;
      if (isDirty && metricsDiffer(localEntry, remote)) {
        // Local has unsynced changes that differ from cloud — flag as conflict
        detected.push({ stepId: row.step_id, local: localEntry, remote });
        // Keep local in state; do not include in entries to avoid clobbering
        pushedMap[row.step_id] = pushedRef.current[row.step_id] ?? takenAt;
        continue;
      }
      entries[row.step_id] = remote;
      pushedMap[row.step_id] = takenAt;
    }
    pushedRef.current = pushedMap;
    onMerge(entries);
    setLastSyncAt(Date.now());
    trackEvent(Events.SyncPull, { entries: Object.keys(entries).length, conflicts: detected.length });
    if (detected.length) {
      setConflicts((prev) => {
        const next = { ...prev };
        for (const c of detected) next[c.stepId] = c;
        return next;
      });
      setConflictOpen(true);
      toast.warning(`Wykryto ${detected.length} konflikt(ów) — wybierz strategię.`);
      trackEvent(Events.SyncConflictDetected, { count: detected.length, source: "pull" });
    } else {
      toast.success(`Wczytano ${Object.keys(entries).length} statusów z chmury.`);
    }
  }, [onMerge]);

  useEffect(() => {
    if (sessionId) void pullStatuses(sessionId);
    else { pushedRef.current = {}; uploadedPhotosRef.current = new Set(); }
  }, [sessionId, pullStatuses]);

  // Stable refs for realtime callbacks (channel subscribes once per session)
  const onMergeRef = useRef(onMerge);
  const onRemoveRef = useRef(onRemove);
  useEffect(() => { onMergeRef.current = onMerge; onRemoveRef.current = onRemove; }, [onMerge, onRemove]);

  const [realtimeStatus, setRealtimeStatus] = useState<"off" | "connecting" | "live" | "error">("off");

  // Realtime subscription: auto-refresh statuses for the selected session
  useEffect(() => {
    if (!sessionId) { setRealtimeStatus("off"); return; }
    setRealtimeStatus("connecting");
    const channel = supabase
      .channel(`msc_step_statuses:${sessionId}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "msc_step_statuses", filter: `session_id=eq.${sessionId}` },
        (payload) => {
          const evt = payload.eventType;
          if (evt === "DELETE") {
            const oldRow = payload.old as { step_id?: string } | null;
            const stepId = oldRow?.step_id;
            if (stepId) {
              delete pushedRef.current[stepId];
              uploadedPhotosRef.current.delete(stepId);
              onRemoveRef.current?.(stepId);
            }
            return;
          }
          const row = payload.new as {
            step_id?: string; y?: number | string | null; sharpness?: number | string | null;
            contrast?: number | string | null; taken_at?: string | null;
          } | null;
          if (!row?.step_id) return;
          const takenAt = row.taken_at ? new Date(row.taken_at).getTime() : Date.now();
          // Ignore echo of our own push (same takenAt already recorded)
          if (pushedRef.current[row.step_id] === takenAt) return;
          const remote: CloudStepStatus = {
            takenAt,
            y: Number(row.y ?? 0),
            sharpness: Number(row.sharpness ?? 0),
            contrast: Number(row.contrast ?? 0),
          };
          const localEntry = persistedRef.current[row.step_id];
          const isDirty = localEntry && pushedRef.current[row.step_id] !== localEntry.takenAt;
          if (isDirty && metricsDiffer(localEntry, remote)) {
            // Concurrent edit — do not overwrite local; let user choose strategy
            queueConflict(row.step_id, localEntry, remote);
            trackEvent(Events.SyncConflictDetected, { count: 1, source: "realtime" });
            return;
          }
          pushedRef.current[row.step_id] = takenAt;
          onMergeRef.current({ [row.step_id]: remote });
          setLastSyncAt(Date.now());
          trackEvent(Events.SyncRealtimeUpdate, { stepId: row.step_id });
        },
      )
      .subscribe((status) => {
        if (status === "SUBSCRIBED") setRealtimeStatus("live");
        else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") setRealtimeStatus("error");
        else if (status === "CLOSED") setRealtimeStatus("off");
      });
    return () => { void supabase.removeChannel(channel); };
  }, [sessionId]);



  const createSession = useCallback(async () => {
    if (!visitId || !userId) { toast.error("Wybierz wizytę."); return; }
    const title = (newTitle.trim() || `Sesja MSC ${new Date().toLocaleString("pl-PL")}`).slice(0, 200);
    const { data, error } = await supabase.from("msc_sessions")
      .insert({ visit_id: visitId, operator_id: userId, title })
      .select("id, title, visit_id, created_at")
      .single();
    if (error || !data) {
      toast.error("Nie udało się utworzyć sesji.", { description: error?.message });
      return;
    }
    setSessions((prev) => [data as Session, ...prev]);
    setSessionId(data.id);
    setNewTitle("");
    toast.success("Utworzono sesję w chmurze.");
  }, [visitId, userId, newTitle]);

  const uploadShot = useCallback(async (sid: string, shot: CloudShot): Promise<string | null> => {
    try {
      const blob = dataUrlToBlob(shot.dataUrl);
      const safeStep = shot.stepId.replace(/[^a-z0-9_-]/gi, "_");
      const path = `msc/${sid}/${safeStep}.jpg`;
      const { error } = await supabase.storage.from("skin-scans")
        .upload(path, blob, { upsert: true, contentType: blob.type || "image/jpeg" });
      if (error) {
        toast.error(`Nie udało się wysłać zdjęcia (${shot.stepId}).`, { description: error.message });
        return null;
      }
      return path;
    } catch (e) {
      toast.error("Błąd wysyłki zdjęcia.", { description: (e as Error).message });
      return null;
    }
  }, []);

  const pushOne = useCallback(async (sid: string, stepId: string, st: CloudStepStatus) => {
    const shot = shots.find((s) => s.stepId === stepId);
    let photoPath: string | null = null;
    if (shot && !uploadedPhotosRef.current.has(stepId)) {
      photoPath = await uploadShot(sid, shot);
      if (photoPath) uploadedPhotosRef.current.add(stepId);
    }
    const payload = {
      session_id: sid,
      step_id: stepId,
      y: st.y,
      sharpness: st.sharpness,
      contrast: st.contrast,
      taken_at: new Date(st.takenAt).toISOString(),
      photo_path: photoPath ?? null,
    };
    const { error } = await supabase.from("msc_step_statuses")
      .upsert(payload, { onConflict: "session_id,step_id" });
    if (error) {
      toast.error(`Nie zapisano statusu (${stepId}).`, { description: error.message });
      trackEvent(Events.SyncPush, { ok: false, stepId, withPhoto: photoPath !== null });
      return false;
    }
    pushedRef.current[stepId] = st.takenAt;
    trackEvent(Events.SyncPush, { ok: true, stepId, withPhoto: photoPath !== null });
    return true;
  }, [shots, uploadShot]);

  const pushAll = useCallback(async () => {
    if (!sessionId) { toast.error("Wybierz sesję."); return; }
    const keys = Object.keys(persistedStatus);
    if (!keys.length) { toast.info("Brak statusów do wysłania."); return; }
    setLoading(true);
    let ok = 0;
    for (const k of keys) {
      const success = await pushOne(sessionId, k, persistedStatus[k]);
      if (success) ok++;
    }
    setLoading(false);
    setLastSyncAt(Date.now());
    toast.success(`Wysłano ${ok}/${keys.length} statusów.`);
  }, [persistedStatus, sessionId, pushOne]);

  // Auto-sync: push dirty entries (skip those in conflict — user must decide first)
  useEffect(() => {
    if (!autoSync || !sessionId) return;
    const dirty: string[] = [];
    for (const [k, v] of Object.entries(persistedStatus)) {
      if (conflicts[k]) continue;
      if (pushedRef.current[k] !== v.takenAt) dirty.push(k);
    }
    if (!dirty.length) return;
    const t = setTimeout(async () => {
      for (const k of dirty) {
        await pushOne(sessionId, k, persistedStatus[k]);
      }
      setLastSyncAt(Date.now());
    }, 600);
    return () => clearTimeout(t);
  }, [autoSync, sessionId, persistedStatus, shots, pushOne]);

  const visitLabel = useMemo(() => {
    const v = visits.find((x) => x.id === visitId);
    if (!v) return "";
    return `${v.client_name} — ${new Date(v.created_at).toLocaleDateString("pl-PL")}`;
  }, [visits, visitId]);

  type Strategy = "overwrite" | "newer" | "merge";

  const resolveConflict = useCallback(async (c: Conflict, strategy: Strategy) => {
    if (!sessionId) return;
    let chosen: CloudStepStatus;
    let mustPush = false;
    if (strategy === "overwrite") {
      // Cloud wins — accept remote locally
      chosen = c.remote;
    } else if (strategy === "newer") {
      if (c.remote.takenAt >= c.local.takenAt) {
        chosen = c.remote;
      } else {
        chosen = c.local;
        mustPush = true;
      }
    } else {
      // Safe merge: best metrics + newest timestamp
      chosen = {
        takenAt: Math.max(c.local.takenAt, c.remote.takenAt),
        y: c.local.y || c.remote.y,
        sharpness: Math.max(c.local.sharpness, c.remote.sharpness),
        contrast: Math.max(c.local.contrast, c.remote.contrast),
      };
      mustPush = true;
    }
    pushedRef.current[c.stepId] = chosen.takenAt;
    onMergeRef.current({ [c.stepId]: chosen });
    if (mustPush) {
      await pushOne(sessionId, c.stepId, chosen);
    }
    setConflicts((prev) => {
      const next = { ...prev };
      delete next[c.stepId];
      return next;
    });
    trackEvent(Events.SyncConflictResolved, { strategy, stepId: c.stepId, pushed: mustPush });
  }, [sessionId, pushOne]);

  const resolveAll = useCallback(async (strategy: Strategy) => {
    const list = Object.values(conflicts);
    for (const c of list) {
      await resolveConflict(c, strategy);
    }
    setConflictOpen(false);
    toast.success(`Rozwiązano ${list.length} konflikt(ów).`);
  }, [conflicts, resolveConflict]);

  const fmtMetric = (n: number) => (Number.isFinite(n) ? n.toFixed(2) : "—");
  const fmtTime = (t: number) => new Date(t).toLocaleTimeString("pl-PL");



  if (!userId) {
    return (
      <div className="rounded-md border border-dashed p-3 text-xs text-muted-foreground">
        Zaloguj się, aby synchronizować sesję z chmurą (statusy + zdjęcia).
      </div>
    );
  }

  return (
    <div className="rounded-md border bg-card/50 p-3 text-xs">
      <div className="mb-2 flex items-center justify-between gap-2">
        <p className="font-medium">Synchronizacja z chmurą</p>
        <label className="flex items-center gap-1.5">
          <input
            type="checkbox"
            checked={autoSync}
            onChange={(e) => setAutoSync(e.target.checked)}
            className="h-3.5 w-3.5"
          />
          <span>Auto-zapis</span>
        </label>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <div>
          <Label className="text-[11px]">Wizyta</Label>
          <select
            value={visitId}
            onChange={(e) => { setVisitId(e.target.value); setSessionId(""); }}
            className="mt-1 w-full rounded border bg-background px-2 py-1.5 text-xs"
            disabled={loading || !visits.length}
          >
            <option value="">— wybierz wizytę —</option>
            {visits.map((v) => (
              <option key={v.id} value={v.id}>
                {v.client_name} ({new Date(v.created_at).toLocaleDateString("pl-PL")})
              </option>
            ))}
          </select>
          {!visits.length && !loading && (
            <p className="mt-1 text-[10px] text-muted-foreground">Brak wizyt — utwórz wizytę najpierw.</p>
          )}
        </div>

        <div>
          <Label className="text-[11px]">Sesja MSC</Label>
          <select
            value={sessionId}
            onChange={(e) => setSessionId(e.target.value)}
            className="mt-1 w-full rounded border bg-background px-2 py-1.5 text-xs"
            disabled={!visitId}
          >
            <option value="">— wybierz sesję —</option>
            {sessions.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title} ({new Date(s.created_at).toLocaleDateString("pl-PL")})
              </option>
            ))}
          </select>
        </div>
      </div>

      {visitId && (
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <input
            type="text"
            placeholder="Nazwa nowej sesji…"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="flex-1 min-w-[160px] rounded border bg-background px-2 py-1 text-xs"
            maxLength={200}
          />
          <Button size="sm" variant="outline" type="button" onClick={createSession} disabled={loading}>
            + Nowa sesja
          </Button>
        </div>
      )}

      {sessionId && (
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <Button size="sm" variant="outline" type="button" onClick={() => void pullStatuses(sessionId)} disabled={loading}>
            Pobierz z chmury
          </Button>
          <Button size="sm" variant="outline" type="button" onClick={() => void pushAll()} disabled={loading || !Object.keys(persistedStatus).length}>
            Wyślij wszystko
          </Button>
          {Object.keys(conflicts).length > 0 && (
            <Button
              size="sm"
              variant="destructive"
              type="button"
              onClick={() => setConflictOpen(true)}
            >
              Konflikty ({Object.keys(conflicts).length})
            </Button>
          )}
          <span
            className={
              "inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] " +
              (realtimeStatus === "live"
                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                : realtimeStatus === "connecting"
                ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                : realtimeStatus === "error"
                ? "bg-red-500/15 text-red-700 dark:text-red-300"
                : "bg-muted text-muted-foreground")
            }
            title="Status subskrypcji realtime"
          >
            <span
              className={
                "h-1.5 w-1.5 rounded-full " +
                (realtimeStatus === "live"
                  ? "bg-emerald-500 animate-pulse"
                  : realtimeStatus === "connecting"
                  ? "bg-amber-500"
                  : realtimeStatus === "error"
                  ? "bg-red-500"
                  : "bg-muted-foreground")
              }
            />
            {realtimeStatus === "live" ? "live" : realtimeStatus === "connecting" ? "łączenie…" : realtimeStatus === "error" ? "błąd" : "offline"}
          </span>
          <span className="text-[10px] text-muted-foreground">
            {visitLabel && `· ${visitLabel}`}
            {lastSyncAt && ` · sync: ${new Date(lastSyncAt).toLocaleTimeString("pl-PL")}`}
          </span>
        </div>
      )}

      <Dialog open={conflictOpen} onOpenChange={setConflictOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Wykryto konflikt równoczesnych edycji</DialogTitle>
            <DialogDescription>
              Lokalne zmiany różnią się od wersji w chmurze. Wybierz strategię — dla pojedynczego kroku
              lub dla wszystkich naraz.
            </DialogDescription>
          </DialogHeader>

          <div className="mb-3 flex flex-wrap gap-2 border-b pb-3">
            <span className="text-xs text-muted-foreground self-center mr-1">Zastosuj do wszystkich:</span>
            <Button size="sm" variant="outline" onClick={() => void resolveAll("overwrite")}>
              Nadpisz (chmura)
            </Button>
            <Button size="sm" variant="outline" onClick={() => void resolveAll("newer")}>
              Zachowaj nowsze
            </Button>
            <Button size="sm" variant="default" onClick={() => void resolveAll("merge")}>
              Scal bezpiecznie
            </Button>
          </div>

          <div className="max-h-[55vh] space-y-3 overflow-y-auto">
            {Object.values(conflicts).length === 0 && (
              <p className="text-sm text-muted-foreground">Brak aktywnych konfliktów.</p>
            )}
            {Object.values(conflicts).map((c) => {
              const newer = c.local.takenAt >= c.remote.takenAt ? "local" : "remote";
              return (
                <div key={c.stepId} className="rounded-md border p-3 text-xs">
                  <div className="mb-2 flex items-center justify-between">
                    <p className="font-medium">{c.stepId}</p>
                    <span className="text-[10px] text-muted-foreground">
                      Nowsze: {newer === "local" ? "lokalne" : "chmura"}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded border bg-muted/30 p-2">
                      <p className="mb-1 font-medium text-[11px]">Lokalne · {fmtTime(c.local.takenAt)}</p>
                      <p>y: {fmtMetric(c.local.y)}</p>
                      <p>ostrość: {fmtMetric(c.local.sharpness)}</p>
                      <p>kontrast: {fmtMetric(c.local.contrast)}</p>
                    </div>
                    <div className="rounded border bg-muted/30 p-2">
                      <p className="mb-1 font-medium text-[11px]">Chmura · {fmtTime(c.remote.takenAt)}</p>
                      <p>y: {fmtMetric(c.remote.y)}</p>
                      <p>ostrość: {fmtMetric(c.remote.sharpness)}</p>
                      <p>kontrast: {fmtMetric(c.remote.contrast)}</p>
                    </div>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <Button size="sm" variant="outline" onClick={() => void resolveConflict(c, "overwrite")}>
                      Nadpisz (chmura)
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => void resolveConflict(c, "newer")}>
                      Zachowaj nowsze
                    </Button>
                    <Button size="sm" onClick={() => void resolveConflict(c, "merge")}>
                      Scal bezpiecznie
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>

          <DialogFooter>
            <Button variant="ghost" onClick={() => setConflictOpen(false)}>
              Zamknij
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

