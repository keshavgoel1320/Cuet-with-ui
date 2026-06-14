/* ═══════════════════════════════════════════════════════
   Auth.js (NextAuth v5) — Google OAuth + Prisma Adapter
   
   Uses JWT strategy for fast middleware checks with
   Prisma adapter for user persistence in PostgreSQL.
   ═══════════════════════════════════════════════════════ */

import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import { PrismaAdapter } from '@auth/prisma-adapter';
import { prisma } from '@/lib/prisma';
import { logger } from '@/lib/logger';

export const { handlers, signIn, signOut, auth } = NextAuth({
  trustHost: true,
  adapter: PrismaAdapter(prisma),
  session: { strategy: 'jwt' },

  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],

  pages: {
    signIn: '/login',
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
      }
      return session;
    },
  },

  events: {
    async createUser({ user }) {
      logger.auth.info('New user created', {
        userId: user.id,
        email: user.email ?? undefined,
      });

      // Auto-create membership for new signups
      try {
        const isPremiumUser = user.email === 'aryannnthakurrr@gmail.com' || user.email?.toLowerCase() === 'keshavgoel1320@gmail.com';
        await prisma.membership.create({
          data: { 
            userId: user.id!,
            tier: isPremiumUser ? 'PRO' : 'FREE'
          },
        });
        logger.auth.info(`Default membership created (Tier: ${isPremiumUser ? 'PRO' : 'FREE'})`, { userId: user.id });
      } catch (err) {
        logger.auth.error('Failed to create membership', {
          userId: user.id,
          error: String(err),
        });
      }
    },

    async signIn({ user, account }) {
      logger.auth.info('User signed in', {
        userId: user.id,
        provider: account?.provider,
      });
    },
  },
});
