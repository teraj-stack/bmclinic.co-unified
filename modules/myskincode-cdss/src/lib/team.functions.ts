import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

const CreateOperatorSchema = z.object({
  email: z.string().trim().email().max(255),
  password: z.string().min(8).max(72),
  full_name: z.string().trim().min(1).max(120),
  center: z.string().trim().min(1).max(120),
});

export const createOperator = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => CreateOperatorSchema.parse(input))
  .handler(async ({ data, context }) => {
    const { userId } = context;

    // Verify caller is admin
    const { data: roles, error: rolesErr } = await supabaseAdmin
      .from("user_roles")
      .select("role")
      .eq("user_id", userId);
    if (rolesErr) {
      console.error("createOperator: roles lookup failed", rolesErr);
      throw new Error("Nie udało się zweryfikować uprawnień.");
    }
    const isAdmin = (roles ?? []).some((r) => r.role === "admin");
    if (!isAdmin) throw new Error("Tylko administrator może dodawać operatorów.");

    const { data: created, error } = await supabaseAdmin.auth.admin.createUser({
      email: data.email,
      password: data.password,
      email_confirm: true,
      user_metadata: { full_name: data.full_name, center: data.center },
    });
    if (error) {
      console.error("createOperator: createUser failed", error);
      throw new Error("Nie udało się utworzyć operatora.");
    }

    return { id: created.user?.id, email: created.user?.email };
  });

export const listTeam = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { userId } = context;
    const { data: roles } = await supabaseAdmin
      .from("user_roles")
      .select("role")
      .eq("user_id", userId);
    const isAdmin = (roles ?? []).some((r) => r.role === "admin");
    if (!isAdmin) throw new Error("Brak uprawnień.");

    const { data: profiles, error } = await supabaseAdmin
      .from("profiles")
      .select("id, full_name, center, email, created_at")
      .order("created_at", { ascending: false });
    if (error) {
      console.error("listTeam: profiles fetch failed", error);
      throw new Error("Nie udało się załadować zespołu.");
    }

    const { data: allRoles } = await supabaseAdmin.from("user_roles").select("user_id, role");
    const roleMap = new Map<string, string[]>();
    (allRoles ?? []).forEach((r) => {
      const arr = roleMap.get(r.user_id) ?? [];
      arr.push(r.role);
      roleMap.set(r.user_id, arr);
    });

    return (profiles ?? []).map((p) => ({ ...p, roles: roleMap.get(p.id) ?? [] }));
  });

const SetRoleSchema = z.object({
  user_id: z.string().uuid(),
  role: z.enum(["admin", "operator"]),
  grant: z.boolean(),
});

async function assertAdmin(userId: string) {
  const { data: roles, error } = await supabaseAdmin
    .from("user_roles")
    .select("role")
    .eq("user_id", userId);
  if (error) throw new Error("Nie udało się zweryfikować uprawnień.");
  if (!(roles ?? []).some((r) => r.role === "admin")) {
    throw new Error("Tylko administrator może zarządzać rolami.");
  }
}

export const setUserRole = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => SetRoleSchema.parse(input))
  .handler(async ({ data, context }) => {
    await assertAdmin(context.userId);

    if (data.grant) {
      const { error } = await supabaseAdmin
        .from("user_roles")
        .upsert(
          { user_id: data.user_id, role: data.role },
          { onConflict: "user_id,role", ignoreDuplicates: true },
        );
      if (error) {
        console.error("setUserRole: grant failed", error);
        throw new Error("Nie udało się nadać roli.");
      }
    } else {
      // Prevent removing the last admin
      if (data.role === "admin") {
        const { data: admins } = await supabaseAdmin
          .from("user_roles")
          .select("user_id")
          .eq("role", "admin");
        const remaining = (admins ?? []).filter((a) => a.user_id !== data.user_id);
        if (remaining.length === 0) {
          throw new Error("Nie można odebrać roli ostatniemu administratorowi.");
        }
      }
      const { error } = await supabaseAdmin
        .from("user_roles")
        .delete()
        .eq("user_id", data.user_id)
        .eq("role", data.role);
      if (error) {
        console.error("setUserRole: revoke failed", error);
        throw new Error("Nie udało się odebrać roli.");
      }
    }

    return { ok: true };
  });
