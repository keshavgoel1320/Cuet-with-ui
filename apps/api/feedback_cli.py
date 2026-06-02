"""CLI tool to view and analyze RAG answer feedback from the database.

Usage:
    cd apps/api
    uv run python feedback_cli.py                # Summary overview
    uv run python feedback_cli.py --downs        # Show all thumbs-down with notes
    uv run python feedback_cli.py --recent 20    # Show last 20 feedbacks
    uv run python feedback_cli.py --stats        # Detailed stats breakdown
"""

from __future__ import annotations

import argparse
import os
import sys
from datetime import datetime

try:
    import psycopg2
except ImportError:
    print("Installing psycopg2-binary...")
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "psycopg2-binary", "-q"])
    import psycopg2


def get_connection():
    """Connect to the PostgreSQL database using the same env as the web app."""
    # Try loading from apps/web/.env
    env_path = os.path.join(os.path.dirname(__file__), "..", "web", ".env")
    if os.path.exists(env_path):
        with open(env_path) as f:
            for line in f:
                line = line.strip()
                if line and not line.startswith("#") and "=" in line:
                    key, _, val = line.partition("=")
                    val = val.strip().strip('"').strip("'")
                    if key.strip() not in os.environ:
                        os.environ[key.strip()] = val

    db_url = os.environ.get("DATABASE_URL") or os.environ.get("DIRECT_URL")
    if not db_url:
        print("ERROR: DATABASE_URL not found. Set it or ensure apps/web/.env exists.")
        sys.exit(1)

    return psycopg2.connect(db_url)


def cmd_summary(conn):
    """Print a quick summary of all feedback."""
    cur = conn.cursor()

    cur.execute('SELECT COUNT(*) FROM "RagFeedback"')
    total = cur.fetchone()[0]

    cur.execute('SELECT COUNT(*) FROM "RagFeedback" WHERE vote = %s', ("up",))
    ups = cur.fetchone()[0]

    cur.execute('SELECT COUNT(*) FROM "RagFeedback" WHERE vote = %s', ("down",))
    downs = cur.fetchone()[0]

    cur.execute('SELECT COUNT(*) FROM "RagFeedback" WHERE vote = %s AND note IS NOT NULL AND note != %s', ("down", ""))
    downs_with_notes = cur.fetchone()[0]

    print("=" * 60)
    print("  RAG Answer Feedback — Summary")
    print("=" * 60)
    print(f"  Total feedback entries:    {total}")
    print(f"  👍 Thumbs up:              {ups}")
    print(f"  👎 Thumbs down:            {downs}")
    print(f"  📝 Downs with notes:       {downs_with_notes}")
    if total > 0:
        print(f"  Satisfaction rate:         {ups / total * 100:.1f}%")
    print("=" * 60)


def cmd_downs(conn):
    """Show all thumbs-down feedback with notes."""
    cur = conn.cursor()
    cur.execute('''
        SELECT f."createdAt", f."questionText", f.note, u.email
        FROM "RagFeedback" f
        LEFT JOIN "User" u ON f."userId" = u.id
        WHERE f.vote = 'down'
        ORDER BY f."createdAt" DESC
    ''')
    rows = cur.fetchall()

    if not rows:
        print("No thumbs-down feedback found.")
        return

    print(f"\n{'=' * 70}")
    print(f"  👎 Thumbs Down Feedback ({len(rows)} total)")
    print(f"{'=' * 70}\n")

    for i, (created_at, question, note, email) in enumerate(rows, 1):
        ts = created_at.strftime("%Y-%m-%d %H:%M") if isinstance(created_at, datetime) else str(created_at)
        user = email or "anonymous"
        q_short = (question[:80] + "...") if len(question) > 80 else question

        print(f"  [{i}] {ts}  |  {user}")
        print(f"      Q: {q_short}")
        if note:
            print(f"      📝 Note: {note}")
        else:
            print(f"      (no note provided)")
        print()


