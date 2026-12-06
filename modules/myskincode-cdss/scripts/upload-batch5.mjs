import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'fs';
import { basename } from 'path';

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false },
});
const OWNER = 'ac2a414b-5b21-4598-8151-a359c81169bd';

const files = [
  ['Analiza_Skóry_Łojotokowej_Kalibracja_Obrazu_CIE_Lab.pdf', 'Analiza Skóry Łojotokowej - Kalibracja Obrazu CIE Lab', 'application/pdf'],
  ['Analiza_Skóry_Łojotokowej_Kalibracja_Obrazu.docx', 'Analiza Skóry Łojotokowej - Kalibracja Obrazu', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  ['Analiza_skóry_Skóry_Suchej_Raport.docx', 'Analiza Skóry Suchej - Raport', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  ['Analiza_Skóry_Twarzy_wiotka_opadająca_Raport_Ekspercki.docx', 'Analiza Skóry Twarzy Wiotkiej, Opadającej - Raport Ekspercki', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  ['Analiza_skóry_z_użyciem_kalibracji_koloru_-_skóra_rumieniowo_reaktywna.pdf', 'Analiza skóry rumieniowo-reaktywnej (kalibracja koloru) PDF', 'application/pdf'],
  ['Analiza_skóry_z_użyciem_kalibracji_koloru_-_skóra_rumieniowo_reaktywna.docx', 'Analiza skóry rumieniowo-reaktywnej (kalibracja koloru) DOCX', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  ['Analiza_wizualna_skóry_blizny_pory_tekstura..pdf', 'Analiza wizualna skóry - blizny, pory, tekstura', 'application/pdf'],
  ['dodaj_testy_skóry_dojrzałej_opadającej_do_rozróż..._1.docx', 'Testy skóry dojrzałej, opadającej - rozróżnienia (v1)', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  ['dodaj_testy_skóry_dojrzałej_opadającej_do_rozróż....docx', 'Testy skóry dojrzałej, opadającej - rozróżnienia', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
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
