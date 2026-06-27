"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import type { Project } from "@/lib/types";

type ProjectsListClientProps = {
  projects: Project[];
};

export function ProjectsListClient({ projects }: ProjectsListClientProps) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesQuery = project.name
        .toLowerCase()
        .includes(query.toLowerCase());

      const matchesStatus = status === "all" || project.status === status;

      return matchesQuery && matchesStatus;
    });
  }, [projects, query, status]);

  return (
    <section className="mt-8">
      <div className="rounded-[2rem] border border-white/80 bg-white/75 p-5 shadow-xl shadow-slate-200/70 backdrop-blur-xl">
        <div className="grid gap-4 md:grid-cols-[1fr_220px]">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects..."
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-slate-400 focus:ring-4 focus:ring-slate-100"
          />

          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 outline-none transition focus:border-slate-400 focus:ring-4 focus:ring-slate-100"
          >
            <option value="all">All statuses</option>
            <option value="ready">Ready</option>
            <option value="indexing">Indexing</option>
            <option value="failed">Failed</option>
            <option value="pending">Pending</option>
          </select>
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="mt-6 rounded-[2rem] border border-dashed border-slate-300 bg-white/75 p-12 text-center shadow-sm backdrop-blur-xl">
          <h2 className="text-xl font-black text-slate-950">
            No projects found
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Try changing your search or upload a new codebase.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="animate-fade-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}