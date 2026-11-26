import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-dark-bg px-6 text-center text-zinc-300 dot-bg">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.06),transparent_60%)]" />
      <div className="relative z-10 max-w-md space-y-6 rounded-2xl border border-zinc-900 bg-zinc-950/80 p-8 shadow-2xl backdrop-blur-md">
        <span className="inline-block rounded-full border border-brand-blue/25 bg-brand-blue/10 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-brand-blue">
          404 // Route Not Found
        </span>
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          Page not found.
        </h1>
        <p className="font-body text-sm leading-relaxed text-zinc-400">
          The route you requested does not exist or has been moved. Return to the main portfolio to explore projects and tools.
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
