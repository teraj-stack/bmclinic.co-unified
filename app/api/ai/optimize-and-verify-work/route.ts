import { NextRequest, NextResponse } from 'next/server';
import { callGeminiJson } from '@/lib/securityConnectorHelpers';
import { denyUnauthorized } from '@/lib/authGuard';

export const dynamic = 'force-dynamic';

interface InputTask {
  id: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  dueDate: string;
  estimatedMinutes: number;
  assigneeEmail: string;
  tags: string[];
  isEncrypted: boolean;
}

function buildDeterministicAudit(projectName: string, currentIsoTime: string, tasks: InputTask[]) {
  const now = Date.parse(currentIsoTime) || Date.now();
  const findings: Array<{
    taskId: string;
    taskTitle: string;
    severity: 'critical' | 'warning' | 'info';
    category: string;
    finding: string;
    recommendation: string;
  }> = [];
  const optimizations: Array<{
    taskId: string;
    taskTitle: string;
    suggestedPriority: 'low' | 'medium' | 'high' | 'urgent';
    suggestedMinutes: number;
    enhancedDescription: string;
    recommendEncryption: boolean;
    rationale: string;
  }> = [];

  const inProgressCount = tasks.filter((t) =>
    ['in_progress', 'in-progress', 'review', 'doing'].includes(t.status.toLowerCase())
  ).length;

  for (const t of tasks) {
    const lowText = `${t.title} ${t.description} ${t.tags.join(' ')}`.toLowerCase();
    const isSensitive = /hasł|klucz|secret|token|rodo|pacjent|medycz|audyt|bezpiecz|szyfr|e2ee|auth/.test(lowText);
    const dueMs = t.dueDate && t.dueDate !== 'brak' ? Date.parse(t.dueDate) : NaN;
    const isOverdue = Number.isFinite(dueMs) && dueMs < now && !['done', 'completed'].includes(t.status.toLowerCase());
    const hasShortDesc = t.description.trim().length < 40;

    if (isSensitive && !t.isEncrypted) {
      findings.push({
        taskId: t.id,
        taskTitle: t.title,
        severity: 'critical',
        category: 'Bezpieczeństwo E2EE',
        finding: 'Zadanie dotyczy danych poufnych lub bezpieczeństwa, ale nie ma włączonego szyfrowania E2EE.',
        recommendation: 'Włącz szyfrowanie E2EE przed udostępnieniem zadania zespołowi.',
      });
    }
    if (isOverdue) {
      findings.push({
        taskId: t.id,
        taskTitle: t.title,
        severity: 'critical',
        category: 'Terminowość',
        finding: `Zadanie przekroczyło termin realizacji (${t.dueDate}).`,
        recommendation: 'Podnieś priorytet lub zaktualizuj realistyczny termin w sprincie.',
      });
    }
    if (hasShortDesc) {
      findings.push({
        taskId: t.id,
        taskTitle: t.title,
        severity: 'warning',
        category: 'Kryteria akceptacji (QA)',
        finding: 'Opis zadania jest zbyt ogólny i nie zawiera jasnych kryteriów ukończenia.',
        recommendation: 'Dopisz mierzalne kryteria akceptacji (Definition of Done).',
      });
    }

    if ((isSensitive && !t.isEncrypted) || isOverdue || hasShortDesc) {
      const validPrio = ['low', 'medium', 'high', 'urgent'].includes(t.priority)
        ? (t.priority as 'low' | 'medium' | 'high' | 'urgent')
        : 'medium';
      const suggestedPriority: 'low' | 'medium' | 'high' | 'urgent' = isOverdue
        ? 'urgent'
        : isSensitive
          ? 'high'
          : validPrio;
      const suggestedMinutes = Math.max(20, Math.min(240, t.estimatedMinutes || 45));
      const baseDesc = t.description.trim() || `Realizacja zadania: ${t.title}.`;
      optimizations.push({
        taskId: t.id,
        taskTitle: t.title,
        suggestedPriority,
        suggestedMinutes,
        enhancedDescription: `${baseDesc}\n\nKryteria akceptacji (DoD):\n- Zweryfikowane działanie na środowisku produkcyjnym/testowym.\n- Brak błędów w logach oraz potwierdzony wpis w tablicy projektu.`,
        recommendEncryption: isSensitive && !t.isEncrypted,
        rationale: isSensitive && !t.isEncrypted
          ? 'Zalecane szyfrowanie E2EE i doprecyzowanie kryteriów ukończenia.'
          : isOverdue
            ? 'Zadanie przeterminowane — eskalacja priorytetu i dodanie kryteriów DoD.'
            : 'Uzupełnienie opisu o jasne kryteria akceptacji skraca czas odbioru QA.',
      });
    }
  }

  const criticalCount = findings.filter((f) => f.severity === 'critical').length;
  const bottleneckRiskLevel: 'low' | 'medium' | 'high' =
    criticalCount > 0 || inProgressCount > 5 ? 'high' : findings.length > 1 ? 'medium' : 'low';

  return {
    executiveSummary: `Przeanalizowano ${tasks.length} zadań w projekcie „${projectName}”. Wykryto ${findings.length} uwag jakościowych (w tym ${criticalCount} krytycznych) i przygotowano ${optimizations.length} gotowych poprawek.`,
    bottleneckRiskLevel,
    estimatedTimeSavedMinutes: Math.max(15, optimizations.length * 20),
    verificationFindings: findings,
    taskOptimizations: optimizations,
    suggestedFollowUpTasks: [
      {
        title: 'Przegląd kryteriów akceptacji (DoD) przed wdrożeniem',
        description: 'Krótka checklista weryfikacyjna dla zadań zamykanych w bieżącym sprincie.',
        priority: 'medium',
        estimatedMinutes: 25,
        tags: ['qa', 'audyt'],
      },
    ],
  };
}

