/**
 * Server fns dla modułu "Historia ustawień urządzeń".
 *
 * - listEntries: pobiera wpisy bieżącego użytkownika (lub wszystkie dla admina,
 *   reguły RLS pilnują widoczności). Może filtrować po visit_id.
 * - createEntry: zapisuje nowy wpis + opcjonalne zdjęcia (uploadowane lub
 *   wskazane referencje do zdjęć wizyt).
 * - deleteEntry: usuwa wpis (kaskada usuwa zdjęcia z tabeli i — przy
 *   uploadowanych — z bucketu).
 *
 * Uploady plików robimy po stronie klienta (browserowym `supabase` z tokenem
 * sesji), żeby nie strumieniować dużych binarek przez RPC. Tutaj zapisujemy
 * tylko *ścieżki* zwrócone przez upload + ewentualne referencje.
 */
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { DeviceKind } from "@/lib/device-presets";

const deviceKindSchema = z.enum(["cl300", "pico", "plasma"]);

const visitPhotoRefSchema = z.object({
  visit_id: z.string().uuid(),
  path: z.string().min(1).max(500),
  thumb_path: z.string().min(1).max(500).optional(),
});

const photoInputSchema = z
  .object({
    storage_path: z.string().min(1).max(500).optional(),
    visit_photo_ref: visitPhotoRefSchema.optional(),
    caption: z.string().trim().max(200).optional(),
  })
  .refine((p) => Boolean(p.storage_path) || Boolean(p.visit_photo_ref), {
    message: "Zdjęcie musi mieć storage_path lub visit_photo_ref.",
  });

const createEntryInput = z.object({
  device_kind: deviceKindSchema,
  device_label: z.string().trim().max(120).optional(),
  visit_id: z.string().uuid().optional(),
  params: z.record(z.string(), z.unknown()).default({}),
  description: z.string().trim().max(4000).optional(),
  photos: z.array(photoInputSchema).max(20).default([]),
});

export type CreateEntryInput = z.input<typeof createEntryInput>;

export const listDeviceSettingsEntries = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { visit_id?: string; device_kind?: DeviceKind; limit?: number }) =>
    z
      .object({
        visit_id: z.string().uuid().optional(),
        device_kind: deviceKindSchema.optional(),
        limit: z.number().int().min(1).max(200).default(50),
      })
      .parse(input ?? {}),
  )
  .handler(async ({ data, context }) => {
    let q = context.supabase
      .from("device_settings_entries")
      .select(
        "id, user_id, visit_id, device_kind, device_label, params, description, created_at, updated_at, device_settings_photos(id, storage_path, visit_photo_ref, caption, sort_order)",
      )
      .order("created_at", { ascending: false })
      .limit(data.limit);
    if (data.visit_id) q = q.eq("visit_id", data.visit_id);
    if (data.device_kind) q = q.eq("device_kind", data.device_kind);
    const { data: rows, error } = await q;
    if (error) throw new Error(error.message);
    return { entries: rows ?? [] };
  });

export const createDeviceSettingsEntry = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: CreateEntryInput) => createEntryInput.parse(input))
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;
    const { data: inserted, error } = await supabase
      .from("device_settings_entries")
      .insert({
        user_id: userId,
        visit_id: data.visit_id ?? null,
        device_kind: data.device_kind,
        device_label: data.device_label ?? null,
        params: JSON.parse(JSON.stringify(data.params)),
        description: data.description ?? null,
      })
      .select("id")
      .single();
    if (error) throw new Error(error.message);

    if (data.photos.length > 0) {
      const rows = data.photos.map((p, idx) => ({
        entry_id: inserted.id,
        storage_path: p.storage_path ?? null,
        visit_photo_ref: p.visit_photo_ref ?? null,
        caption: p.caption ?? null,
        sort_order: idx,
      }));
      const { error: photoErr } = await supabase.from("device_settings_photos").insert(rows);
      if (photoErr) {
        // Rollback wpisu, gdy zdjęcia nie wpadły
        await supabase.from("device_settings_entries").delete().eq("id", inserted.id);
        throw new Error(photoErr.message);
      }
    }

    return { id: inserted.id };
  });

export const deleteDeviceSettingsEntry = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { id: string }) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    // Pobierz uploadowane ścieżki, żeby też je usunąć z bucketu.
    const { data: photos } = await context.supabase
      .from("device_settings_photos")
      .select("storage_path")
      .eq("entry_id", data.id);

    const uploaded = (photos ?? [])
      .map((p) => p.storage_path)
      .filter((s): s is string => typeof s === "string" && s.length > 0);

    if (uploaded.length > 0) {
      await context.supabase.storage.from("device-settings-photos").remove(uploaded);
    }

    const { error } = await context.supabase
      .from("device_settings_entries")
      .delete()
      .eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });
