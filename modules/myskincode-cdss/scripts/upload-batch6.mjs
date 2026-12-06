import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'fs';

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false },
});
const OWNER = 'ac2a414b-5b21-4598-8151-a359c81169bd';

const files = [
  ['PROTOKÓŁ_VAS_Vascularis_-_Naczynkowo-Reaktywna_v1.0.pdf', 'Protokół VAS (Vascularis – Naczynkowo-Reaktywna) v1.0', 'application/pdf'],
  ['Urządzenia_razem_razem.pages', 'Urządzenia razem', 'application/vnd.apple.pages'],
  ['Zaawansowane_protokoły_razem.pages', 'Zaawansowane protokoły razem', 'application/vnd.apple.pages'],
];

for (const [fname, title, mime] of files) {
  const buf = readFileSync(`/mnt/user-uploads/${fname}`);
  const safe = fname.normalize('NFKD').replace(/[^\x00-\x7F]/g, '_').replace(/\s+/g, '_');
  const path = `${OWNER}/${Date.now()}_${safe}`;
  const { error: upErr } = await supabase.storage.from('skin-docs').upload(path, buf, { contentType: mime, upsert: false });
  if (upErr) { console.error(fname, upErr); continue; }
  const { error: dbErr } = await supabase.from('skin_documents').insert({
    owner_id: OWNER, title, file_name: fname, storage_path: path, mime_type: mime, size_bytes: buf.length,
  });
  if (dbErr) console.error(fname, dbErr); else console.log('OK', fname);
}
