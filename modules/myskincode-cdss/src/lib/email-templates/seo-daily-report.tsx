import React from 'react'
import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
  Hr,
} from '@react-email/components'
import type { TemplateEntry } from './registry'

export interface KeywordRow {
  keyword: string
  volume: number | null
  cpc: number | null
  competition: number | null
  difficulty: number | null
  volumeDelta?: number | null // vs. previous snapshot
}

export interface SeoDailyReportProps {
  reportDate?: string
  clinicName?: string
  location?: string
  keywords?: KeywordRow[]
  totalVolume?: number
  keywordsTracked?: number
  keywordsFailed?: number
}

const fmt = (v: number | null | undefined, digits = 0) =>
  v === null || v === undefined || Number.isNaN(v)
    ? '—'
    : Number(v).toLocaleString('pl-PL', {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
      })

const fmtDelta = (d: number | null | undefined) => {
  if (d === null || d === undefined || Number.isNaN(d)) return ''
  if (d === 0) return ' (—)'
  const sign = d > 0 ? '▲' : '▼'
  return ` ${sign}${Math.abs(d)}`
}

const deltaColor = (d: number | null | undefined) => {
  if (d === null || d === undefined || d === 0) return '#6b7280'
  return d > 0 ? '#059669' : '#dc2626'
}

const SeoDailyReportEmail = ({
  reportDate = new Date().toISOString().slice(0, 10),
  clinicName = 'Klinika Promedian',
  location = 'Warszawa Bielany, ul. Wójcickiego 4',
  keywords = [],
  totalVolume = 0,
  keywordsTracked = 0,
  keywordsFailed = 0,
}: SeoDailyReportProps) => (
  <Html lang="pl" dir="ltr">
    <Head />
    <Preview>
      {`Raport SEO ${reportDate} — ${keywordsTracked} fraz, łączny wolumen ${fmt(totalVolume)}/mies.`}
    </Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>Raport SEO — {reportDate}</Heading>
        <Text style={muted}>
          {clinicName} · {location}
        </Text>

        <Section style={statsBox}>
          <Text style={statLine}>
            <strong>Frazy monitorowane:</strong> {keywordsTracked}
            {keywordsFailed > 0 ? ` (błędów: ${keywordsFailed})` : ''}
          </Text>
          <Text style={statLine}>
            <strong>Łączny wolumen wyszukań:</strong> {fmt(totalVolume)}/mies.
          </Text>
        </Section>

        <Hr style={hr} />

        <Heading as="h2" style={h2}>
          Frazy kluczowe (dane Semrush · baza PL)
        </Heading>

        <table style={table} cellPadding={0} cellSpacing={0}>
          <thead>
            <tr>
              <th style={th}>Fraza</th>
              <th style={thRight}>Vol/mies</th>
              <th style={thRight}>CPC $</th>
              <th style={thRight}>KDI</th>
            </tr>
          </thead>
          <tbody>
            {keywords.map((k, i) => (
              <tr key={i} style={i % 2 ? rowAlt : row}>
                <td style={td}>{k.keyword}</td>
                <td style={tdRight}>
                  {fmt(k.volume)}
                  <span style={{ color: deltaColor(k.volumeDelta), fontSize: 11 }}>
                    {fmtDelta(k.volumeDelta)}
                  </span>
                </td>
                <td style={tdRight}>{fmt(k.cpc, 2)}</td>
                <td style={tdRight}>{fmt(k.difficulty, 0)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <Hr style={hr} />

        <Text style={footer}>
          Snapshot zapisany w bazie ({reportDate}). Wysłano automatycznie o
          06:00 UTC. Źródło danych: Semrush.
        </Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: SeoDailyReportEmail,
  subject: (data: Record<string, any>) =>
    `Raport SEO ${data.reportDate ?? ''} — Klinika Promedian`,
  displayName: 'Codzienny raport SEO — Promedian',
  previewData: {
    reportDate: '2026-07-01',
    clinicName: 'Klinika Promedian',
    location: 'Warszawa Bielany, ul. Wójcickiego 4',
    keywordsTracked: 3,
    keywordsFailed: 0,
    totalVolume: 1470,
    keywords: [
      { keyword: 'usuwanie tatuażu Warszawa', volume: 880, cpc: 1.4, competition: 0.18, difficulty: 18, volumeDelta: 0 },
      { keyword: 'radiofrekwencja mikroigłowa Warszawa', volume: 480, cpc: 0.79, competition: 0.07, difficulty: 7, volumeDelta: 20 },
      { keyword: 'laser pikosekundowy Warszawa', volume: 110, cpc: 1.25, competition: 0.11, difficulty: 11, volumeDelta: -10 },
    ] as KeywordRow[],
  },
} satisfies TemplateEntry

const main: React.CSSProperties = {
  backgroundColor: '#ffffff',
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  color: '#0f172a',
}
const container: React.CSSProperties = {
  maxWidth: 640,
  margin: '0 auto',
  padding: '28px 24px',
}
const h1: React.CSSProperties = {
  fontSize: 22,
  fontWeight: 700,
  margin: '0 0 4px',
  color: '#0f172a',
}
const h2: React.CSSProperties = {
  fontSize: 15,
  fontWeight: 600,
  margin: '18px 0 10px',
  color: '#0f172a',
}
const muted: React.CSSProperties = { fontSize: 13, color: '#64748b', margin: 0 }
const statsBox: React.CSSProperties = {
  background: '#f1f5f9',
  borderRadius: 8,
  padding: '14px 16px',
  margin: '18px 0 6px',
}
const statLine: React.CSSProperties = { fontSize: 14, margin: '2px 0', color: '#0f172a' }
const hr: React.CSSProperties = { borderColor: '#e2e8f0', margin: '18px 0' }
const table: React.CSSProperties = {
  width: '100%',
  borderCollapse: 'collapse',
  fontSize: 13,
}
const th: React.CSSProperties = {
  textAlign: 'left',
  padding: '8px 10px',
  borderBottom: '2px solid #cbd5e1',
  color: '#334155',
  fontWeight: 600,
}
const thRight: React.CSSProperties = { ...th, textAlign: 'right' }
const row: React.CSSProperties = { background: '#ffffff' }
const rowAlt: React.CSSProperties = { background: '#f8fafc' }
const td: React.CSSProperties = {
  padding: '8px 10px',
  borderBottom: '1px solid #e2e8f0',
  color: '#0f172a',
}
const tdRight: React.CSSProperties = { ...td, textAlign: 'right' }
const footer: React.CSSProperties = {
  fontSize: 12,
  color: '#64748b',
  marginTop: 10,
  lineHeight: 1.5,
}
