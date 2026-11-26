import Link from 'next/link';

export default function ResumeStubPage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-dark-bg px-6 text-center text-zinc-300 dot-bg">
      <div className="relative z-10 max-w-lg space-y-6 rounded-2xl border border-zinc-900 bg-zinc-950/80 p-8 shadow-2xl backdrop-blur-md">
        <span className="inline-block rounded-full border border-brand-blue/25 bg-brand-blue/10 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-brand-blue">
          /resume // Route Active
        </span>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-white">
          Resume Route (Phase A Stub)
        </h1>
        <p className="font-body text-sm leading-relaxed text-zinc-400">
          Next.js App Router migration stub. The full ATS-friendly, print-ready resume will be implemented here in Phase C.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 font-mono text-xs uppercase tracking-wider text-zinc-950 transition-all duration-300 hover:bg-zinc-200"
          >
            Back to Portfolio
          </Link>
        </div>
      </div>
    </main>
  );
}
