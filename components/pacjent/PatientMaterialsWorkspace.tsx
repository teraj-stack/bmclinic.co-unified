'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Edit3,
  Lock,
  LogOut,
  Mail,
  MessageSquarePlus,
  Phone,
  PhoneCall,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserCheck,
} from 'lucide-react';
import ProtectedClinicalContent from '@/components/pacjent/ProtectedClinicalContent';
import type { PatientSessionUser } from '@/lib/patientSession';
import type { PatientZoneAccount } from '@/lib/patientZoneStore';
import {
  MATERIAL_CATEGORIES,
  PATIENT_MATERIALS,
  type PatientMaterialCategory,
} from '@/lib/patientMaterials';

interface Props {
  patient: PatientSessionUser;
  initialAccount: PatientZoneAccount;
  onLogout?: () => void;
  showPanelShortcut?: boolean;
}

const NOTE_CATEGORIES = [
  'Pytanie do lekarza',
  'Objawy i obserwacje',
  'Leki i przygotowanie',
  'Notatka po zabiegu',
];

export default function PatientMaterialsWorkspace({
  patient,
  initialAccount,
  onLogout,
  showPanelShortcut = true,
}: Props) {
  const [account, setAccount] = useState<PatientZoneAccount>(initialAccount);
  const [activeTab, setActiveTab] = useState<'materials' | 'journal'>('materials');
  const [materialScope, setMaterialScope] = useState<'postop' | 'all'>('postop');
  const [category, setCategory] = useState<PatientMaterialCategory>('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(() => {
    const preferred = PATIENT_MATERIALS.find(
      (m) => m.isPostOp && m.category === initialAccount.interest
    );
    return preferred?.id || PATIENT_MATERIALS[0].id;
  });

  // Journal state
  const [noteText, setNoteText] = useState('');
  const [noteCategory, setNoteCategory] = useState(NOTE_CATEGORIES[0]);
  const [savingNote, setSavingNote] = useState(false);

  // Contact edit & callback state
  const [editingContact, setEditingContact] = useState(false);
  const [editLogin, setEditLogin] = useState(account.login);
  const [editEmail, setEditEmail] = useState(account.email);
  const [editPhone, setEditPhone] = useState(account.phone);
  const [contactMsg, setContactMsg] = useState('');
  const [callbackStatus, setCallbackStatus] = useState<'idle' | 'sending' | 'sent'>(
    account.callbackRequestedAt ? 'sent' : 'idle'
  );
  const [busy, setBusy] = useState(false);

  const postOpCount = useMemo(
    () => PATIENT_MATERIALS.filter((m) => m.isPostOp).length,
    []
  );

  const filteredMaterials = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PATIENT_MATERIALS.filter((item) => {
      if (materialScope === 'postop' && !item.isPostOp) return false;
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q)
      );
    });
  }, [materialScope, category, query]);

  const activeMaterial = useMemo(() => {
    return (
      PATIENT_MATERIALS.find((m) => m.id === selectedId) ||
      filteredMaterials[0] ||
      PATIENT_MATERIALS[0]
    );
  }, [selectedId, filteredMaterials]);

  const totalChecklistCount = useMemo(
    () => PATIENT_MATERIALS.reduce((sum, m) => sum + m.checklist.length, 0),
    []
  );

  async function patchWorkspace(payload: Record<string, unknown>) {
    const res = await fetch('/api/pacjent/workspace', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (res.ok && data?.account) {
      setAccount(data.account);
    }
    return { ok: res.ok, data };
  }

  async function handleSelectMaterial(materialId: string) {
    setSelectedId(materialId);
    if (!account.viewedMaterials.includes(materialId)) {
      await patchWorkspace({ action: 'view_material', materialId });
    }
  }

  async function handleToggleChecklist(itemId: string) {
    await patchWorkspace({ action: 'toggle_checklist', itemId });
  }

  async function handleAddNote(e: React.FormEvent) {
    e.preventDefault();
    if (noteText.trim().length < 2) return;
    setSavingNote(true);
    try {
      const { ok } = await patchWorkspace({
        action: 'add_note',
        text: noteText.trim(),
        category: noteCategory,
      });
      if (ok) setNoteText('');
    } finally {
      setSavingNote(false);
    }
  }

  async function handleDeleteNote(noteId: string) {
    await patchWorkspace({ action: 'delete_note', noteId });
  }

  async function handleRemoveSavedGuide(slug: string) {
    await patchWorkspace({ action: 'remove_saved_guide', slug });
  }

  async function handleSaveContact(e: React.FormEvent) {
    e.preventDefault();
    setContactMsg('');
    setBusy(true);
    try {
      const { ok, data } = await patchWorkspace({
        action: 'update_contact',
        login: editLogin,
        email: editEmail,
        phone: editPhone,
      });
      if (!ok) {
        setContactMsg(data?.error || 'Nie udało się zaktualizować kontaktu.');
        return;
      }
      setEditingContact(false);
      setContactMsg('Dane kontaktowe zaktualizowane.');
    } finally {
      setBusy(false);
    }
  }

  async function handleRequestCallback() {
    setCallbackStatus('sending');
    try {
      const { ok } = await patchWorkspace({
        action: 'request_callback',
        topic: `Prośba o kontakt (przeglądany materiał: ${activeMaterial.title})`,
      });
      setCallbackStatus(ok ? 'sent' : 'idle');
    } catch {
      setCallbackStatus('idle');
    }
  }

  return (
    <div className="space-y-6">
      {/* Logged-in Patient Identity & Contact Bar */}
      <section className="strefa-pearl-card rounded-[26px] p-5 sm:p-7 shadow-lg space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200">
                <UserCheck className="h-3.5 w-3.5" />
                Zalogowano jako pacjent
              </span>
              <span className="text-xs text-slate-500">
                Lekki dostęp bez ciężkiej bazy — zapisano Twój kontakt
              </span>
            </div>
            <h2 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-normal text-[#0c1324]">
              Witaj, {account.login || patient.login}
            </h2>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
              {account.phone && (
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-[#2563eb]" />
                  {account.phone}
                </span>
              )}
              {account.email && (
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-[#2563eb]" />
                  {account.email}
                </span>
              )}
              <button
                type="button"
                onClick={() => {
                  setEditingContact((v) => !v);
                  setContactMsg('');
                }}
                className="inline-flex items-center gap-1 font-semibold text-[#1d4ed8] hover:underline cursor-pointer"
              >
                <Edit3 className="h-3 w-3" />
                Zmień login/kontakt
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleRequestCallback}
              disabled={callbackStatus === 'sending'}
              className={`inline-flex items-center gap-1.5 rounded-full px-5 py-3 text-xs font-semibold transition cursor-pointer ${
                callbackStatus === 'sent'
                  ? 'border border-emerald-200 bg-emerald-50 text-emerald-800'
                  : 'strefa-cobalt-cta'
              }`}
            >
              <PhoneCall className="h-3.5 w-3.5 text-white" />
              {callbackStatus === 'sent'
                ? 'Prośba o kontakt zapisana ✓'
                : callbackStatus === 'sending'
                  ? 'Zapisywanie...'
                  : 'Poproś o kontakt z kliniki'}
            </button>

            {showPanelShortcut && (
              <Link
                href="/pacjent"
                className="inline-flex items-center gap-1.5 rounded-xl strefa-pearl-pill px-5 py-3 text-xs font-semibold transition"
              >
                <Calendar className="h-3.5 w-3.5 text-[#2563eb]" />
                Moje wizyty
              </Link>
            )}

            {onLogout && (
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-1.5 rounded-xl strefa-pearl-pill px-5 py-3 text-xs font-semibold transition cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                Wyloguj
              </button>
            )}
          </div>
        </div>

        {contactMsg && !editingContact && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs text-emerald-800">
            {contactMsg}
          </div>
        )}

        {editingContact && (
          <form
            onSubmit={handleSaveContact}
            className="grid gap-3 rounded-2xl border border-slate-200 bg-white/75 p-4 sm:grid-cols-3"
          >
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-1">
                Login / pseudonim
              </label>
              <input
                type="text"
                required
                value={editLogin}
                onChange={(e) => setEditLogin(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#0c1324]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-1">
                Telefon kontaktowy
              </label>
              <input
                type="tel"
                value={editPhone}
                onChange={(e) => setEditPhone(e.target.value)}
                placeholder="+48 500 000 000"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#0c1324]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-1">
                Adres e-mail
              </label>
              <input
                type="email"
                value={editEmail}
                onChange={(e) => setEditEmail(e.target.value)}
                placeholder="twoj@email.pl"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#0c1324]"
              />
            </div>
            <div className="sm:col-span-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-red-600">{contactMsg}</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setEditingContact(false)}
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  Anuluj
                </button>
                <button
                  type="submit"
                  disabled={busy}
                  className="rounded-lg strefa-cobalt-cta px-4 py-1.5 text-xs font-semibold text-white cursor-pointer disabled:opacity-60"
                >
                  Zapisz kontakt
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Quick progress stats + workspace tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('materials')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                activeTab === 'materials'
                  ? 'strefa-cobalt-cta'
                  : 'strefa-pearl-pill'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              Materiały dla pacjenta ({PATIENT_MATERIALS.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('journal')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                activeTab === 'journal'
                  ? 'strefa-cobalt-cta'
                  : 'strefa-pearl-pill'
              }`}
            >
              <ClipboardList className="h-3.5 w-3.5" />
              Mój dziennik i pytania ({account.notes.length})
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
            <span>
              Przeczytane: <strong className="text-[#0c1324]">{account.viewedMaterials.length}</strong> /{' '}
              {PATIENT_MATERIALS.length}
            </span>
            <span>
              Checklista: <strong className="text-[#0c1324]">{account.checklistDone.length}</strong> /{' '}
              {totalChecklistCount}
            </span>
          </div>
        </div>
      </section>

      {/* Zapisane interaktywne przewodniki na profilu pacjenta */}
      {(account.savedGuides?.length ?? 0) > 0 && (
        <section className="strefa-pearl-card rounded-[26px] p-5 sm:p-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#2563eb]">
                Twój Profil · Zapisane Materiały Interaktywne
              </span>
              <h3 className="font-[family-name:var(--font-fraunces)] text-xl sm:text-2xl font-semibold text-[#0c1324]">
                Zapisane przewodniki i Twoje notatki ({account.savedGuides?.length})
              </h3>
            </div>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            {(account.savedGuides || []).map((g) => {
              const pct =
                g.totalChecklist > 0
                  ? Math.round((g.checkedIds.length / g.totalChecklist) * 100)
                  : 0;
              return (
                <div
                  key={g.slug}
                  className="strefa-pearl-subcard rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-bold uppercase tracking-wider text-[#2563eb]">
                        {g.zone}
                      </span>
                      <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 font-bold text-emerald-800">
                        Postęp: {pct}% ({g.checkedIds.length}/{g.totalChecklist})
                      </span>
                    </div>
                    <div className="text-sm font-bold text-[#0c1324]">{g.title}</div>
                    {g.note && (
                      <p className="rounded-xl bg-white/80 border border-slate-200/80 p-2.5 text-xs text-[#334155] leading-relaxed">
                        „{g.note}”
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/70">
                    <Link
                      href={`/przewodniki/${g.slug}`}
                      className="strefa-cobalt-cta inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold text-white no-underline"
                    >
                      <span>Kontynuuj pracę</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleRemoveSavedGuide(g.slug)}
                      className="text-xs font-semibold text-rose-600 hover:text-rose-800 cursor-pointer"
                    >
                      Usuń z zapisanych
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {activeTab === 'materials' ? (
        <section className="grid gap-6 lg:grid-cols-[340px_1fr] items-start">
          {/* Material selector sidebar */}
          <div className="strefa-pearl-card rounded-[26px] p-5 shadow-md space-y-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Szukaj w materiałach..."
                className="w-full rounded-xl border border-slate-300 bg-white/75 py-2.5 pl-9 pr-3 text-xs text-[#0c1324] focus:border-blue-300 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setMaterialScope('postop')}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                  materialScope === 'postop'
                    ? 'strefa-cobalt-cta text-white'
                    : 'strefa-pearl-pill'
                }`}
              >
                <Lock className="h-3 w-3" />
                Zalecenia po zabiegach ({postOpCount})
              </button>
              <button
                type="button"
                onClick={() => setMaterialScope('all')}
                className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition cursor-pointer ${
                  materialScope === 'all'
                    ? 'strefa-cobalt-cta text-white'
                    : 'strefa-pearl-pill'
                }`}
              >
                Wszystkie ({PATIENT_MATERIALS.length})
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {MATERIAL_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold transition cursor-pointer ${
                    category === cat.id
                      ? 'strefa-cobalt-cta text-white'
                      : 'strefa-pearl-pill'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="space-y-2 max-h-[540px] overflow-y-auto pr-1">
              {filteredMaterials.length === 0 ? (
                <p className="text-xs text-slate-500 py-4 text-center">
                  Brak materiałów pasujących do wyszukiwania.
                </p>
              ) : (
                filteredMaterials.map((item) => {
                  const isActive = activeMaterial.id === item.id;
                  const isRead = account.viewedMaterials.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectMaterial(item.id)}
                      className={`w-full text-left rounded-2xl border p-3.5 transition cursor-pointer ${
                        isActive
                          ? 'border-blue-500/40 strefa-cobalt-cta shadow-sm'
                          : 'border-slate-200 bg-white/75 text-[#0c1324] hover:border-blue-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-wider">
                        <span className={isActive ? 'text-white' : 'text-[#2563eb]'}>
                          {item.badge}
                        </span>
                        {isRead && (
                          <span
                            className={`inline-flex items-center gap-1 ${
                              isActive ? 'text-emerald-300' : 'text-emerald-700'
                            }`}
                          >
                            <CheckCircle2 className="h-3 w-3" />
                            Otwarte
                          </span>
                        )}
                      </div>
                      <div className="mt-1 text-xs font-semibold leading-snug">{item.title}</div>
                      <div
                        className={`mt-1 text-[11px] ${
                          isActive ? 'text-[#c6d1d1]' : 'text-slate-500'
                        }`}
                      >
                        {item.readingTime}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Full readable material view — chroniony przed kopiowaniem i pobieraniem */}
          <ProtectedClinicalContent
            enableGlobalShortcutGuard={Boolean(activeMaterial.protectedReadOnly)}
            badgeLabel={
              activeMaterial.procedureCode
                ? `Autorskie zalecenia BM Clinic (${activeMaterial.procedureCode}) · Tylko do odczytu w Panelu Pacjenta`
                : 'Autorskie materiały BM Clinic · Tylko do odczytu w Panelu Pacjenta'
            }
          >
            <article className="strefa-pearl-card rounded-[26px] p-6 sm:p-8 shadow-md space-y-6">
              <div className="space-y-3 border-b border-slate-200 pb-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50/90 border border-blue-200/80 px-3 py-1 text-[11px] font-semibold text-[#1d4ed8]">
                    <Sparkles className="h-3.5 w-3.5" />
                    {activeMaterial.badge}
                  </span>
                  <span className="text-xs text-slate-500">{activeMaterial.readingTime}</span>
                </div>

                <h3 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-normal text-[#0c1324] leading-snug">
                  {activeMaterial.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">{activeMaterial.summary}</p>
              </div>

              {activeMaterial.keyAlert && (
                <div className="rounded-2xl border border-blue-300/80 bg-blue-50/90 p-4 flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-[#0c1324] leading-relaxed">
                  <ShieldCheck className="h-4 w-4 text-[#1d4ed8] shrink-0 mt-0.5" />
                  <span>{activeMaterial.keyAlert}</span>
                </div>
              )}

            <div className="space-y-6">
              {activeMaterial.sections.map((section) => (
                <div key={section.heading} className="space-y-2.5">
                  <h4 className="text-base font-semibold text-[#0c1324]">{section.heading}</h4>
                  <p className="text-sm leading-relaxed text-slate-700">{section.body}</p>
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="space-y-2 pt-1">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#96794e]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            {/* Interactive Checklist */}
            {activeMaterial.checklist.length > 0 && (
              <div className="rounded-2xl border border-[#c5d4ee]/80 strefa-pearl-subcard p-5 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-[#1d4ed8]">
                  Twoja checklista do odhaczenia
                </div>
                <div className="space-y-2">
                  {activeMaterial.checklist.map((item) => {
                    const checked = account.checklistDone.includes(item.id);
                    return (
                      <label
                        key={item.id}
                        className="flex items-start gap-3 rounded-xl bg-white border border-slate-200 px-3.5 py-2.5 text-sm text-[#0c1324] cursor-pointer hover:border-blue-300 transition"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => handleToggleChecklist(item.id)}
                          className="mt-1 h-4 w-4 rounded border-slate-300 accent-[#2563eb]"
                        />
                        <span className={checked ? 'line-through text-slate-400' : ''}>
                          {item.label}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Red flags */}
            {activeMaterial.redFlags.length > 0 && (
              <div className="strefa-pearl-subcard rounded-2xl border-blue-200/90 p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1d4ed8]">
                  <AlertTriangle className="h-4 w-4 text-[#2563eb]" />
                  Kiedy skontaktować się z kliniką (+48 510 432 361)
                </div>
                <ul className="space-y-1 text-xs text-[#334155]">
                  {activeMaterial.redFlags.map((flag) => (
                    <li key={flag}>• {flag}</li>
                  ))}
                </ul>
              </div>
            )}

              {/* Interactive Guides & Specialty CTA (wyłącznie podstrony na bmclinic.co, bez pobierania DOCX) */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
                <div className="flex flex-wrap gap-2">
                  {activeMaterial.pdfHref && (
                    <Link
                      href={activeMaterial.pdfHref}
                      className="inline-flex items-center gap-2 rounded-xl strefa-cobalt-cta px-4 py-2.5 text-xs font-semibold text-white transition"
                    >
                      <ArrowRight className="h-3.5 w-3.5 text-white" />
                      {activeMaterial.pdfLabel || 'Otwórz interaktywny przewodnik'}
                    </Link>
                  )}
                  {activeMaterial.secondaryPdfHref && (
                    <Link
                      href={activeMaterial.secondaryPdfHref}
                      className="inline-flex items-center gap-2 rounded-xl strefa-pearl-pill px-4 py-2.5 text-xs font-semibold transition"
                    >
                      <ArrowRight className="h-3.5 w-3.5 text-[#2563eb]" />
                      {activeMaterial.secondaryPdfLabel || 'Dodatkowy przewodnik'}
                    </Link>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href={activeMaterial.relatedHref}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1d4ed8] hover:underline"
                  >
                    {activeMaterial.relatedLabel}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/rezerwacja"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/95 strefa-pearl-pill px-5 py-3 text-xs font-semibold text-[#1d4ed8]  transition"
                  >
                    Umów konsultację
                  </Link>
                </div>
              </div>
            </article>
          </ProtectedClinicalContent>
        </section>
      ) : (
        /* Patient Journal / Notes Tab */
        <section className="grid gap-6 lg:grid-cols-[1fr_1.15fr] items-start">
          <form
            onSubmit={handleAddNote}
            className="strefa-pearl-card rounded-[26px] p-6 shadow-md space-y-4"
          >
            <div className="flex items-center gap-2 text-sm font-semibold text-[#0c1324]">
              <MessageSquarePlus className="h-4 w-4 text-[#2563eb]" />
              Prowadź swój notatnik pacjenta
            </div>
            <p className="text-xs leading-relaxed text-slate-600">
              Zapisuj pytania do lekarza przed konsultacją, obserwacje objawów albo listę leków.
              Wszystko przypisujemy lekko do Twojego loginu <strong>{account.login}</strong>.
            </p>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Kategoria wpisu
              </label>
              <select
                value={noteCategory}
                onChange={(e) => setNoteCategory(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white/75 px-3.5 py-2.5 text-xs text-[#0c1324]"
              >
                {NOTE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Treść notatki lub pytania
              </label>
              <textarea
                rows={5}
                required
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="np. Zapytać dr. Bujoka, czy przed EVLT muszę odstawić aspirynę..."
                className="w-full rounded-xl border border-slate-300 bg-white/75 p-3.5 text-sm text-[#0c1324] focus:border-blue-300 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={savingNote || noteText.trim().length < 2}
              className="inline-flex items-center gap-2 rounded-full strefa-cobalt-cta px-5 py-2.5 text-xs font-semibold text-white  transition cursor-pointer disabled:opacity-60"
            >
              {savingNote ? 'Zapisywanie...' : 'Dodaj do mojego dziennika'}
            </button>
          </form>

          <div className="strefa-pearl-card rounded-[26px] p-6 shadow-md space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-[#0c1324]">
                Zapisane wpisy ({account.notes.length})
              </h3>
              <span className="text-xs text-slate-500">Widoczne po zalogowaniu Twoim loginem</span>
            </div>

            {account.notes.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white/75 p-8 text-center text-xs text-slate-500">
                Nie masz jeszcze żadnych wpisów. Dodaj pierwsze pytanie lub notatkę po lewej stronie.
              </div>
            ) : (
              <ul className="space-y-3">
                {account.notes.map((note) => (
                  <li
                    key={note.id}
                    className="rounded-2xl border border-slate-200 bg-white/75 p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-blue-50/90 border border-blue-200/80 px-2.5 py-0.5 text-[10px] font-semibold text-[#1d4ed8]">
                        {note.category}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-slate-400">
                          {new Date(note.createdAt).toLocaleString('pl-PL', {
                            dateStyle: 'short',
                            timeStyle: 'short',
                          })}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteNote(note.id)}
                          className="text-slate-400 hover:text-red-600 transition cursor-pointer"
                          title="Usuń notatkę"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed text-[#0c1324] whitespace-pre-wrap">
                      {note.text}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
