import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'fs';

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false }
});
const OWNER = "ac2a414b-5b21-4598-8151-a359c81169bd";

const DOCX = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
const PAGES = 'application/vnd.apple.pages';

const items = [
  ['Chirurgia_biochemia_i_mikrobiom_perspektywa._1.docx', 'Chirurgia, biochemia i mikrobiom — perspektywa', DOCX],
  ['metabolizm_żelaza_-_potencjalna_przyczyna_przebarwień_złogów_hemosyderynowych.pages', 'Metabolizm żelaza — przebarwienia hemosyderynowe', PAGES],
  ['MySkinCode.docx', 'MySkinCode — dokument główny', DOCX],
  ['Protokoły_zabiegowe_w_kodzie_MSC.pages', 'Protokoły zabiegowe w kodzie MSC', PAGES],
  ['Strategia_MedTech_dla_Kliniki_Medycyny_Estetycznej.docx', 'Strategia MedTech dla Kliniki Medycyny Estetycznej', DOCX],
  ['System_kodowania_MSC.pages', 'System kodowania MSC', PAGES],
];

const slug = (s) => s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l').replace(/Ł/g, 'L').replace(/[^a-zA-Z0-9._-]/g, '_');

for (const [f, title, mime] of items) {
  const buf = readFileSync(`/mnt/user-uploads/${f}`);
  const path = `${OWNER}/${Date.now()}-${slug(f)}`;
  const { error: upErr } = await supabase.storage.from('skin-docs').upload(path, buf, { contentType: mime, upsert: false });
  if (upErr) { console.error(f, upErr.message); continue; }
  const { error: dbErr } = await supabase.from('skin_documents').insert({
    owner_id: OWNER, title, description: 'Dokument bazy wiedzy MySkinCode',
    storage_path: path, file_name: f, mime_type: mime, size_bytes: buf.length,
  });
  if (dbErr) { console.error(f, dbErr.message); continue; }
  console.log('OK', f);
}
