import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'fs';
import { basename } from 'path';

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false }
});

const OWNER = "ac2a414b-5b21-4598-8151-a359c81169bd";
const files = [
  'PROTOKOL_AGE_MySkinCode_Final.md',
  'PROTOKOL_CIC_MySkinCode_Final.md',
  'PROTOKOL_CIC_MySkinCode_Final_v2.md',
  'PROTOKOL_CIC_MySkinCode_Final_v3.md',
  'PROTOKOL_NOR_REM_MIX_MySkinCode_Final.md',
  'PROTOKOL_OIL_MySkinCode_Final.md',
  'PROTOKOL_SEB_MySkinCode_Final.md',
  'PROTOKOL_VAS_MySkinCode_Final.md',
  'PROTOKOL_VAS_MySkinCode_Final_v2.md',
  'PROTOKOL_XER_MySkinCode_Final.md',
];

const titles = {
  'PROTOKOL_AGE_MySkinCode_Final.md': 'Protokół AGE — Skóra dojrzała 40+ v1.0',
  'PROTOKOL_CIC_MySkinCode_Final.md': 'Protokół CIC — Skóra bliznowata v1.0',
  'PROTOKOL_CIC_MySkinCode_Final_v2.md': 'Protokół CIC — Skóra bliznowata v2.0',
  'PROTOKOL_CIC_MySkinCode_Final_v3.md': 'Protokół CIC — Skóra bliznowata v3.0',
  'PROTOKOL_NOR_REM_MIX_MySkinCode_Final.md': 'Protokoły NOR / REM / MIX v1.0',
  'PROTOKOL_OIL_MySkinCode_Final.md': 'Protokół OIL — Skóra tłusta v1.0',
  'PROTOKOL_SEB_MySkinCode_Final.md': 'Protokół SEB — Łojotokowa z Malassezia v1.0',
  'PROTOKOL_VAS_MySkinCode_Final.md': 'Protokół VAS — Naczynkowo-reaktywna v1.0',
  'PROTOKOL_VAS_MySkinCode_Final_v2.md': 'Protokół VAS — Naczynkowo-reaktywna v2.0',
  'PROTOKOL_XER_MySkinCode_Final.md': 'Protokół XER — Sucha skóra v1.0',
};

for (const f of files) {
  const buf = readFileSync(`/mnt/user-uploads/${f}`);
  const path = `${OWNER}/${Date.now()}-${f}`;
  const { error: upErr } = await supabase.storage.from('skin-docs').upload(path, buf, {
    contentType: 'text/markdown',
    upsert: false,
  });
  if (upErr) { console.error(f, upErr); continue; }
  const { error: dbErr } = await supabase.from('skin_documents').insert({
    owner_id: OWNER,
    title: titles[f],
    description: 'Protokół MySkinCode — baza wiedzy klasyfikacji MSC',
    storage_path: path,
    file_name: f,
    mime_type: 'text/markdown',
    size_bytes: buf.length,
  });
  if (dbErr) { console.error(f, dbErr); continue; }
  console.log('OK', f);
}
