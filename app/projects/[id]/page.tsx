import Link from "next/link";
import { notFound } from "next/navigation";
import { AppBackground } from "@/components/AppBackground";
import { AppHeader } from "@/components/AppHeader";
import { ProjectWorkspace } from "@/components/ProjectWorkspace";
import {
  getProject,
  getProjectInsights,
  getProjectMessages,
} from "@/lib/project-api";

type ProjectDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { id } = await params;

  let projectResponse;
  let insightsResponse;
  let messagesResponse;

  try {
    [projectResponse, insightsResponse, messagesResponse] = await Promise.all([
      getProject(id),
      getProjectInsights(id),
      getProjectMessages(id),
    ]);
  } catch {
    notFound();
  }

  const project = projectResponse.data;

  return (
    <main className="min-h-screen text-slate-950">
      <AppBackground />
      <AppHeader />

      <div className="mx-auto max-w-[1500px] px-10 pb-16 pt-12">
        <section className="mb-8 rounded-[2rem] border border-white/80 bg-white/75 p-6 shadow-2xl shadow-slate-200/70 backdrop-blur-xl">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <Link
                href="/projects"
                className="inline-flex rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-950"
              >
                ← Back to projects
              </Link>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-black ${
                    project.status === "ready"
                      ? "bg-emerald-100 text-emerald-700"
                      : project.status === "failed"
                      ? "bg-red-100 text-red-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {project.status}
                </span>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-500">
                  {project.indexed_files}/{project.total_files} files indexed
                </span>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-500">
                  Project #{project.id}
                </span>
              </div>

              <h1 className="mt-4 max-w-4xl text-4xl font-black tracking-tight text-slate-950 md:text-5xl">
                {project.name}
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
                Developer onboarding workspace with summary, review findings,
                checklist, health score, source references, and chat history.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/#upload"
                className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-bold text-white shadow-xl shadow-slate-300 transition hover:-translate-y-0.5 hover:bg-slate-800"
              >
                Upload another
              </Link>

              <Link
                href="/projects"
                className="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-950"
              >
                View library
              </Link>
            </div>
          </div>
        </section>

        <ProjectWorkspace
          project={project}
          insights={insightsResponse.data}
          initialMessages={messagesResponse.data}
        />
      </div>
    </main>
  );
}