import React from 'react'
import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Link,
  Preview,
  Section,
  Text,
} from '@react-email/components'
import type { TemplateEntry } from './registry'

interface Props {
  site?: string
  problems?: string[]
  fetchedAt?: string
  panelUrl?: string
}

const Email = ({
  site = 'https://myskincode.ai/',
  problems = ['Wykryto nowy problem w Google Search Console.'],
  fetchedAt = new Date().toISOString(),
  panelUrl = 'https://myskincode.ai/admin/seo',
}: Props) => (
  <Html lang="pl" dir="ltr">
    <Head />
    <Preview>Google Search Console: {problems[0]}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>Alert Google Search Console</Heading>
        <Text style={lead}>
          Wykryto {problems.length} {problems.length === 1 ? 'nowy problem' : 'nowych problemów'} dla
          domeny <strong>{site}</strong>.
        </Text>

        <Section style={card}>
          <Heading as="h2" style={h2}>
            Lista problemów
          </Heading>
          {problems.map((p, i) => (
            <Text key={i} style={listItem}>
              • {p}
            </Text>
          ))}
        </Section>

        <Section style={ctaWrap}>
          <Link href={panelUrl} style={cta}>
            Otwórz panel monitoringu →
          </Link>
        </Section>

        <Text style={meta}>
          Czas wykrycia: {new Date(fetchedAt).toLocaleString('pl-PL')}
        </Text>
        <Text style={footer}>
          Ten alert został wysłany, ponieważ Twój adres jest na liście odbiorców alertów GSC w panelu admina.
        </Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: Email,
  subject: (data: Record<string, unknown>) => {
    const count = Array.isArray(data?.problems) ? (data.problems as unknown[]).length : 1
    return `🚨 GSC alert: ${count} ${count === 1 ? 'nowy problem' : 'nowych problemów'}`
  },
  displayName: 'GSC alert',
  previewData: {
    site: 'https://myskincode.ai/',
    problems: [
      'Domena niezweryfikowana w GSC.',
      'Sitemap zgłosił 2 błędów.',
      '1 z 5 kluczowych URL nie jest OK.',
    ],
    fetchedAt: new Date().toISOString(),
    panelUrl: 'https://myskincode.ai/admin/seo',
  },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif' }
const container = { padding: '24px', maxWidth: '560px', margin: '0 auto' }
const h1 = { fontSize: '22px', fontWeight: 700 as const, color: '#0f172a', margin: '0 0 12px' }
const h2 = { fontSize: '14px', fontWeight: 700 as const, color: '#0f172a', margin: '0 0 8px', textTransform: 'uppercase' as const, letterSpacing: '0.08em' }
const lead = { fontSize: '14px', color: '#334155', lineHeight: '22px', margin: '0 0 20px' }
const card = { background: '#fef3c7', border: '1px solid #f59e0b', borderRadius: '8px', padding: '16px 18px', margin: '0 0 20px' }
const listItem = { fontSize: '14px', color: '#1e293b', margin: '4px 0' }
const ctaWrap = { textAlign: 'center' as const, margin: '28px 0' }
const cta = { display: 'inline-block', background: '#0f172a', color: '#ffffff', padding: '12px 22px', borderRadius: '6px', textDecoration: 'none', fontSize: '14px', fontWeight: 600 as const }
const meta = { fontSize: '12px', color: '#64748b', margin: '20px 0 4px' }
const footer = { fontSize: '11px', color: '#94a3b8', margin: '8px 0 0' }
