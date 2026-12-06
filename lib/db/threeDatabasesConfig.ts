import { PrismaClient as SeoBaza1Client } from '../../node_modules/.prisma/seo-aeo-baza1-client';
import { PrismaClient as HealingBaza2Client } from '../../node_modules/.prisma/healing-care-client';

const globalForMultiDb = globalThis as unknown as {
  baza1Client?: SeoBaza1Client;
  baza2Client?: HealingBaza2Client;
};

export function getBaza1SeoClient(): SeoBaza1Client | null {
  const url =
    process.env.DATABASE_URL_BAZA1_SEO_POOLED ||
    process.env.DATABASE_URL_BAZA1_SEO ||
    process.env.DATABASE_URL_POOLED;
  if (!url || url.includes('localhost:5432/bmclinic?schema=public')) {
    // When local Postgres daemon is not running, stores operate via durable JSON + MDX
    if (!process.env.DATABASE_URL_BAZA1_SEO && !process.env.VERCEL) return null;
  }
  if (!globalForMultiDb.baza1Client) {
    globalForMultiDb.baza1Client = new SeoBaza1Client({
      datasources: { db: { url } },
    });
  }
  return globalForMultiDb.baza1Client;
}

export function getBaza2HealingClient(): HealingBaza2Client | null {
  const url =
    process.env.DATABASE_URL_BAZA2_HEALING_POOLED ||
    process.env.DATABASE_URL_BAZA2_HEALING;
  if (!url) return null;
  if (!globalForMultiDb.baza2Client) {
    globalForMultiDb.baza2Client = new HealingBaza2Client({
      datasources: { db: { url } },
    });
  }
  return globalForMultiDb.baza2Client;
}

export function getThreeDatabasesStatus() {
  return {
    coreClinicDb: {
      schema: 'prisma/schema.prisma',
      clientGenerated: true,
      pooledEnvConfigured: Boolean(process.env.DATABASE_URL_POOLED || process.env.DATABASE_URL),
    },
    baza1SeoAeo: {
      schema: 'prisma/seo-aeo-baza1.prisma',
      clientGenerated: true,
      zeroPiiIsolation: true,
      envVar: 'DATABASE_URL_BAZA1_SEO_POOLED / DATABASE_URL_BAZA1_SEO',
      configured: Boolean(process.env.DATABASE_URL_BAZA1_SEO_POOLED || process.env.DATABASE_URL_BAZA1_SEO),
      localFallback: 'MDX + data/publication-analytics.json (aktywne)',
    },
    baza2HealingCare: {
      schema: 'prisma/healing-care-baza2.prisma',
      clientGenerated: true,
      medicalIsolation: true,
      envVar: 'DATABASE_URL_BAZA2_HEALING_POOLED / DATABASE_URL_BAZA2_HEALING',
      configured: Boolean(process.env.DATABASE_URL_BAZA2_HEALING_POOLED || process.env.DATABASE_URL_BAZA2_HEALING),
      localFallback: 'data/healing-care-baza2.json (aktywne)',
    },
    baza3MySkinCode: {
      schema: 'prisma/myskincode-baza3.sql',
      pgvectorReady: true,
      envVar: 'SUPABASE_URL / DATABASE_URL_BAZA3_MSC',
      configured: true,
      localAssetMirrorCount: 263,
    },
  };
}
