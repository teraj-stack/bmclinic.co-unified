import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth-context";
import { createOperator, listTeam, setUserRole } from "@/lib/team.functions";

export const Route = createFileRoute("/_authenticated/team")({
  component: TeamPage,
});

interface Member {
  id: string;
  full_name: string | null;
  center: string | null;
  email: string | null;
  roles: string[];
}

function TeamPage() {
  const { isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const fetchTeam = useServerFn(listTeam);
  const createFn = useServerFn(createOperator);
  const setRoleFn = useServerFn(setUserRole);
  const [members, setMembers] = useState<Member[]>([]);
  const [roleBusy, setRoleBusy] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [center, setCenter] = useState("");

  useEffect(() => {
    if (!loading && !isAdmin) navigate({ to: "/visits" });
  }, [loading, isAdmin, navigate]);

  const load = async () => {
    try {
      const data = await fetchTeam();
      setMembers(data as Member[]);
    } catch (e) {
      toast.error("Nie udało się załadować zespołu", { description: (e as Error).message });
    }
  };

  useEffect(() => { if (isAdmin) void load(); }, [isAdmin]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await createFn({
        data: {
          email: email.trim(),
          password,
          full_name: fullName.trim(),
          center: center.trim(),
        },
      });
      toast.success("Operator dodany", { description: `${fullName.trim()} może się teraz zalogować.` });
      setEmail(""); setPassword(""); setFullName(""); setCenter("");
      void load();
    } catch (e) {
      toast.error("Nie dodano operatora", { description: (e as Error).message });
    } finally {
      setBusy(false);
    }
  };

  if (!isAdmin) return null;

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 pb-32">
      <h1 className="font-display text-2xl gold-gradient">Zespół</h1>

      <form onSubmit={handleSubmit} className="mt-6 grid gap-3 rounded-lg border border-border bg-card p-4 sm:grid-cols-2">
        <h2 className="sm:col-span-2 font-medium">Dodaj operatora</h2>
        <input required type="email" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)}
          className="rounded-md border border-border bg-background px-3 py-3 text-base" />
        <input required type="text" placeholder="Imię i nazwisko" maxLength={120} value={fullName} onChange={(e) => setFullName(e.target.value)}
          className="rounded-md border border-border bg-background px-3 py-3 text-base" />
        <input required type="text" placeholder="Centrum / gabinet" maxLength={120} value={center} onChange={(e) => setCenter(e.target.value)}
          className="rounded-md border border-border bg-background px-3 py-3 text-base" />
        <input required type="password" placeholder="Hasło tymczasowe (min. 8 znaków)" minLength={8} value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="rounded-md border border-border bg-background px-3 py-3 text-base" />
        <button type="submit" disabled={busy}
          className="sm:col-span-2 rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground disabled:opacity-50">
          {busy ? "Tworzenie…" : "Dodaj operatora"}
        </button>
      </form>

      <h2 className="mt-8 font-display text-lg">Członkowie</h2>
      <p className="mt-2 text-xs text-muted-foreground">
        Administrator zarządza zespołem i rolami. Operator korzysta z aplikacji bez dostępu do panelu zarządzania.
      </p>
      <ul className="mt-3 space-y-2">
        {members.map((m) => {
          const isAdminRow = m.roles.includes("admin");
          const isOperatorRow = m.roles.includes("operator");
          const toggleRole = async (role: "admin" | "operator", grant: boolean) => {
            const key = `${m.id}:${role}`;
            setRoleBusy(key);
            try {
              await setRoleFn({ data: { user_id: m.id, role, grant } });
              toast.success(grant ? `Nadano rolę ${role}` : `Odebrano rolę ${role}`);
              void load();
            } catch (e) {
              toast.error("Nie udało się zmienić roli", { description: (e as Error).message });
            } finally {
              setRoleBusy(null);
            }
          };
          return (
            <li key={m.id} className="rounded-lg border border-border bg-card px-4 py-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="truncate font-medium">{m.full_name || m.email}</div>
                  <div className="truncate text-xs text-muted-foreground">
                    {m.email} · {m.center || "—"}
                  </div>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {m.roles.length === 0 ? (
                      <span className="rounded-full bg-muted px-2 py-1 text-[10px] uppercase tracking-wide text-muted-foreground">brak ról</span>
                    ) : (
                      m.roles.map((r) => (
                        <span key={r} className={`rounded-full px-2 py-1 text-[10px] uppercase tracking-wide ${r === "admin" ? "bg-primary/20 text-primary" : "bg-muted"}`}>{r}</span>
                      ))
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={roleBusy !== null}
                    onClick={() => void toggleRole("admin", !isAdminRow)}
                    className={`rounded-md border px-3 py-2 text-xs font-medium disabled:opacity-50 ${isAdminRow ? "border-destructive/40 text-destructive" : "border-border"}`}
                  >
                    {roleBusy === `${m.id}:admin` ? "…" : isAdminRow ? "Odbierz admin" : "Nadaj admin"}
                  </button>
                  <button
                    type="button"
                    disabled={roleBusy !== null}
                    onClick={() => void toggleRole("operator", !isOperatorRow)}
                    className={`rounded-md border px-3 py-2 text-xs font-medium disabled:opacity-50 ${isOperatorRow ? "border-destructive/40 text-destructive" : "border-border"}`}
                  >
                    {roleBusy === `${m.id}:operator` ? "…" : isOperatorRow ? "Odbierz operator" : "Nadaj operator"}
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
