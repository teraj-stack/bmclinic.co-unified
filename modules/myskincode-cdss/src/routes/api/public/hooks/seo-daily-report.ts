import * as React from 'react'
import { render } from 'react-email'
import { createClient } from '@supabase/supabase-js'
import { createFileRoute } from '@tanstack/react-router'
import { TEMPLATES } from '@/lib/email-templates/registry'

/**
 * Daily SEO snapshot for Klinika Promedian (Warszawa Bielany, Wójcickiego 4).
 *
 * Triggered by pg_cron every day at 06:00 UTC. For each tracked keyword:
 *  1. fetches current Semrush metrics via the connector gateway
 *  2. upserts a snapshot row into public.seo_daily_snapshots
 *  3. compares against yesterday's snapshot to compute volume delta
 *  4. sends an email report to SEO_REPORT_RECIPIENT
 *  5. records the run in public.seo_report_runs
 *
 * Auth: apikey header (Supabase anon key). Route is under /api/public/*
 * so no additional layout gate applies.
 */

const DEFAULT_KEYWORDS: string[] = [
  'usuwanie tatuażu Warszawa',
  'radiofrekwencja mikroigłowa Warszawa',
  'laser tulowy Warszawa',
  'laser CO2 Warszawa',
  'fotoodmładzanie Warszawa',
  'laser pikosekundowy Warszawa',
  'laser aleksandrytowy Warszawa',
  'depilacja laserowa Bielany',
  'medycyna estetyczna Bielany',
  'klinika Promedian',
]

const SEMRUSH_GATEWAY = 'https://connector-gateway.lovable.dev/semrush'
const SITE_NAME = 'bujok-device-buddy'
const SENDER_DOMAIN = 'notify.myskincode.ai'
const FROM_DOMAIN = 'myskincode.ai'

interface SemrushKeywordRow {
  keyword: string
  volume: number | null
  cpc: number | null
  competition: number | null
  difficulty: number | null
  error?: string
}

async function fetchSemrush(phrase: string): Promise<SemrushKeywordRow> {
  const lovableKey = process.env.LOVABLE_API_KEY
  const semrushKey = process.env.SEMRUSH_API_KEY
  if (!lovableKey || !semrushKey) {
    return { keyword: phrase, volume: null, cpc: null, competition: null, difficulty: null, error: 'missing_keys' }
  }

  const url = new URL(`${SEMRUSH_GATEWAY}/keywords/phrase_this`)
  url.searchParams.set('phrase', phrase)
  url.searchParams.set('database', 'pl')
  url.searchParams.set('export_columns', 'Ph,Nq,Cp,Co,Kd')

  try {
    const res = await fetch(url.toString(), {
      headers: {
        Authorization: `Bearer ${lovableKey}`,
        'X-Connection-Api-Key': semrushKey,
      },
    })
    if (!res.ok) {
      const text = await res.text().catch(() => '')
      return { keyword: phrase, volume: null, cpc: null, competition: null, difficulty: null, error: `http_${res.status}: ${text.slice(0, 120)}` }
    }
    const json: any = await res.json()
    const rows: any[] = json?.data?.rows ?? []
    if (rows.length === 0) {
      return { keyword: phrase, volume: 0, cpc: 0, competition: 0, difficulty: 0 }
    }
    const r = rows[0]
    // Columns can arrive as arrays [Ph,Nq,Cp,Co,Kd] or as objects
    const cols = Array.isArray(r)
      ? { Ph: r[0], Nq: r[1], Cp: r[2], Co: r[3], Kd: r[4] }
      : r
    return {
      keyword: phrase,
      volume: cols.Nq != null ? Number(cols.Nq) : null,
      cpc: cols.Cp != null ? Number(cols.Cp) : null,
      competition: cols.Co != null ? Number(cols.Co) : null,
      difficulty: cols.Kd != null ? Number(cols.Kd) : null,
    }
  } catch (err) {
    return {
      keyword: phrase,
      volume: null, cpc: null, competition: null, difficulty: null,
      error: err instanceof Error ? err.message : String(err),
    }
  }
}

function generateToken(): string {
  const bytes = new Uint8Array(32)
  crypto.getRandomValues(bytes)
  return Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('')
}

