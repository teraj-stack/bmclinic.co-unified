import { PrismaClient } from '@prisma/client';

// Vercel Fluid Compute & Prisma Postgres best practice:
// Prefer pooled connection string (DATABASE_URL_POOLED) at runtime, falling back to DATABASE_URL.
// Never wrap PrismaClient in a JS Proxy (breaks NextAuth adapter introspection).
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createCorePrismaClient(): PrismaClient {
  const runtimeUrl = process.env.DATABASE_URL_POOLED || process.env.DATABASE_URL;
  if (runtimeUrl) {
    return new PrismaClient({
      datasources: { db: { url: runtimeUrl } },
    });
  }
  return new PrismaClient();
}

export const prisma = globalForPrisma.prisma ?? createCorePrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
