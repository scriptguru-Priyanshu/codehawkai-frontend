import Link from "next/link";
import type { Project } from "@/lib/types";

type ProjectCardProps = {
  project: Project;
};

function cleanSummary(summary?: string | null) {
  if (!summary) return "No summary generated yet.";

  return summary
    .replace(/[#*_`{}\[\]"\\]/g, "")
    .replace(/summary_markdown/g, "")
    .replace(/\\n/g, " ")
    .slice(0, 220);
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.id}`}
      className="group relative block overflow-hidden rounded-[2rem] border border-white/80 bg-white/75 p-6 shadow-xl shadow-slate-200/70 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-2xl"
    >
      <div className="pointer-events-none absolute right-[-60px] top-[-60px] h-40 w-40 rounded-full bg-blue-100 blur-3xl transition group-hover:bg-blue-200" />

      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-black uppercase tracking-wider text-slate-400">
            Project #{project.id}
          </p>

          <h2 className="mt-2 text-xl font-black text-slate-950">
            {project.name}
          </h2>

          <p className="mt-2 text-sm text-slate-500">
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

      <p className="relative mt-5 line-clamp-4 text-sm leading-6 text-slate-600">
        {cleanSummary(project.summary)}...
      </p>

      <div className="relative mt-6 flex items-center justify-between border-t border-slate-200 pt-4 text-xs font-semibold text-slate-400">
        <span>{new Date(project.created_at).toLocaleDateString()}</span>
        <span className="text-slate-950 transition group-hover:translate-x-1">
          Open →
        </span>
      </div>
    </Link>
  );
}