def cmd_recent(conn, limit: int):
    """Show the most recent N feedback entries."""
    cur = conn.cursor()
    cur.execute('''
        SELECT f.vote, f."createdAt", f."questionText", f.note, u.email
        FROM "RagFeedback" f
        LEFT JOIN "User" u ON f."userId" = u.id
        ORDER BY f."createdAt" DESC
        LIMIT %s
    ''', (limit,))
    rows = cur.fetchall()

    if not rows:
        print("No feedback found.")
        return

    print(f"\n  Last {len(rows)} feedback entries:\n")
    print(f"  {'Vote':<6} {'Time':<18} {'User':<25} {'Question':<40} {'Note'}")
    print(f"  {'-'*6} {'-'*18} {'-'*25} {'-'*40} {'-'*20}")

    for vote, created_at, question, note, email in rows:
        ts = created_at.strftime("%Y-%m-%d %H:%M") if isinstance(created_at, datetime) else str(created_at)[:16]
        user = (email or "anon")[:24]
        q_short = (question[:38] + "..") if len(question) > 38 else question
        icon = "👍" if vote == "up" else "👎"
        note_short = (note[:18] + "..") if note and len(note) > 18 else (note or "—")

        print(f"  {icon:<6} {ts:<18} {user:<25} {q_short:<40} {note_short}")


def cmd_stats(conn):
    """Detailed statistics breakdown."""
    cur = conn.cursor()

    # By day
    cur.execute('''
        SELECT DATE("createdAt") as day,
               COUNT(*) FILTER (WHERE vote = 'up') as ups,
               COUNT(*) FILTER (WHERE vote = 'down') as downs,
               COUNT(*) as total
        FROM "RagFeedback"
        GROUP BY DATE("createdAt")
        ORDER BY day DESC
        LIMIT 14
    ''')
    daily = cur.fetchall()

    print(f"\n{'=' * 60}")
    print("  Daily Feedback Breakdown (last 14 days)")
    print(f"{'=' * 60}")
    print(f"  {'Date':<14} {'👍 Up':<10} {'👎 Down':<10} {'Total':<10} {'Rate'}")
    print(f"  {'-'*14} {'-'*10} {'-'*10} {'-'*10} {'-'*8}")

    for day, ups, downs, total in daily:
        rate = f"{ups / total * 100:.0f}%" if total > 0 else "—"
        print(f"  {str(day):<14} {ups:<10} {downs:<10} {total:<10} {rate}")

    # Top negative questions
    cur.execute('''
        SELECT "questionText", COUNT(*) as cnt
        FROM "RagFeedback"
        WHERE vote = 'down'
        GROUP BY "questionText"
        ORDER BY cnt DESC
        LIMIT 10
    ''')
    top_neg = cur.fetchall()

    if top_neg:
        print(f"\n{'=' * 60}")
        print("  Most Downvoted Questions")
        print(f"{'=' * 60}")
        for i, (q, cnt) in enumerate(top_neg, 1):
            q_short = (q[:60] + "...") if len(q) > 60 else q
            print(f"  {i}. ({cnt}x 👎) {q_short}")


def main():
    parser = argparse.ArgumentParser(
        description="CLI tool to view RAG answer feedback from the database",
        formatter_class=argparse.RawDescriptionHelpFormatter,
    )
    parser.add_argument("--downs", action="store_true", help="Show all thumbs-down feedback with notes")
    parser.add_argument("--recent", type=int, metavar="N", help="Show the last N feedback entries")
    parser.add_argument("--stats", action="store_true", help="Show detailed daily stats breakdown")

    args = parser.parse_args()

    conn = get_connection()
    try:
        if args.downs:
            cmd_downs(conn)
        elif args.recent:
            cmd_recent(conn, args.recent)
        elif args.stats:
            cmd_stats(conn)
        else:
            cmd_summary(conn)
    finally:
        conn.close()


if __name__ == "__main__":
    main()
