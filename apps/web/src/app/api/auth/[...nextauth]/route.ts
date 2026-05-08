/* ═══════════════════════════════════════════════════════
   Auth API Route Handler
   Handles GET /api/auth/* and POST /api/auth/*
   (sign-in, sign-out, callbacks, session, etc.)
   ═══════════════════════════════════════════════════════ */

import { handlers } from '@/auth';

export const { GET, POST } = handlers;
