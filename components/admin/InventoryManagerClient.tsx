'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Boxes,
  Plus,
  Minus,
  Trash2,
  Edit2,
  Save,
  X,
  RefreshCw,
  AlertTriangle,
  Search,
  Download,
  MapPin,
  Building2,
} from 'lucide-react';
import type {
  ShopCategory,
  ShopInventoryProduct,
  ShopInventorySummary,
} from '@/lib/shopInventoryStore';

interface Props {
  initialProducts: ShopInventoryProduct[];
  initialSummary: ShopInventorySummary;
}

const CATEGORY_OPTIONS: Array<{ id: ShopCategory; label: string }> = [
  { id: 'services', label: 'Usługi & E-Konsultacje' },
  { id: 'packages', label: 'Pakiety Zabiegowe' },
  { id: 'post_op', label: 'Preparaty Po Zabiegach' },
  { id: 'hygiene', label: 'Higiena & Pielęgnacja' },
  { id: 'supplements', label: 'Suplementy & Błonnik' },
  { id: 'skincare', label: 'Dermokosmetyki & Estetyka' },
];

export default function InventoryManagerClient({ initialProducts, initialSummary }: Props) {
  const [products, setProducts] = useState<ShopInventoryProduct[]>(initialProducts);
  const [summary, setSummary] = useState<ShopInventorySummary>(initialSummary);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [stockFilter, setStockFilter] = useState<'all' | 'low' | 'out'>('all');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [editing, setEditing] = useState<ShopInventoryProduct | null>(null);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [draft, setDraft] = useState({
    name: '',
    sku: '',
    category: 'post_op' as ShopCategory,
    price: 99,
    stock: 25,
    minStock: 10,
    location: 'Magazyn Główny · ul. Targowa 44',
    supplier: 'BM Clinic / CML Pharma',
    description: '',
    medicalNote: 'Skonsultowane z zespołem chirurgicznym CML.',
    badge: 'Nowość',
  });

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: products.length };
    for (const p of products) {
      counts[p.category] = (counts[p.category] ?? 0) + 1;
    }
    return counts;
  }, [products]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const minThreshold = p.minStock ?? 10;
      const matchesQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        (p.location || '').toLowerCase().includes(q) ||
        (p.supplier || '').toLowerCase().includes(q);
      const matchesCat = categoryFilter === 'all' || p.category === categoryFilter;
      const matchesStock =
        stockFilter === 'all' ||
        (stockFilter === 'low' && p.stock > 0 && p.stock <= minThreshold) ||
        (stockFilter === 'out' && p.stock === 0);
      return matchesQ && matchesCat && matchesStock;
    });
  }, [products, search, categoryFilter, stockFilter]);

  const applyUpdate = async (patch: Partial<ShopInventoryProduct> & { id: string }) => {
    setBusyId(patch.id);
    setError(null);
    try {
      const res = await fetch('/api/shop/inventory', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      setProducts(data.products);
      setSummary(data.summary);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Błąd zapisu');
    } finally {
      setBusyId(null);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.name.trim()) return;
    setError(null);
    try {
      const res = await fetch('/api/shop/inventory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(draft),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      setProducts(data.products);
      setSummary(data.summary);
      setAdding(false);
      setDraft({
        name: '',
        sku: '',
        category: 'post_op',
        price: 99,
        stock: 25,
        minStock: 10,
        location: 'Magazyn Główny · ul. Targowa 44',
        supplier: 'BM Clinic / CML Pharma',
        description: '',
        medicalNote: 'Skonsultowane z zespołem chirurgicznym CML.',
        badge: 'Nowość',
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Błąd dodawania SKU');
    }
  };

  const handleDelete = async (id: string) => {
    setBusyId(id);
    try {
      const res = await fetch(`/api/shop/inventory?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      setProducts(data.products);
      setSummary(data.summary);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Błąd usuwania');
    } finally {
      setBusyId(null);
    }
  };

  const handleReset = async () => {
    const res = await fetch('/api/shop/inventory', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'reset' }),
    });
    const data = await res.json();
    if (res.ok) {
      setProducts(data.products);
      setSummary(data.summary);
    }
  };

  const handleExportCsv = () => {
    const headers = ['SKU', 'Nazwa', 'Kategoria', 'Cena PLN', 'Stan', 'Minimum', 'Lokalizacja', 'Dostawca'];
    const rows = products.map((p) => [
      p.sku,
      `"${(p.name || '').replace(/"/g, '""')}"`,
      `"${(p.categoryLabel || '').replace(/"/g, '""')}"`,
      p.price,
      p.stock,
      p.minStock ?? 10,
      `"${(p.location || '').replace(/"/g, '""')}"`,
      `"${(p.supplier || '').replace(/"/g, '""')}"`,
    ]);
    const csv = [headers.join(';'), ...rows.map((r) => r.join(';'))].join('\n');
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bmclinic-magazyn-sku-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="space-y-6 rounded-3xl border border-white/12 bg-[#0e1014]/95 p-5 text-[#f5f4f1] shadow-2xl sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/10 px-3 py-1 text-[10px] font-semibold tracking-widest text-amber-300 uppercase">
            BM Clinic · Centrum Logistyki &amp; Zaopatrzenia
          </span>
          <h1 className="mt-2 flex items-center gap-2.5 text-2xl font-semibold text-white">
            <Boxes className="h-6 w-6 text-amber-400" />
            Magazyn Kliniczny &amp; Stany SKU
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            Zsynchronizowany katalog preparatów, pakietów zabiegowych, materiałów sterylnych i dermokosmetyków dla sklepu <code className="text-amber-300">/cennik</code>.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/cennik"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-100 transition hover:border-amber-400/50 hover:bg-white/10"
          >
            Podgląd Zapłać online (/cennik) ↗
          </Link>
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-100 transition hover:bg-white/10"
          >
            <Download className="h-3.5 w-3.5 text-amber-300" />
            Eksport CSV
          </button>
          <button
            type="button"
            onClick={() => setAdding((v) => !v)}
            className="btn-gold inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-black"
          >
            <Plus className="h-3.5 w-3.5" />
            Dodaj produkt SKU
          </button>
          <button
            type="button"
            onClick={() => void handleReset()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs text-slate-200 transition hover:bg-white/10"
            title="Przywróć pełny zestaw 24 domyślnych pozycji"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Reset bazy (24)
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-4">
          <div className="text-xs text-slate-400">Aktywne pozycje SKU</div>
          <div className="mt-1 text-2xl font-bold text-white">{summary.totalSku}</div>
          <div className="mt-1 text-xs text-slate-400">Łącznie {summary.totalItems.toLocaleString('pl-PL')} szt. w magazynie</div>
        </div>
        <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-4">
          <div className="text-xs text-slate-400">Wartość stanów (brutto)</div>
          <div className="mt-1 text-2xl font-bold text-amber-300">
            {summary.totalValuePln.toLocaleString('pl-PL')} zł
          </div>
          <div className="mt-1 text-xs text-slate-400">Średnio {summary.totalSku ? Math.round(summary.totalValuePln / summary.totalSku).toLocaleString('pl-PL') : 0} zł / SKU</div>
        </div>
        <button
          type="button"
          onClick={() => setStockFilter((f) => (f === 'low' ? 'all' : 'low'))}
          className={`rounded-2xl border p-4 text-left transition ${
            stockFilter === 'low'
              ? 'border-amber-400 bg-amber-500/15'
              : 'border-white/12 bg-white/[0.04] hover:border-amber-400/40'
          }`}
        >
          <div className="text-xs text-slate-400">Niski stan alertowy</div>
          <div className="mt-1 text-2xl font-bold text-amber-400">{summary.lowStockCount}</div>
          <div className="mt-1 text-xs text-slate-400">Kliknij, aby odfiltrować</div>
        </button>
        <button
          type="button"
          onClick={() => setStockFilter((f) => (f === 'out' ? 'all' : 'out'))}
          className={`rounded-2xl border p-4 text-left transition ${
            stockFilter === 'out'
              ? 'border-red-400 bg-red-500/15'
              : 'border-white/12 bg-white/[0.04] hover:border-red-400/40'
          }`}
        >
          <div className="text-xs text-slate-400">Braki magazynowe (0 szt.)</div>
          <div className="mt-1 text-2xl font-bold text-red-400">{summary.outOfStockCount}</div>
          <div className="mt-1 text-xs text-slate-400">Wymagają uzupełnienia</div>
        </button>
      </div>

      {/* Quick Category Pills */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCategoryFilter('all')}
          className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
            categoryFilter === 'all'
              ? 'bg-amber-400 text-black font-semibold'
              : 'border border-white/12 bg-white/[0.04] text-slate-300 hover:bg-white/10'
          }`}
        >
          Wszystkie ({categoryCounts.all ?? 0})
        </button>
        {CATEGORY_OPTIONS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCategoryFilter(c.id)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
              categoryFilter === c.id
                ? 'bg-amber-400 text-black font-semibold'
                : 'border border-white/12 bg-white/[0.04] text-slate-300 hover:bg-white/10'
            }`}
          >
            {c.label} ({categoryCounts[c.id] ?? 0})
          </button>
        ))}
      </div>

      {error && (
        <div className="rounded-xl border border-red-400/40 bg-red-950/50 p-3 text-xs text-red-200">
          {error}
        </div>
      )}

      {adding && (
        <form onSubmit={handleCreate} className="space-y-4 rounded-2xl border border-amber-400/35 bg-[#14171f] p-5">
          <div className="text-sm font-semibold text-white">Nowa pozycja magazynowa SKU</div>
          <div className="grid gap-3 sm:grid-cols-4">
            <input
              required
              value={draft.name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              placeholder="Nazwa produktu / pakietu..."
              className="rounded-lg border border-white/15 bg-black/50 px-3 py-2 text-xs text-white sm:col-span-2"
            />
            <input
              value={draft.sku}
              onChange={(e) => setDraft({ ...draft, sku: e.target.value })}
              placeholder="SKU (np. CML-EST-25)"
              className="rounded-lg border border-white/15 bg-black/50 px-3 py-2 text-xs text-white"
            />
            <select
              value={draft.category}
              onChange={(e) => setDraft({ ...draft, category: e.target.value as ShopCategory })}
              className="rounded-lg border border-white/15 bg-[#0f1117] px-3 py-2 text-xs text-white"
            >
              {CATEGORY_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
            <input
              type="number"
              min={0}
              value={draft.price}
              onChange={(e) => setDraft({ ...draft, price: Number(e.target.value) })}
              placeholder="Cena PLN"
              className="rounded-lg border border-white/15 bg-black/50 px-3 py-2 text-xs text-white"
            />
            <input
              type="number"
              min={0}
              value={draft.stock}
              onChange={(e) => setDraft({ ...draft, stock: Number(e.target.value) })}
              placeholder="Stan początkowy"
              className="rounded-lg border border-white/15 bg-black/50 px-3 py-2 text-xs text-white"
            />
            <input
              value={draft.location}
              onChange={(e) => setDraft({ ...draft, location: e.target.value })}
              placeholder="Strefa / regał..."
              className="rounded-lg border border-white/15 bg-black/50 px-3 py-2 text-xs text-white"
            />
            <input
              value={draft.supplier}
              onChange={(e) => setDraft({ ...draft, supplier: e.target.value })}
              placeholder="Dostawca..."
              className="rounded-lg border border-white/15 bg-black/50 px-3 py-2 text-xs text-white"
            />
            <input
              value={draft.description}
              onChange={(e) => setDraft({ ...draft, description: e.target.value })}
              placeholder="Opis kliniczny produktu..."
              className="rounded-lg border border-white/15 bg-black/50 px-3 py-2 text-xs text-white sm:col-span-4"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              className="btn-gold rounded-lg px-4 py-2 text-xs font-semibold text-black"
            >
              Zapisz do magazynu
            </button>
            <button
              type="button"
              onClick={() => setAdding(false)}
              className="rounded-lg border border-white/15 px-4 py-2 text-xs text-slate-300"
            >
              Anuluj
            </button>
          </div>
        </form>
      )}

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Szukaj po nazwie, SKU, strefie lub dostawcy..."
            className="w-full rounded-xl border border-white/15 bg-black/45 py-2.5 pr-3 pl-9 text-xs text-white placeholder:text-slate-400"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-xl border border-white/15 bg-[#12141b] px-3 py-2.5 text-xs text-white"
        >
          <option value="all">Wszystkie kategorie</option>
          {CATEGORY_OPTIONS.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.label}
            </option>
          ))}
        </select>
        <select
          value={stockFilter}
          onChange={(e) => setStockFilter(e.target.value as 'all' | 'low' | 'out')}
          className="rounded-xl border border-white/15 bg-[#12141b] px-3 py-2.5 text-xs text-white"
        >
          <option value="all">Wszystkie stany</option>
          <option value="low">Niski stan (alert)</option>
          <option value="out">Braki (0 szt.)</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl border border-white/12 bg-[#0a0c10]">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-white/12 bg-white/[0.04] text-[11px] uppercase tracking-wider text-slate-300">
            <tr>
              <th className="p-3.5">SKU / Produkt / Wskazanie</th>
              <th className="p-3.5">Kategoria &amp; Strefa</th>
              <th className="p-3.5">Cena / Wartość</th>
              <th className="p-3.5">Stan &amp; Szybka dostawa</th>
              <th className="p-3.5 text-right">Akcje</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/8">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-sm text-slate-400">
                  Brak pozycji spełniających wybrane kryteria filtra.
                </td>
              </tr>
            ) : (
              filtered.map((p) => {
                const minThreshold = p.minStock ?? 10;
                const isLow = p.stock > 0 && p.stock <= minThreshold;
                const isOut = p.stock === 0;
                const itemValue = p.price * p.stock;

                return (
                  <tr key={p.id} className="transition hover:bg-white/[0.03]">
                    <td className="max-w-md p-3.5 align-top">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-300">
                          {p.sku}
                        </span>
                        {p.badge && (
                          <span className="rounded-full border border-amber-400/35 bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium text-amber-200">
                            {p.badge}
                          </span>
                        )}
                      </div>

                      {editing?.id === p.id ? (
                        <div className="mt-2 space-y-2">
                          <input
                            value={editing.name}
                            onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                            className="w-full rounded border border-amber-400/50 bg-black/60 px-2.5 py-1.5 text-xs text-white"
                          />
                          <input
                            value={editing.description}
                            onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                            placeholder="Opis produktu"
                            className="w-full rounded border border-white/20 bg-black/60 px-2.5 py-1 text-[11px] text-slate-200"
                          />
                        </div>
                      ) : (
                        <>
                          <div className="mt-1.5 text-sm font-semibold text-white">{p.name}</div>
                          <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-slate-400">
                            {p.description}
                          </p>
                          {p.medicalNote && (
                            <p className="mt-1 text-[10px] text-emerald-300/80">
                              ✓ {p.medicalNote}
                            </p>
                          )}
                        </>
                      )}
                    </td>

                    <td className="p-3.5 align-top">
                      {editing?.id === p.id ? (
                        <div className="space-y-1.5">
                          <select
                            value={editing.category}
                            onChange={(e) =>
                              setEditing({ ...editing, category: e.target.value as ShopCategory })
                            }
                            className="w-full rounded border border-white/20 bg-[#12141b] px-2 py-1 text-[11px] text-white"
                          >
                            {CATEGORY_OPTIONS.map((opt) => (
                              <option key={opt.id} value={opt.id}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                          <input
                            value={editing.location || ''}
                            onChange={(e) => setEditing({ ...editing, location: e.target.value })}
                            placeholder="Lokalizacja / regał"
                            className="w-full rounded border border-white/20 bg-black/60 px-2 py-1 text-[11px] text-slate-200"
                          />
                        </div>
                      ) : (
                        <div className="space-y-1.5">
                          <div className="inline-block rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-200">
                            {p.categoryLabel}
                          </div>
                          {p.location && (
                            <div className="flex items-center gap-1 text-[11px] text-slate-400">
                              <MapPin className="h-3 w-3 shrink-0 text-amber-400/75" />
                              <span>{p.location}</span>
                            </div>
                          )}
                          {p.supplier && (
                            <div className="flex items-center gap-1 text-[10px] text-slate-500">
                              <Building2 className="h-3 w-3 shrink-0" />
                              <span>{p.supplier}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </td>

                    <td className="p-3.5 align-top">
                      {editing?.id === p.id ? (
                        <input
                          type="number"
                          min={0}
                          value={editing.price}
                          onChange={(e) => setEditing({ ...editing, price: Number(e.target.value) })}
                          className="w-24 rounded border border-amber-400/50 bg-black/60 px-2 py-1 text-xs text-white"
                        />
                      ) : (
                        <div>
                          <div className="text-sm font-bold text-white">{p.price} zł</div>
                          {p.originalPrice && p.originalPrice > p.price && (
                            <div className="text-[10px] text-slate-500 line-through">
                              {p.originalPrice} zł
                            </div>
                          )}
                          <div className="mt-1 text-[11px] text-slate-400">
                            Wartość: <span className="text-slate-200">{itemValue.toLocaleString('pl-PL')} zł</span>
                          </div>
                        </div>
                      )}
                    </td>

                    <td className="p-3.5 align-top">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          disabled={busyId === p.id || p.stock === 0}
                          onClick={() => void applyUpdate({ id: p.id, stock: Math.max(0, p.stock - 1) })}
                          className="rounded border border-white/15 bg-white/5 p-1 text-slate-200 hover:bg-white/15 disabled:opacity-40"
                          title="Wydaj 1 szt."
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span
                          className={`min-w-[44px] rounded-md px-2 py-0.5 text-center font-mono text-xs font-bold ${
                            isOut
                              ? 'bg-red-500/20 text-red-300'
                              : isLow
                                ? 'bg-amber-500/20 text-amber-300'
                                : 'bg-emerald-500/15 text-emerald-300'
                          }`}
                        >
                          {p.stock} szt.
                        </span>
                        <button
                          type="button"
                          disabled={busyId === p.id}
                          onClick={() => void applyUpdate({ id: p.id, stock: p.stock + 1 })}
                          className="rounded border border-white/15 bg-white/5 p-1 text-slate-200 hover:bg-white/15"
                          title="Dodaj 1 szt."
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          disabled={busyId === p.id}
                          onClick={() => void applyUpdate({ id: p.id, stock: p.stock + 5 })}
                          className="rounded border border-emerald-400/25 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300 hover:bg-emerald-500/20"
                          title="Szybka dostawa +5 szt."
                        >
                          +5
                        </button>
                        <button
                          type="button"
                          disabled={busyId === p.id}
                          onClick={() => void applyUpdate({ id: p.id, stock: p.stock + 10 })}
                          className="rounded border border-emerald-400/25 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300 hover:bg-emerald-500/20"
                          title="Dostawa kartonu +10 szt."
                        >
                          +10
                        </button>
                      </div>
                      <div className="mt-1.5 flex items-center gap-1.5 text-[10px] text-slate-400">
                        <span>Próg min.: {minThreshold} szt.</span>
                        {(isLow || isOut) && (
                          <span className="inline-flex items-center gap-0.5 font-medium text-amber-300">
                            <AlertTriangle className="h-3 w-3" />
                            {isOut ? 'Brak na stanie' : 'Niski stan'}
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="p-3.5 text-right align-top">
                      <div className="inline-flex items-center gap-1.5">
                        {editing?.id === p.id ? (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                const next = editing;
                                setEditing(null);
                                void applyUpdate(next);
                              }}
                              className="rounded bg-emerald-500/20 p-1.5 text-emerald-300 hover:bg-emerald-500/30"
                              title="Zapisz zmiany"
                            >
                              <Save className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditing(null)}
                              className="rounded bg-white/10 p-1.5 text-slate-200 hover:bg-white/20"
                              title="Anuluj"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => setEditing(p)}
                              className="rounded border border-white/15 bg-white/5 p-1.5 text-slate-200 hover:bg-white/15"
                              title="Edytuj SKU"
                            >
                              <Edit2 className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={busyId === p.id}
                              onClick={() => void handleDelete(p.id)}
                              className="rounded border border-red-400/30 bg-red-500/10 p-1.5 text-red-300 hover:bg-red-500/20"
                              title="Usuń SKU"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
