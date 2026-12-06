import { createClient } from '@supabase/supabase-js';
import { readFileSync, readdirSync } from 'fs';

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false }
});

const OWNER = "ac2a414b-5b21-4598-8151-a359c81169bd";

const titles = {
  'Protokoły_Leczenia_Skóry_Naczyniowej.md': 'Protokoły leczenia skóry naczyniowej',
  'Protokół_dla_skóry_bliznowatej.md': 'Protokół — skóra bliznowata',
  'Protokół_dla_skóry_dojrzałej_bez_przebarwień.md': 'Protokół — skóra dojrzała bez przebarwień',
  'Skóra_sucha.md': 'Protokół — skóra sucha',
  'skóra_wiotka_dojrzała_z_przebarwieniami.md': 'Protokół — skóra wiotka/dojrzała z przebarwieniami',
  'Utwórz_dwa_osobne_protokoły_jeden_dla_skóry_łojo....md': 'Protokoły — skóra łojotokowa (dwa warianty)',
  'Utwórz_protokoły_na_podstawie_dostępnych_narzędzi....md': 'Protokoły zabiegowe — dostępne urządzenia',
  'Utwórz_protokół_dla_skóry_naczynkow-reaktywnej_zg....md': 'Protokół — skóra naczynkowo-reaktywna',
  'wiotka_i_przebarwienia.md': 'Protokół — skóra wiotka i przebarwienia',
};

const files = readdirSync('/tmp/protocols').filter(f => f.endsWith('.md'));

for (const f of files) {
  const title = titles[f];
  if (!title) { console.warn('skip (no title)', f); continue; }
  const buf = readFileSync(`/tmp/protocols/${f}`);
  const safeName = f.normalize('NFKD').replace(/[^\x20-\x7e]/g, '_').replace(/\s+/g, '_');
  const path = `${OWNER}/${Date.now()}-${safeName}`;
  const { error: upErr } = await supabase.storage.from('skin-docs').upload(path, buf, {
    contentType: 'text/markdown',
    upsert: false,
  });
  if (upErr) { console.error('UPLOAD FAIL', f, upErr.message); continue; }
  const { error: dbErr } = await supabase.from('skin_documents').insert({
    owner_id: OWNER,
    title,
    description: 'Protokół zabiegowy — baza wiedzy',
    storage_path: path,
    file_name: f,
    mime_type: 'text/markdown',
    size_bytes: buf.length,
  });
  if (dbErr) { console.error('DB FAIL', f, dbErr.message); continue; }
  console.log('OK', f);
}
