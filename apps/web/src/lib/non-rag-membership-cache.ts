import { prisma } from '@/lib/prisma';
import { getISTMidnight } from '@/lib/ist-date';

export interface CachedNonRagMembership {
  tier: 'FREE' | 'PRO';
  nonRagQueriesToday: number;
  nonRagQueriesResetAt: Date;
  fetchedAt: number;     // epoch ms
}

const nonRagMembershipCache = new Map<string, CachedNonRagMembership>();
const MEMBERSHIP_CACHE_TTL = 5 * 60 * 1000; // 5 minutes

/** Get membership from cache or DB (only blocks on cache miss) */
export async function getCachedNonRagMembership(userId: string): Promise<CachedNonRagMembership> {
  const cached = nonRagMembershipCache.get(userId);
  const now = Date.now();

  if (cached && (now - cached.fetchedAt) < MEMBERSHIP_CACHE_TTL) {
    return cached;
  }

  // Cache miss — hit the DB
  try {
    let membership = await prisma.membership.findUnique({ where: { userId } });
    if (!membership) {
      membership = await prisma.membership.create({ data: { userId } });
    }

    const entry: CachedNonRagMembership = {
      tier: membership.tier,
      nonRagQueriesToday: membership.nonRagQueriesToday,
      nonRagQueriesResetAt: membership.nonRagQueriesResetAt,
      fetchedAt: now,
    };
    nonRagMembershipCache.set(userId, entry);
    return entry;
  } catch {
    // On DB error, return safe defaults
    return { tier: 'FREE', nonRagQueriesToday: 0, nonRagQueriesResetAt: new Date(), fetchedAt: now };
  }
}

/** Update the in-memory cache after a successful query */
export function bumpCacheQueryCount(userId: string): void {
  const cached = nonRagMembershipCache.get(userId);
  if (cached) {
    cached.nonRagQueriesToday += 1;
  }
}

/** Invalidate cache on daily reset */
export function resetCacheForUser(userId: string): void {
  const cached = nonRagMembershipCache.get(userId);
  if (cached) {
    cached.nonRagQueriesToday = 0;
    cached.nonRagQueriesResetAt = getISTMidnight();
  }
}

// Auto-cleanup cache every 10 minutes
const cacheCleanupInterval = setInterval(() => {
  const now = Date.now();
  for (const [key, val] of nonRagMembershipCache) {
    if (now - val.fetchedAt > MEMBERSHIP_CACHE_TTL * 3) nonRagMembershipCache.delete(key);
  }
}, 10 * 60 * 1000);
if (cacheCleanupInterval && typeof cacheCleanupInterval === 'object' && 'unref' in cacheCleanupInterval) {
  cacheCleanupInterval.unref();
}
