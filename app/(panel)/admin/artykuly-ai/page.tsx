import { requireRole } from '@/lib/authGuard';
import { getPublicationEffectivenessSnapshot } from '@/lib/publicationAnalyticsStore';
import { AdminEffectivenessAndArticlesClient } from '@/components/admin/AdminEffectivenessAndArticlesClient';

export const dynamic = 'force-dynamic';

async function detectInitialEngines() {
  let ollamaAvailable = false;
  let ollamaModels: string[] = [];
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 1200);
    const res = await fetch('http://127.0.0.1:11434/api/tags', { signal: ctrl.signal, cache: 'no-store' });
    clearTimeout(timer);
    if (res.ok) {
      const json = (await res.json()) as { models?: Array<{ name: string }> };
      ollamaAvailable = true;
      ollamaModels = (json.models || []).map((m) => m.name);
    }
  } catch {
    // offline
  }

  return {
    geminiConfigured: Boolean(
      process.env.GEMINI_API_KEY ||
        process.env.GOOGLE_API_KEY ||
        process.env.GOOGLE_GENERATIVE_AI_API_KEY,
    ),
    ollamaAvailable,
    ollamaModels,
    notebookWorkspaceBridge: true,
  };
}

export default async function AdminArticlesAiPage() {
  await requireRole('ADMIN');
  const snapshot = getPublicationEffectivenessSnapshot();
  const engines = await detectInitialEngines();

  return (
    <AdminEffectivenessAndArticlesClient
      initialSnapshot={snapshot}
      initialEngines={engines}
    />
  );
}