export const Route = createFileRoute('/api/public/hooks/seo-daily-report')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const startTs = Date.now()
        const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
        const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
        const anonKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
        const recipient = process.env.SEO_REPORT_RECIPIENT

        if (!supabaseUrl || !supabaseServiceKey || !recipient) {
          return Response.json({ error: 'Server configuration error' }, { status: 500 })
        }

        // Verify apikey header — Supabase anon/publishable key
        const apikey = request.headers.get('apikey')
        if (!anonKey || apikey !== anonKey) {
          return Response.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const supabase = createClient(supabaseUrl, supabaseServiceKey)

        // Always use the server-defined allowlist of tracked keywords —
        // never accept arbitrary caller-supplied keywords from the request body.
        const keywords: string[] = DEFAULT_KEYWORDS

        // 1. Fetch Semrush data (sequential to avoid gateway rate-limit spikes)
        const rows: SemrushKeywordRow[] = []
        for (const kw of keywords) {
          rows.push(await fetchSemrush(kw))
        }

        const today = new Date().toISOString().slice(0, 10)
        const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10)

        // 2. Upsert today's snapshots
        const upsertRows = rows
          .filter(r => !r.error || r.volume !== null)
          .map(r => ({
            snapshot_date: today,
            keyword: r.keyword,
            database_code: 'pl',
            search_volume: r.volume,
            cpc: r.cpc,
            competition: r.competition,
            difficulty: r.difficulty,
            raw: { error: r.error ?? null },
          }))

        if (upsertRows.length > 0) {
          const { error: upsertErr } = await supabase
            .from('seo_daily_snapshots')
            .upsert(upsertRows, { onConflict: 'snapshot_date,keyword,database_code' })
          if (upsertErr) {
            console.error('SEO snapshot upsert failed', upsertErr)
          }
        }

        // 3. Fetch yesterday snapshots for delta
        const { data: prev } = await supabase
          .from('seo_daily_snapshots')
          .select('keyword,search_volume')
          .eq('snapshot_date', yesterday)
          .eq('database_code', 'pl')

        const prevMap = new Map<string, number | null>()
        for (const p of prev ?? []) prevMap.set(p.keyword, p.search_volume as number | null)

        const templateKeywords = rows.map(r => {
          const prevVol = prevMap.get(r.keyword)
          const delta = r.volume !== null && prevVol !== null && prevVol !== undefined
            ? (r.volume - prevVol)
            : null
          return {
            keyword: r.keyword,
            volume: r.volume,
            cpc: r.cpc,
            competition: r.competition,
            difficulty: r.difficulty,
            volumeDelta: delta,
          }
        })

        const totalVolume = templateKeywords.reduce((s, k) => s + (k.volume ?? 0), 0)
        const failed = rows.filter(r => r.error).length

        // 4. Enqueue email (inline — no JWT flow needed for cron)
        const templateName = 'seo-daily-report'
        const template = TEMPLATES[templateName]
        if (!template) {
          return Response.json({ error: 'template_missing' }, { status: 500 })
        }
        const templateData = {
          reportDate: today,
          clinicName: 'Klinika Promedian',
          location: 'Warszawa Bielany, ul. Wójcickiego 4',
          keywords: templateKeywords,
          totalVolume,
          keywordsTracked: templateKeywords.length,
          keywordsFailed: failed,
        }

        const messageId = crypto.randomUUID()
        const idempotencyKey = `seo-daily-${today}`
        let emailSent = false
        let emailError: string | null = null

        try {
          // Suppression check
          const { data: suppressed } = await supabase
            .from('suppressed_emails')
            .select('id')
            .eq('email', recipient.toLowerCase())
            .maybeSingle()

          if (suppressed) {
            emailError = 'recipient_suppressed'
          } else {
            // Ensure unsubscribe token
            const normalizedEmail = recipient.toLowerCase()
            let unsubscribeToken: string | null = null
            const { data: existingToken } = await supabase
              .from('email_unsubscribe_tokens')
              .select('token,used_at')
              .eq('email', normalizedEmail)
              .maybeSingle()
            if (existingToken && !existingToken.used_at) {
              unsubscribeToken = existingToken.token as string
            } else {
              const t = generateToken()
              await supabase
                .from('email_unsubscribe_tokens')
                .upsert({ token: t, email: normalizedEmail }, { onConflict: 'email', ignoreDuplicates: true })
              const { data: back } = await supabase
                .from('email_unsubscribe_tokens')
                .select('token')
                .eq('email', normalizedEmail)
                .maybeSingle()
              unsubscribeToken = (back?.token as string) ?? t
            }

            // Render
            const element = React.createElement(template.component, templateData)
            const html = await render(element)
            const plainText = await render(element, { plainText: true })
            const subject = typeof template.subject === 'function'
              ? template.subject(templateData)
              : template.subject

            await supabase.from('email_send_log').insert({
              message_id: messageId,
              template_name: templateName,
              recipient_email: recipient,
              status: 'pending',
            })

            const { error: enqErr } = await supabase.rpc('enqueue_email', {
              queue_name: 'transactional_emails',
              payload: {
                message_id: messageId,
                to: recipient,
                from: `${SITE_NAME} <noreply@${FROM_DOMAIN}>`,
                sender_domain: SENDER_DOMAIN,
                subject,
                html,
                text: plainText,
                purpose: 'transactional',
                label: templateName,
                idempotency_key: idempotencyKey,
                unsubscribe_token: unsubscribeToken,
                queued_at: new Date().toISOString(),
              },
            })
            if (enqErr) {
              emailError = `enqueue_failed: ${enqErr.message}`
              await supabase.from('email_send_log').insert({
                message_id: messageId,
                template_name: templateName,
                recipient_email: recipient,
                status: 'failed',
                error_message: emailError,
              })
            } else {
              emailSent = true
            }
          }
        } catch (err) {
          emailError = err instanceof Error ? err.message : String(err)
        }

        // 5. Record run
        await supabase.from('seo_report_runs').insert({
          run_date: today,
          keywords_count: rows.length,
          keywords_failed: failed,
          email_sent: emailSent,
          email_recipient: recipient,
          duration_ms: Date.now() - startTs,
          error_message: emailError,
        })

        return Response.json({
          success: true,
          date: today,
          keywords: rows.length,
          failed,
          totalVolume,
          emailSent,
          emailError,
          durationMs: Date.now() - startTs,
        })
      },
    },
  },
})
