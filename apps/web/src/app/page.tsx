import { APP_NAME } from '@solert/shared';

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-start justify-center gap-6 px-6">
      <p className="text-sm uppercase tracking-widest text-violet-400">Phase 1 — Foundation</p>
      <h1 className="text-4xl font-semibold sm:text-5xl">{APP_NAME}</h1>
      <p className="max-w-xl text-lg text-slate-300">
        Real-time Solana wallet intelligence for Telegram. This dashboard is currently a Phase 1
        scaffold — wallet tracking, alerts, and AI summaries land in the phases described in{' '}
        <code className="rounded bg-slate-800 px-1.5 py-0.5 text-sm">
          docs/development-roadmap.md
        </code>
        .
      </p>
    </main>
  );
}
