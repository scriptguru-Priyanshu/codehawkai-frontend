import Link from "next/link";

export function AppHeader() {
  return (
    <header className="sticky top-4 z-40 mx-auto max-w-[1500px] px-6">
      <div className="flex items-center justify-between rounded-[1.6rem] border border-white/80 bg-white/75 px-5 py-4 shadow-sm backdrop-blur-xl">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-sm font-black text-white shadow-lg shadow-slate-300">
            CH
          </div>

          <div>
            <h1 className="text-lg font-black tracking-tight text-slate-950">
              Codehawk
            </h1>
            <p className="text-xs text-slate-500">
              Developer onboarding workspace
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          <Link
            href="/"
            className="rounded-2xl px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
          >
            Dashboard
          </Link>

          <Link
            href="/projects"
            className="rounded-2xl px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
          >
            Projects
          </Link>

          <span className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-500 shadow-sm">
            Laravel + Next.js
          </span>
        </nav>
      </div>
    </header>
  );
}