export async function POST(req: NextRequest) {
  const denied = await denyUnauthorized(['ADMIN', 'DOCTOR']);
  if (denied) return denied;

  try {
    const body = (await req.json().catch(() => null)) as {
      projectName?: string;
      currentIsoTime?: string;
      tasks?: InputTask[];
    } | null;

    const tasks = body?.tasks;
    if (!Array.isArray(tasks) || tasks.length === 0) {
      return NextResponse.json(
        { error: 'Brak zadań w projekcie do przeprowadzenia audytu i optymalizacji AI.' },
        { status: 400 }
      );
    }

    const projectName = String(body?.projectName || 'Projekt');
    const currentIsoTime = String(body?.currentIsoTime || new Date().toISOString());
    const boundedTasks: InputTask[] = tasks.slice(0, 30).map((t) => ({
      id: String(t.id),
      title: String(t.title || '').slice(0, 200),
      description: String(t.description || '').slice(0, 800),
      status: String(t.status || 'todo'),
      priority: String(t.priority || 'medium'),
      dueDate: String(t.dueDate || 'brak'),
      estimatedMinutes: Number(t.estimatedMinutes || 30),
      assigneeEmail: String(t.assigneeEmail || 'nieprzypisane'),
      tags: Array.isArray(t.tags) ? t.tags.slice(0, 8).map(String) : [],
      isEncrypted: Boolean(t.isEncrypted),
    }));

    const prompt = `Przeprowadź audyt jakości pracy i optymalizację dla projektu "${projectName}" (czas: ${currentIsoTime}).
Zwróć wyłącznie poprawny JSON o strukturze:
{
  "executiveSummary": "string",
  "bottleneckRiskLevel": "low" | "medium" | "high",
  "estimatedTimeSavedMinutes": number,
  "verificationFindings": [{"taskId":"string","taskTitle":"string","severity":"critical"|"warning"|"info","category":"string","finding":"string","recommendation":"string"}],
  "taskOptimizations": [{"taskId":"string","taskTitle":"string","suggestedPriority":"low"|"medium"|"high"|"urgent","suggestedMinutes":number,"enhancedDescription":"string","recommendEncryption":boolean,"rationale":"string"}],
  "suggestedFollowUpTasks": [{"title":"string","description":"string","priority":"low"|"medium"|"high"|"urgent","estimatedMinutes":number,"tags":["string"]}]
}

Lista zadań JSON:
${JSON.stringify(boundedTasks, null, 2)}`;

    const aiText = await callGeminiJson(
      prompt,
      'Jesteś głównym audytorem inżynierii pracy i bezpieczeństwa zadań. Odpowiadaj wyłącznie poprawnym JSON po polsku, używając dokładnych taskId z wejścia.'
    );

    if (aiText) {
      try {
        const parsed = JSON.parse(aiText) as Record<string, unknown>;
        if (typeof parsed.executiveSummary === 'string' && Array.isArray(parsed.verificationFindings)) {
          return NextResponse.json({
            executiveSummary: parsed.executiveSummary,
            bottleneckRiskLevel: parsed.bottleneckRiskLevel || 'medium',
            estimatedTimeSavedMinutes: Number(parsed.estimatedTimeSavedMinutes || 20),
            verificationFindings: parsed.verificationFindings,
            taskOptimizations: Array.isArray(parsed.taskOptimizations) ? parsed.taskOptimizations : [],
            suggestedFollowUpTasks: Array.isArray(parsed.suggestedFollowUpTasks) ? parsed.suggestedFollowUpTasks : [],
          });
        }
      } catch {
        // Fallback below
      }
    }

    return NextResponse.json(buildDeterministicAudit(projectName, currentIsoTime, boundedTasks));
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Nie udało się wykonać analizy pracy AI.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
