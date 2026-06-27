import Link from "next/link";
import { AppBackground } from "@/components/AppBackground";
import { AppHeader } from "@/components/AppHeader";
import { ProjectsListClient } from "@/components/ProjectsListClient";
import { getProjects } from "@/lib/project-api";
import type { Project } from "@/lib/types";

export default async function ProjectsPage() {
  let projects: Project[] = [];

  try {
    const response = await getProjects();
    projects = response.data;
  } catch {
    projects = [];
  }

  return (
    <main className="min-h-screen text-slate-950">
      <AppBackground showFloatingBlocks={false} />
      <AppHeader />

      <div className="mx-auto max-w-[1500px] px-10 pb-16 pt-12">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold text-slate-500">
              Codebase library
            </p>
            <h1 className="mt-2 text-5xl font-black tracking-tight text-slate-950">
              Projects
            </h1>
            <p className="mt-3 max-w-2xl text-slate-600">
              Browse uploaded codebases, continue chats, and review generated
              onboarding workspaces.
            </p>
          </div>

          <Link
            href="/#upload"
            className="rounded-2xl bg-slate-950 px-6 py-3 text-sm font-bold text-white shadow-xl shadow-slate-300 transition hover:-translate-y-0.5 hover:bg-slate-800"
          >
            Upload new
          </Link>
        </div>

        <ProjectsListClient projects={projects} />
      </div>
    </main>
  );
}