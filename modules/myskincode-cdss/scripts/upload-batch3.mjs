import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'fs';

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false }
});
const OWNER = "ac2a414b-5b21-4598-8151-a359c81169bd";

const items = [
  ['raportbadawczy-analizainynieryjnabiofizycznaiklinicznasystemulaserowegoareslitedm60non-crystaldiodelaser.txt', 'Raport badawczy — AresLite DM60 (Non-Crystal Diode Laser)', 'text/plain'],
  ['RISK_REGISTER_MySkinCode.md', 'Risk Register — MySkinCode v1.0', 'text/markdown'],
  ['Malassezia_łojotok_i_włosy_laserowe_terapie.docx', 'Malassezia, łojotok i włosy — terapie laserowe', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  ['MySkinCode-PierwszaStrona.pdf', 'MySkinCode — Pierwsza strona', 'application/pdf'],
];

for (const [f, title, mime] of items) {
  const buf = readFileSync(`/mnt/user-uploads/${f}`);
  const path = `${OWNER}/${Date.now()}-${f}`;
  const { error: upErr } = await supabase.storage.from('skin-docs').upload(path, buf, { contentType: mime, upsert: false });
  if (upErr) { console.error(f, upErr); continue; }
  const { error: dbErr } = await supabase.from('skin_documents').insert({
    owner_id: OWNER, title, description: 'Dokument bazy wiedzy MySkinCode',
    storage_path: path, file_name: f, mime_type: mime, size_bytes: buf.length,
  });
  if (dbErr) { console.error(f, dbErr); continue; }
  console.log('OK', f);
}
