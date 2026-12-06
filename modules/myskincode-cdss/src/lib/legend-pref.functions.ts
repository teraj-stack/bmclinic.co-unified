import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const getLegendCollapsed = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<{ collapsed: boolean }> => {
    const { data, error } = await context.supabase
      .from("profiles")
      .select("legend_collapsed")
      .eq("id", context.userId)
      .maybeSingle();
    if (error) throw error;
    return { collapsed: Boolean(data?.legend_collapsed) };
  });

export const setLegendCollapsed = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { collapsed: boolean }) => ({
    collapsed: Boolean(input.collapsed),
  }))
  .handler(async ({ data, context }): Promise<{ collapsed: boolean }> => {
    const { error } = await context.supabase
      .from("profiles")
      .update({ legend_collapsed: data.collapsed })
      .eq("id", context.userId);
    if (error) throw error;
    return { collapsed: data.collapsed };
  });
