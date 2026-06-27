import Link from "next/link";
import type { Project } from "@/lib/types";

type RecentProjectsProps = {
  projects: Project[];
};

function cleanSummary(summary?: string | null) {
  if (!summary) return "";

  return summary
    .replace(/[#*_`{}\[\]"\\]/g, "")
    .replace(/summary_markdown/g, "")
    .replace(/\\n/g, " ")
    .slice(0, 190);
}

export function RecentProjects({ projects }: RecentProjectsProps) {
  return (
    <div className="rounded-[2rem] border border-white/80 bg-white/75 p-6 shadow-2xl shadow-slate-200/70 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-slate-500">Workspace</p>
          <h2 className="mt-2 text-2xl font-black text-slate-950">
            Recent projects
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Continue from your latest onboarding sessions.
          </p>
        </div>

        <Link
          href="/projects"
          className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-950"
        >
          View all
        </Link>
      </div>

      <div className="mt-6 space-y-3">
        {projects.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-500">
            No projects yet. Upload your first codebase.
          </div>
        ) : (
          projects.slice(0, 3).map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className="group block rounded-3xl border border-slate-200 bg-white/85 p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:bg-white hover:shadow-xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-black text-slate-950 group-hover:text-slate-700">
                    {project.name}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {project.indexed_files}/{project.total_files} files indexed
                  </p>
                </div>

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
              </div>

              {project.summary && (
                <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-500">
                  {cleanSummary(project.summary)}...
                </p>
              )}
            </Link>
          ))
        )}
      </div>
    </div>
  );
}