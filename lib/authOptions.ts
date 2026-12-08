import crypto from 'node:crypto';
import type { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import EmailProvider from 'next-auth/providers/email';
import { PrismaAdapter } from '@auth/prisma-adapter';
import { prisma } from './prisma';
import { verifyFirebaseGoogleIdToken } from './firebaseTokenVerify';

export const AUTH_SECRET = process.env.NEXTAUTH_SECRET;

const DEFAULT_ADMIN_EMAILS = [
  'mlasers0110@gmail.com',
  'mlasers0110@icloud.com',
  'admin@bmclinic.co',
  'kontakt@bmclinic.co',
  'jan.bujok@bmclinic.co',
  'admin@bmclinic.net',
  'kontakt@bujokmedical.pl',
];

const DEFAULT_DOCTOR_EMAILS = [
  'jan.bujok@bmclinic.co',
  'jan.bujok@bmclinic.net',
];

function parseEmailList(raw: string | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
}

function getAllowedAdminEmails(): Set<string> {
  return new Set([
    ...DEFAULT_ADMIN_EMAILS,
    ...parseEmailList(process.env.ADMIN_EMAIL),
    ...parseEmailList(process.env.ADMIN_EMAILS),
  ]);
}

function getAllowedDoctorEmails(): Set<string> {
  return new Set([
    ...DEFAULT_DOCTOR_EMAILS,
    ...parseEmailList(process.env.DOCTOR_EMAIL),
    ...parseEmailList(process.env.DOCTOR_EMAILS),
  ]);
}

function timingSafeTextMatch(provided: string, expected: string): boolean {
  const a = crypto.createHash('sha256').update(provided, 'utf8').digest();
  const b = crypto.createHash('sha256').update(expected, 'utf8').digest();
  return crypto.timingSafeEqual(a, b);
}

function verifyPasswordSecret(
  provided: string,
  plainEnv: string | undefined,
  scryptHashEnv?: string | undefined
): boolean {
  if (!provided) return false;

  if (scryptHashEnv && scryptHashEnv.startsWith('scrypt:')) {
    const parts = scryptHashEnv.split(':');
    if (parts.length === 3) {
      const [, saltHex, keyHex] = parts;
      if (saltHex && keyHex) {
        try {
          const expectedKey = Buffer.from(keyHex, 'hex');
          const derived = crypto.scryptSync(provided, Buffer.from(saltHex, 'hex'), expectedKey.length);
          if (derived.length === expectedKey.length && crypto.timingSafeEqual(derived, expectedKey)) {
            return true;
          }
        } catch {
          // Malformed hash — fail closed
        }
      }
    }
  }

  if (plainEnv && plainEnv.length > 0) {
    return timingSafeTextMatch(provided, plainEnv);
  }

  return false;
}

export const authOptions: NextAuthOptions = {
  secret: AUTH_SECRET,
  ...(process.env.EMAIL_SERVER && process.env.DATABASE_URL
    ? { adapter: PrismaAdapter(prisma) as NextAuthOptions['adapter'] }
    : {}),
  providers: [
    CredentialsProvider({
      id: 'credentials',
      name: 'Logowanie administratora (BM Clinic)',
      credentials: {
        email: { label: 'E-mail', type: 'email' },
        password: { label: 'Hasło', type: 'password' },
        accessCode: { label: 'Kod dostępu', type: 'password' },
      },
      async authorize(credentials) {
        const rawEmail = (credentials?.email || '').trim().toLowerCase();
        const providedPassword = credentials?.password || credentials?.accessCode || '';

        if (!rawEmail || !providedPassword) {
          return null;
        }

        const adminEmails = getAllowedAdminEmails();
        const doctorEmails = getAllowedDoctorEmails();

        let resolvedRole: 'ADMIN' | 'DOCTOR' | null = null;

        if (
          adminEmails.has(rawEmail) &&
          verifyPasswordSecret(
            providedPassword,
            process.env.ADMIN_PASSWORD,
            process.env.ADMIN_PASSWORD_HASH
          )
        ) {
          resolvedRole = 'ADMIN';
        } else if (
          doctorEmails.has(rawEmail) &&
          verifyPasswordSecret(
            providedPassword,
            process.env.DOCTOR_PASSWORD,
            process.env.DOCTOR_PASSWORD_HASH
          )
        ) {
          resolvedRole = 'DOCTOR';
        }

        if (!resolvedRole) {
          return null;
        }

        // Try reading user metadata from DB if configured, while keeping verified role
        if (process.env.DATABASE_URL) {
          try {
            const dbUser = await prisma.user.findUnique({ where: { email: rawEmail } });
            if (dbUser) {
              return {
                id: dbUser.id,
                email: dbUser.email,
                name: dbUser.name ?? (resolvedRole === 'ADMIN' ? 'Administrator BM Clinic' : 'dr Jan Bujok'),
                role: resolvedRole,
              };
            }
          } catch {
            // DB unreachable — continue with stateless JWT auth
          }
        }

        return {
          id: resolvedRole === 'DOCTOR' ? 'dr-jan-bujok' : `usr-${rawEmail.replace(/[^a-z0-9]/g, '-')}`,
          email: rawEmail,
          name:
            resolvedRole === 'ADMIN'
              ? 'Administrator BM Clinic'
              : 'dr Jan Bujok',
          role: resolvedRole,
        };
      },
    }),
    CredentialsProvider({
      id: 'firebase-google',
      name: 'Logowanie przez Google (Firebase)',
      credentials: {
        idToken: { label: 'Firebase ID Token', type: 'text' },
      },
      async authorize(credentials) {
        const idToken = credentials?.idToken?.trim();
        if (!idToken) return null;

        const verified = await verifyFirebaseGoogleIdToken(idToken);
        if (!verified) return null;

        const adminEmails = getAllowedAdminEmails();
        const doctorEmails = getAllowedDoctorEmails();

        let resolvedRole: 'ADMIN' | 'DOCTOR' | 'PATIENT' = 'PATIENT';
        if (adminEmails.has(verified.email)) {
          resolvedRole = 'ADMIN';
        } else if (doctorEmails.has(verified.email)) {
          resolvedRole = 'DOCTOR';
        }

        return {
          id: `firebase-${verified.uid}`,
          email: verified.email,
          name:
            verified.name ||
            (resolvedRole === 'ADMIN'
              ? 'Administrator BM Clinic'
              : resolvedRole === 'DOCTOR'
                ? 'Lekarz BM Clinic'
                : verified.email),
          role: resolvedRole,
        };
      },
    }),
    ...(process.env.EMAIL_SERVER && process.env.DATABASE_URL
      ? [
          EmailProvider({
            server: process.env.EMAIL_SERVER,
            from: process.env.EMAIL_FROM || 'kontakt@bujokmedical.pl',
          }),
        ]
      : []),
  ],
  session: { strategy: 'jwt' },
  pages: {
    signIn: '/logowanie',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const customRole = (user as { role?: string }).role;
        token.role = customRole ?? 'PATIENT';
        token.userId = user.id;
        token.email = user.email;
        token.name = user.name;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.role = (token.role as string) || 'PATIENT';
        session.user.id = (token.userId as string) || 'usr-admin';
      }
      return session;
    },
  },
};
