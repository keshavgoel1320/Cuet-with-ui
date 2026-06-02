/* ═══════════════════════════════════════════════════════
   useUser Hook — Current user + membership + usage
   
   Combines NextAuth session with membership data and
   usage limits for a unified user context.
   ═══════════════════════════════════════════════════════ */

'use client';

import { useSession } from 'next-auth/react';
import { useState, useEffect, useCallback } from 'react';

export interface MembershipInfo {
  tier: 'FREE' | 'PRO';
  queriesToday: number;
  dailyLimit: number;
  remaining: number;
  subscriptionStatus: string;
}

export interface UserInfo {
  id: string;
  name: string | null;
  email: string | null;
  image: string | null;
  membership: MembershipInfo | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  refresh: () => void;
}

const DEFAULT_MEMBERSHIP: MembershipInfo = {
  tier: 'FREE',
  queriesToday: 0,
  dailyLimit: 10,
  remaining: 10,
  subscriptionStatus: 'inactive',
};

export function useUser(): UserInfo {
  const { data: session, status } = useSession();
  const [membership, setMembership] = useState<MembershipInfo | null>(null);
  const [membershipLoaded, setMembershipLoaded] = useState(false);

  const fetchMembership = useCallback(async () => {
    if (!session?.user?.id) return;

    try {
      const res = await fetch('/api/usage');
      if (res.ok) {
        const data = await res.json();
        setMembership({
          tier: data.tier,
          queriesToday: data.queriesToday,
          dailyLimit: data.dailyLimit,
          remaining: data.remaining,
          subscriptionStatus: data.subscriptionStatus || 'inactive',
        });
      }
    } catch {
      // Silently fail — use defaults
    } finally {
      setMembershipLoaded(true);
    }
  }, [session?.user?.id]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchMembership();
  }, [fetchMembership]);

  return {
    id: session?.user?.id || '',
    name: session?.user?.name || null,
    email: session?.user?.email || null,
    image: session?.user?.image || null,
    membership: membershipLoaded ? (membership || DEFAULT_MEMBERSHIP) : null,
    isLoading: status === 'loading' || (status === 'authenticated' && !membershipLoaded),
    isAuthenticated: status === 'authenticated',
    refresh: fetchMembership,
  };
}
