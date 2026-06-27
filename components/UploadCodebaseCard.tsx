"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { uploadProject } from "@/lib/project-api";

const analyzingSteps = [
  "Uploading ZIP file...",
  "Extracting project files...",
  "Reading routes and controllers...",
  "Indexing source code...",
  "Creating search vectors...",
  "Reviewing architecture...",
  "Checking security issues...",
  "Preparing summary...",
];

export function UploadCodebaseCard() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [isFinalizing, setIsFinalizing] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isUploading) return;

    const interval = setInterval(() => {
      setActiveStep((previous) => {
        const nextStep = previous + 1;

        if (nextStep >= analyzingSteps.length) {
          setIsFinalizing(true);
          return previous;
        }

        return nextStep;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [isUploading]);

  async function handleUpload() {
    if (!name.trim()) {
      setError("Project name is required.");
      return;
    }

    if (!file) {
      setError("Please select a ZIP file.");
      return;
    }

    try {
      setError("");
      setIsUploading(true);
      setActiveStep(0);
      setIsFinalizing(false);

      const response = await uploadProject(name, file);

      setIsFinalizing(false);

      setTimeout(() => {
        router.push(`/projects/${response.data.id}`);
      }, 600);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
      setIsUploading(false);
      setIsFinalizing(false);
      setActiveStep(0);
    }
  }

  const currentStatus = isFinalizing
    ? "Finalizing workspace..."
    : analyzingSteps[activeStep];

  return (
    <div className="relative overflow-hidden rounded-[2.2rem] border border-white/80 bg-white/80 p-6 shadow-2xl shadow-slate-300/70 backdrop-blur-xl">
      <div className="pointer-events-none absolute right-[-90px] top-[-90px] h-52 w-52 rounded-full bg-blue-200/70 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-90px] left-[-90px] h-52 w-52 rounded-full bg-emerald-200/70 blur-3xl" />

      <div className="relative">
        <div className="inline-flex rounded-full bg-slate-950 px-3 py-1 text-xs font-bold text-white">
          New workspace
        </div>

        <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950">
          Start onboarding
        </h2>

        <p className="mt-3 text-sm leading-6 text-slate-500">
          Upload a ZIP project. We’ll index it, create a summary, detect issues,
          calculate health, and prepare chat.
        </p>
      </div>

      <div className="relative mt-6">
        {isUploading ? (
          <div className="flex min-h-[300px] flex-col items-center justify-center rounded-[1.7rem] border border-slate-200 bg-white/85 p-8 text-center shadow-sm">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-950 shadow-xl shadow-slate-300">
              <div className="h-7 w-7 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            </div>

            <p className="mt-6 text-xs font-black uppercase tracking-wider text-slate-400">
              Analyzing codebase
            </p>

            <h3 className="mt-2 text-2xl font-black tracking-tight text-slate-950">
              {currentStatus}
            </h3>

            <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">
              Please wait while Codehawk prepares your developer workspace.
            </p>

            <div className="mt-6 flex items-center justify-center gap-1">
              <span className="h-2 w-2 animate-bounce rounded-full bg-slate-950 [animation-delay:0ms]" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-slate-950 [animation-delay:120ms]" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-slate-950 [animation-delay:240ms]" />
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-bold text-slate-700">
                Project name
              </label>

              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-950 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-4 focus:ring-slate-100"
                placeholder="E.g. My Laravel API"
              />
            </div>

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-[1.7rem] border border-dashed border-slate-300 bg-slate-50/80 p-8 text-center transition hover:border-slate-400 hover:bg-white">
              <div className="rounded-2xl bg-white px-5 py-3 text-sm font-bold text-slate-700 shadow-sm">
                {file ? file.name : "Choose ZIP file"}
              </div>

              <p className="mt-3 text-xs text-slate-500">
                Laravel, Next.js, React, Node, PHP, JS, TS
              </p>

              <input
                type="file"
                accept=".zip"
                className="hidden"
                onChange={(event) => setFile(event.target.files?.[0] ?? null)}
              />
            </label>

            {error && (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">
                {error}
              </div>
            )}

            <button
              onClick={handleUpload}
              className="w-full rounded-2xl bg-slate-950 px-5 py-3 font-bold text-white shadow-xl shadow-slate-300 transition hover:-translate-y-0.5 hover:bg-slate-800"
            >
              Upload & Analyze
            </button>
          </div>
        )}
      </div>
    </div>
  );
}