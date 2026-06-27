import { AppBackground } from "@/components/AppBackground";
import { AppHeader } from "@/components/AppHeader";
import { RecentProjects } from "@/components/RecentProjects";
import { StatCard } from "@/components/StatCard";
import { TypewriterText } from "@/components/TypewriterText";
import { UploadCodebaseCard } from "@/components/UploadCodebaseCard";
import { getDashboard } from "@/lib/project-api";

export default async function HomePage() {
  let dashboard = null;

  try {
    dashboard = await getDashboard();
  } catch {
    dashboard = null;
  }

  const stats = dashboard?.data.stats ?? {
    projects_indexed: 0,
    ready_projects: 0,
    files_analyzed: 0,
    ai_questions_answered: 0,
    average_health_score: 0,
  };

  const recentProjects = dashboard?.data.recent_projects ?? [];

  return (
    <main className="min-h-screen text-slate-950">
      <AppBackground showFloatingBlocks={true} />
      <AppHeader />

      <div className="mx-auto max-w-[1500px] px-10 pb-16 pt-12">
        <section className="grid gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="animate-fade-up">
            <div className="inline-flex min-w-[360px] rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur-xl">
              <TypewriterText
                words={[
                  "Understand code structure",
                  "Trace product flows",
                  "Map API behaviour",
                  "Review security risks",
                  "Create onboarding paths",
                ]}
              />
            </div>

            <h2 className="mt-8 max-w-4xl text-5xl font-black leading-[1.05] tracking-tight text-slate-950 md:text-7xl">
              Understand any codebase in minutes.
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Upload a project ZIP and Codehawk builds a developer workspace:
              system summary, architecture notes, API flows, code health,
              review findings, source references, and chat continuation.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#upload"
                className="rounded-2xl bg-slate-950 px-6 py-3 text-sm font-bold text-white shadow-xl shadow-slate-300 transition hover:-translate-y-0.5 hover:bg-slate-800"
              >
                Upload codebase
              </a>

              <a
                href="/projects"
                className="rounded-2xl border border-slate-200 bg-white/80 px-6 py-3 text-sm font-bold text-slate-700 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white"
              >
                View projects
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard label="Projects" value={stats.projects_indexed} />
              <StatCard label="Ready" value={stats.ready_projects} />
              <StatCard label="Files" value={stats.files_analyzed} />
              <StatCard label="Questions" value={stats.ai_questions_answered} />
            </div>
          </div>

          <div id="upload" className="animate-fade-up [animation-delay:120ms]">
            <UploadCodebaseCard />
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] border border-white/80 bg-white/75 p-6 shadow-2xl shadow-slate-200/70 backdrop-blur-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-slate-500">Demo kit</p>
                <h2 className="mt-2 text-2xl font-black text-slate-950">
                  Quick prompts
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Use these inside a project workspace for a smooth demo.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-3">
              {[
                "What is this project about?",
                "Find issues in this codebase and suggest fixes.",
                "How does the payment flow work?",
                "Explain authentication flow.",
                "What should a new developer read first?",
              ].map((prompt, index) => (
                <div
                  key={prompt}
                  className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/85 p-4 text-sm text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-xl"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-xs font-black text-slate-700">
                    {index + 1}
                  </span>
                  <span>{prompt}</span>
                </div>
              ))}
            </div>
          </div>

          <RecentProjects projects={recentProjects} />
        </section>
      </div>
    </main>
  );
}