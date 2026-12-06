import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import {
  requireAdminFn,
  classifyAdminGuardError,
} from "@/lib/admin-guard.functions";
import { ForbiddenView, UnauthenticatedView } from "@/routes/msc-matrix";

type Guard = "ok" | "unauthenticated" | "forbidden" | "unknown";

export const Route = createFileRoute("/_authenticated/symulator-admin")({
  ssr: false,
  loader: async (): Promise<{ guard: Guard }> => {
    try {
      const res = await requireAdminFn();
      if (res.ok) return { guard: "ok" };
      return { guard: res.reason };
    } catch (err) {
      return { guard: classifyAdminGuardError(err) };
    }
  },
  component: SymulatorAdminGuarded,
  pendingComponent: () => (
    <main className="mx-auto flex min-h-[50vh] max-w-3xl items-center justify-center px-4 py-16">
      <p className="text-sm text-muted-foreground">Sprawdzanie uprawnień…</p>
    </main>
  ),
  errorComponent: () => (
    <main className="mx-auto max-w-2xl px-4 py-20 text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Błąd</p>
      <h1 className="mt-3 text-2xl font-semibold sm:text-3xl">
        Nie udało się załadować strefy admina
      </h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Spróbuj odświeżyć stronę. Jeśli problem się powtarza, wyloguj się i zaloguj ponownie.
      </p>
    </main>
  ),
});

function SymulatorAdminGuarded() {
  const { guard } = Route.useLoaderData();
  if (guard === "unauthenticated") return <UnauthenticatedView />;
  if (guard !== "ok") return <ForbiddenView />;
  return <SymulatorAdmin />;
}

type Video = {
  id: string;
  url: string;
  caption: string;
  sort_order: number;
};

function SymulatorAdmin() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [caption, setCaption] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [url, setUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    const { data, error } = await (supabase as any)
      .from("symulator_videos")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });
    if (error) setError(error.message);
    setVideos(((data as unknown) as Video[]) ?? []);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!caption.trim()) {
      setError("Podaj podpis filmu.");
      return;
    }
    if (!file && !url.trim()) {
      setError("Wybierz plik lub podaj URL.");
      return;
    }
    setUploading(true);
    try {
      let finalUrl = url.trim();
      if (file) {
        const ext = file.name.split(".").pop() || "mp4";
        const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
        const { error: upErr } = await supabase.storage
          .from("symulator-videos")
          .upload(path, file, { contentType: file.type, upsert: false });
        if (upErr) throw upErr;
        const { data } = supabase.storage.from("symulator-videos").getPublicUrl(path);
        finalUrl = data.publicUrl;
      }
      const nextOrder = (videos[videos.length - 1]?.sort_order ?? 0) + 10;
      const { error: insErr } = await (supabase as any)
        .from("symulator_videos")
        .insert({ url: finalUrl, caption: caption.trim(), sort_order: nextOrder });
      if (insErr) throw insErr;
      setCaption("");
      setUrl("");
      setFile(null);
      (document.getElementById("file-input") as HTMLInputElement | null)?.value &&
        ((document.getElementById("file-input") as HTMLInputElement).value = "");
      await load();
    } catch (e: any) {
      setError(e.message ?? "Nie udało się zapisać.");
    } finally {
      setUploading(false);
    }
  }

  async function updateRow(id: string, patch: Partial<Video>) {
    await (supabase as any).from("symulator_videos").update(patch).eq("id", id);
    await load();
  }

  async function remove(id: string) {
    if (!confirm("Usunąć film?")) return;
    await (supabase as any).from("symulator_videos").delete().eq("id", id);
    await load();
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold sm:text-3xl">Filmy symulatora</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Dodaj kolejne filmy — pojawią się na stronie{" "}
            <Link to="/symulator" className="underline">
              /symulator
            </Link>
            .
          </p>
        </div>
      </header>

      <form
        onSubmit={handleAdd}
        className="mb-8 space-y-3 rounded-xl border border-border bg-card p-4"
      >
        <div>
          <label className="block text-sm font-medium">Podpis</label>
          <input
            type="text"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="np. Laser pikosekundowy 532 nm"
            className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Plik wideo (MP4/WebM, do 100 MB)</label>
          <input
            id="file-input"
            type="file"
            accept="video/mp4,video/webm,video/quicktime"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="mt-1 block w-full text-sm"
          />
        </div>
        <div className="text-center text-xs text-muted-foreground">— lub —</div>
        <div>
          <label className="block text-sm font-medium">URL filmu</label>
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://…"
            className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
          />
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
        <button
          type="submit"
          disabled={uploading}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
        >
          {uploading ? "Zapisywanie…" : "Dodaj film"}
        </button>
      </form>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Filmy z bazy ({videos.length})</h2>
        {loading ? (
          <p className="text-sm text-muted-foreground">Ładowanie…</p>
        ) : videos.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Brak filmów w bazie. Strona /symulator pokazuje wbudowane filmy.
          </p>
        ) : (
          <ul className="space-y-3">
            {videos.map((v) => (
              <li key={v.id} className="rounded-lg border border-border bg-card p-3">
                <video
                  src={v.url}
                  controls
                  preload="metadata"
                  className="mb-2 w-full max-w-sm rounded border border-border bg-black"
                />
                <div className="grid gap-2 sm:grid-cols-[1fr_100px_auto]">
                  <input
                    defaultValue={v.caption}
                    onBlur={(e) =>
                      e.target.value !== v.caption &&
                      updateRow(v.id, { caption: e.target.value })
                    }
                    className="rounded border border-border bg-background px-2 py-1 text-sm"
                  />
                  <input
                    type="number"
                    defaultValue={v.sort_order}
                    onBlur={(e) => {
                      const n = Number(e.target.value);
                      if (n !== v.sort_order) updateRow(v.id, { sort_order: n });
                    }}
                    className="rounded border border-border bg-background px-2 py-1 text-sm"
                  />
                  <button
                    onClick={() => remove(v.id)}
                    className="rounded bg-destructive px-3 py-1 text-sm text-destructive-foreground"
                  >
                    Usuń
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
