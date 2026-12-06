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
  resolved?: string[]
  remaining?: string[]
  fetchedAt?: string
  panelUrl?: string
}

const Email = ({
  site = 'https://myskincode.ai/',
  resolved = ['Domena niezweryfikowana w GSC.'],
  remaining = [],
  fetchedAt = new Date().toISOString(),
  panelUrl = 'https://myskincode.ai/admin/seo',
}: Props) => (
  <Html lang="pl" dir="ltr">
    <Head />
    <Preview>{`Google Search Console: rozwiązano ${resolved.length} ${resolved.length === 1 ? 'problem' : 'problemów'}`}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>✅ Problemy GSC rozwiązane</Heading>
        <Text style={lead}>
          Dla domeny <strong>{site}</strong> przestało zgłaszać się{' '}
          {resolved.length} {resolved.length === 1 ? 'problem' : 'problemów'}.
        </Text>

        <Section style={cardOk}>
          <Heading as="h2" style={h2}>
            Rozwiązane
          </Heading>
          {resolved.map((p, i) => (
            <Text key={i} style={listItem}>
              ✓ {p}
            </Text>
          ))}
        </Section>

        {remaining.length > 0 && (
          <Section style={cardWarn}>
            <Heading as="h2" style={h2}>
              Wciąż otwarte ({remaining.length})
            </Heading>
            {remaining.map((p, i) => (
              <Text key={i} style={listItem}>
                • {p}
              </Text>
            ))}
          </Section>
        )}

        {remaining.length === 0 && (
          <Section style={cardOk}>
            <Text style={listItem}>🎉 Wszystkie znane problemy GSC są obecnie rozwiązane.</Text>
          </Section>
        )}

        <Section style={ctaWrap}>
          <Link href={panelUrl} style={cta}>
            Otwórz panel monitoringu →
          </Link>
        </Section>

        <Text style={meta}>Czas wykrycia: {new Date(fetchedAt).toLocaleString('pl-PL')}</Text>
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
    const count = Array.isArray(data?.resolved) ? (data.resolved as unknown[]).length : 1
    return `✅ GSC: rozwiązano ${count} ${count === 1 ? 'problem' : 'problemów'}`
  },
  displayName: 'GSC resolved',
  previewData: {
    site: 'https://myskincode.ai/',
    resolved: ['Domena niezweryfikowana w GSC.'],
    remaining: [],
    fetchedAt: new Date().toISOString(),
    panelUrl: 'https://myskincode.ai/admin/seo',
  },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif' }
const container = { padding: '24px', maxWidth: '560px', margin: '0 auto' }
const h1 = { fontSize: '22px', fontWeight: 700 as const, color: '#0f172a', margin: '0 0 12px' }
const h2 = { fontSize: '14px', fontWeight: 700 as const, color: '#0f172a', margin: '0 0 8px', textTransform: 'uppercase' as const, letterSpacing: '0.08em' }
const lead = { fontSize: '14px', color: '#334155', lineHeight: '22px', margin: '0 0 20px' }
const cardOk = { background: '#dcfce7', border: '1px solid #16a34a', borderRadius: '8px', padding: '16px 18px', margin: '0 0 16px' }
const cardWarn = { background: '#fef3c7', border: '1px solid #f59e0b', borderRadius: '8px', padding: '16px 18px', margin: '0 0 16px' }
const listItem = { fontSize: '14px', color: '#1e293b', margin: '4px 0' }
const ctaWrap = { textAlign: 'center' as const, margin: '28px 0' }
const cta = { display: 'inline-block', background: '#0f172a', color: '#ffffff', padding: '12px 22px', borderRadius: '6px', textDecoration: 'none', fontSize: '14px', fontWeight: 600 as const }
const meta = { fontSize: '12px', color: '#64748b', margin: '20px 0 4px' }
const footer = { fontSize: '11px', color: '#94a3b8', margin: '8px 0 0' }
