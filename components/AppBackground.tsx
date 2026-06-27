type AppBackgroundProps = {
    showFloatingBlocks?: boolean;
};

export function AppBackground({ showFloatingBlocks = false }: AppBackgroundProps) {
    return (
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#f7f8fb]">
            {/* Soft base gradient */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(99,102,241,0.18),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(20,184,166,0.16),transparent_32%),radial-gradient(circle_at_50%_95%,rgba(244,114,182,0.14),transparent_35%)]" />

            {/* Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.06)_1px,transparent_1px)] bg-[size:72px_72px]" />

            {/* Fine dot texture */}
            <div className="absolute inset-0 opacity-[0.22] [background-image:radial-gradient(rgba(15,23,42,0.35)_1px,transparent_1px)] [background-size:18px_18px]" />

            {/* Left abstract panel */}
            <div className="absolute left-[-120px] top-[120px] h-[460px] w-[460px] animate-float-slow rounded-[5rem] border border-white/70 bg-white/30 shadow-2xl shadow-slate-300/40 backdrop-blur-2xl rotate-12" />

            {/* Right orbital graphic */}
            <div className="absolute right-[-140px] top-[120px] h-[560px] w-[560px] animate-float-medium">
                <div className="absolute inset-0 rounded-full border border-slate-300/60" />
                <div className="absolute inset-12 rounded-full border border-slate-300/50" />
                <div className="absolute inset-24 rounded-full border border-slate-300/40" />

                <div className="absolute left-16 top-32 h-5 w-5 rounded-full bg-slate-950 shadow-lg" />
                <div className="absolute right-28 top-20 h-4 w-4 rounded-full bg-indigo-500 shadow-lg shadow-indigo-200" />
                <div className="absolute bottom-24 left-40 h-4 w-4 rounded-full bg-emerald-500 shadow-lg shadow-emerald-200" />

                <div className="absolute left-[210px] top-[210px] h-36 w-36 rounded-[2rem] border border-white/80 bg-white/50 shadow-xl shadow-slate-300/50 backdrop-blur-xl rotate-12" />
            </div>

            {/* Connector lines SVG */}
            <svg
                className="absolute left-0 top-0 h-full w-full opacity-50"
                viewBox="0 0 1440 900"
                fill="none"
                preserveAspectRatio="none"
            >
                <path
                    d="M110 590 C 260 460, 390 550, 520 390 S 820 210, 1010 320 S 1210 540, 1370 380"
                    stroke="url(#lineGradient)"
                    strokeWidth="2"
                    strokeDasharray="8 10"
                />
                <path
                    d="M40 220 C 210 150, 360 260, 510 180 S 800 80, 950 170 S 1160 300, 1390 180"
                    stroke="url(#lineGradient2)"
                    strokeWidth="1.5"
                    strokeDasharray="6 12"
                />

                <defs>
                    <linearGradient id="lineGradient" x1="110" y1="590" x2="1370" y2="380">
                        <stop stopColor="#64748b" stopOpacity="0" />
                        <stop offset="0.4" stopColor="#6366f1" stopOpacity="0.45" />
                        <stop offset="1" stopColor="#14b8a6" stopOpacity="0" />
                    </linearGradient>

                    <linearGradient id="lineGradient2" x1="40" y1="220" x2="1390" y2="180">
                        <stop stopColor="#14b8a6" stopOpacity="0" />
                        <stop offset="0.5" stopColor="#0f172a" stopOpacity="0.25" />
                        <stop offset="1" stopColor="#6366f1" stopOpacity="0" />
                    </linearGradient>
                </defs>
            </svg>

            {/* Floating code/architecture blocks */}
            {
                showFloatingBlocks && (
                    <>
                        <div className="absolute left-[8%] top-[68%] hidden animate-float-medium rounded-3xl border border-white/80 bg-white/55 px-5 py-4 shadow-xl shadow-slate-300/50 backdrop-blur-xl md:block">
                            <p className="text-xs font-black uppercase tracking-wider text-slate-400">
                                route
                            </p>
                            <p className="mt-1 font-mono text-sm font-bold text-slate-700">
                                POST /api/projects
                            </p>
                        </div>

                        <div className="absolute right-[12%] top-[72%] hidden animate-float-slow rounded-3xl border border-white/80 bg-white/55 px-5 py-4 shadow-xl shadow-slate-300/50 backdrop-blur-xl lg:block">
                            <p className="text-xs font-black uppercase tracking-wider text-slate-400">
                                flow
                            </p>
                            <p className="mt-1 font-mono text-sm font-bold text-slate-700">
                                upload → index → review
                            </p>
                        </div>

                        <div className="absolute left-[40%] top-[18%] hidden animate-float-slow rounded-3xl border border-white/80 bg-white/50 px-5 py-4 shadow-xl shadow-slate-300/50 backdrop-blur-xl lg:block">
                            <p className="text-xs font-black uppercase tracking-wider text-slate-400">
                                health
                            </p>
                            <p className="mt-1 font-mono text-sm font-bold text-slate-700">
                                security: 82
                            </p>
                        </div>
                    </>
                )
            }

            {/* Soft blur blobs */}
            <div className="absolute bottom-[-240px] left-[20%] h-[520px] w-[520px] rounded-full bg-indigo-200/35 blur-3xl" />
            <div className="absolute bottom-[-200px] right-[12%] h-[520px] w-[520px] rounded-full bg-emerald-200/35 blur-3xl" />

            {/* White veil for readability */}
            <div className="absolute inset-0 bg-white/25" />
        </div>
    );
}