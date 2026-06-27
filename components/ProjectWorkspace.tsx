"use client";

import { useState } from "react";
import { askProject, refreshInsights } from "@/lib/project-api";
import type { AskResponse, ChatMessage, HealthScore, Project } from "@/lib/types";
import { MarkdownContent } from "./MarkdownContent";
import { ChecklistPanel } from "./ChecklistPanel";

type ProjectWorkspaceProps = {
  project: Project;
  initialMessages: ChatMessage[];
  insights: {
    summary: string | null;
    code_review: string | null;
    onboarding_checklist: string | null;
    health_score: HealthScore | number | null;
  };
};

type Source = AskResponse["data"]["sources"][number];

const quickPrompts = [
  "What is this project about?",
  "Find issues in this codebase and suggest fixes.",
  "How does the payment flow work?",
  "Explain authentication flow.",
  "What should a new developer read first?",
];

function getOverallHealthScore(
  health: number | HealthScore | null | undefined
): number {
  if (typeof health === "number") return health;

  if (health && typeof health === "object") {
    return health.overall ?? 0;
  }

  return 0;
}

export function ProjectWorkspace({
  project,
  initialMessages,
  insights,
}: ProjectWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<
    "overview" | "chat" | "issues" | "checklist"
  >("overview");

  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [question, setQuestion] = useState("");
  const [sources, setSources] = useState<Source[]>([]);
  const [isAsking, setIsAsking] = useState(false);
  const [error, setError] = useState("");
  const [localInsights, setLocalInsights] =
    useState<ProjectWorkspaceProps["insights"]>(insights);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const rawHealthScore = localInsights.health_score ?? project.health_score;
  const healthScore = getOverallHealthScore(rawHealthScore);

  async function sendQuestion(customQuestion?: string) {
    const finalQuestion = customQuestion ?? question;

    if (!finalQuestion.trim()) return;

    try {
      setError("");
      setIsAsking(true);
      setActiveTab("chat");

      const tempUserMessage: ChatMessage = {
        id: Date.now(),
        role: "user",
        message: finalQuestion,
        created_at: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, tempUserMessage]);
      setQuestion("");

      const response = await askProject(project.id, finalQuestion);

      const assistantMessage: ChatMessage = {
        id: Date.now() + 1,
        role: "assistant",
        message: response.data.answer,
        created_at: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setSources(response.data.sources);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Question failed");
    } finally {
      setIsAsking(false);
    }
  }

  async function handleRefreshInsights() {
    try {
      setError("");
      setIsRefreshing(true);

      const response = await refreshInsights(project.id);

      setLocalInsights({
        summary: response.data.summary,
        code_review: response.data.code_review,
        onboarding_checklist: response.data.onboarding_checklist,
        health_score: response.data.health_score,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Refresh failed");
    } finally {
      setIsRefreshing(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[290px_1fr_340px]">
      {/* Left sidebar */}
      <aside className="space-y-5">
        <div className="rounded-[2rem] border border-white/80 bg-white/80 p-5 shadow-xl shadow-slate-200/70 backdrop-blur-xl">
          <p className="text-xs font-black uppercase tracking-wider text-slate-400">
            Project
          </p>

          <h2 className="mt-3 text-xl font-black text-slate-950">
            {project.name}
          </h2>

          <div className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between rounded-2xl bg-slate-50 px-4 py-3">
              <span className="font-semibold text-slate-500">Status</span>
              <span className="font-black text-emerald-600">{project.status}</span>
            </div>

            <div className="flex justify-between rounded-2xl bg-slate-50 px-4 py-3">
              <span className="font-semibold text-slate-500">Files</span>
              <span className="font-black text-slate-800">
                {project.indexed_files}/{project.total_files}
              </span>
            </div>

            <div className="flex justify-between rounded-2xl bg-slate-50 px-4 py-3">
              <span className="font-semibold text-slate-500">Health</span>
              <span className="font-black text-slate-800">{healthScore}/100</span>
            </div>
          </div>

          <button
            onClick={handleRefreshInsights}
            disabled={isRefreshing}
            className="mt-5 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg disabled:opacity-60"
          >
            {isRefreshing ? "Refreshing..." : "Refresh insights"}
          </button>
        </div>

        <div className="rounded-[2rem] border border-white/80 bg-white/80 p-5 shadow-xl shadow-slate-200/70 backdrop-blur-xl">
          <p className="text-xs font-black uppercase tracking-wider text-slate-400">
            Demo prompts
          </p>

          <h3 className="mt-2 text-lg font-black text-slate-950">
            Ask quickly
          </h3>

          <div className="mt-4 space-y-2">
            {quickPrompts.map((prompt, index) => (
              <button
                key={prompt}
                onClick={() => sendQuestion(prompt)}
                disabled={isAsking}
                className="group w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left text-sm font-medium text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 hover:shadow-lg disabled:opacity-60"
              >
                <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-lg bg-slate-100 text-xs font-black text-slate-600">
                  {index + 1}
                </span>
                {prompt}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Main content */}
      <section className="overflow-hidden rounded-[2rem] border border-white/80 bg-white/80 shadow-2xl shadow-slate-200/70 backdrop-blur-xl">
        <div className="border-b border-slate-200/80 bg-white/60 p-4">
          <div className="flex flex-wrap gap-2">
            {[
              ["overview", "Overview"],
              ["chat", "Chat"],
              ["issues", "Issues"],
              ["checklist", "Checklist"],
            ].map(([key, label]) => (
              <button
                key={key}
                onClick={() => setActiveTab(key as typeof activeTab)}
                className={`rounded-2xl px-4 py-2 text-sm font-bold transition ${
                  activeTab === key
                    ? "bg-slate-950 text-white shadow-lg shadow-slate-300"
                    : "bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-950"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="min-h-[680px] p-6">
          {error && (
            <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">
              {error}
            </div>
          )}

          {activeTab === "overview" && (
            <div className="animate-fade-up">
              <div className="mb-6 rounded-[1.7rem] border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-6 shadow-sm">
                <p className="text-sm font-black text-slate-500">
                  Codebase overview
                </p>
                <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950">
                  Codebase Summary
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  Auto-generated architecture and onboarding summary from indexed files.
                </p>
              </div>

              <div className="rounded-[1.7rem] border border-slate-200 bg-white p-6 shadow-sm">
                <MarkdownContent content={localInsights.summary ?? project.summary} />
              </div>
            </div>
          )}

          {activeTab === "issues" && (
            <div className="animate-fade-up">
              <div className="mb-6 rounded-[1.7rem] border border-amber-200 bg-amber-50 p-6">
                <p className="text-sm font-black text-amber-700">
                  Engineering review
                </p>
                <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950">
                  Issues & Improvements
                </h2>
                <p className="mt-3 text-sm leading-6 text-amber-800/70">
                  Review risks, weak spots, and recommended fixes.
                </p>
              </div>

              <div className="rounded-[1.7rem] border border-slate-200 bg-white p-6 shadow-sm">
                <MarkdownContent content={localInsights.code_review ?? project.code_review} />
              </div>
            </div>
          )}

          {activeTab === "checklist" && (
            <div className="animate-fade-up">
              <ChecklistPanel
                content={
                  localInsights.onboarding_checklist ??
                  project.onboarding_checklist
                }
              />
            </div>
          )}

          {activeTab === "chat" && (
            <div className="flex min-h-[640px] flex-col animate-fade-up">
              <div className="flex-1 space-y-4 overflow-y-auto pr-1">
                {messages.length === 0 ? (
                  <div className="rounded-[1.7rem] border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
                    <h3 className="text-xl font-black text-slate-950">
                      Ask anything about this codebase
                    </h3>
                    <p className="mt-2 text-sm text-slate-500">
                      Ask about architecture, APIs, files, risks, or implementation flow.
                    </p>
                  </div>
                ) : (
                  messages.map((message) => (
                    <div
                      key={message.id}
                      className={`rounded-[1.5rem] border p-4 shadow-sm ${
                        message.role === "user"
                          ? "ml-auto max-w-[80%] border-slate-900 bg-slate-950 text-white"
                          : "mr-auto max-w-[95%] border-slate-200 bg-white text-slate-700"
                      }`}
                    >
                      <p
                        className={`mb-2 text-xs font-black uppercase tracking-wider ${
                          message.role === "user"
                            ? "text-slate-400"
                            : "text-slate-400"
                        }`}
                      >
                        {message.role}
                      </p>

                      {message.role === "assistant" ? (
                        <MarkdownContent content={message.message} />
                      ) : (
                        <p className="text-sm leading-6">{message.message}</p>
                      )}
                    </div>
                  ))
                )}

                {isAsking && (
                  <div className="mr-auto max-w-[95%] rounded-[1.5rem] border border-slate-200 bg-white p-4 shadow-sm">
                    <div className="flex items-center gap-3 text-sm font-bold text-slate-600">
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-slate-200 border-t-slate-950" />
                      Reading relevant files and preparing answer...
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-5 flex gap-3 rounded-[1.7rem] border border-slate-200 bg-white p-3 shadow-sm">
                <input
                  value={question}
                  onChange={(event) => setQuestion(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") sendQuestion();
                  }}
                  placeholder="Ask: How does the payment flow work?"
                  className="flex-1 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-950 outline-none focus:bg-white"
                />

                <button
                  onClick={() => sendQuestion()}
                  disabled={isAsking}
                  className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-black text-white shadow-lg shadow-slate-300 transition hover:-translate-y-0.5 hover:bg-slate-800 disabled:opacity-60"
                >
                  Send
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Right sidebar */}
      <aside className="space-y-5">
        <div className="rounded-[2rem] border border-white/80 bg-white/80 p-5 shadow-xl shadow-slate-200/70 backdrop-blur-xl">
          <p className="text-xs font-black uppercase tracking-wider text-slate-400">
            Code health
          </p>

          <div className="mt-5 flex items-center justify-center">
            <div className="flex h-36 w-36 items-center justify-center rounded-full border border-slate-200 bg-gradient-to-br from-slate-50 to-white shadow-inner">
              <div className="text-center">
                <p className="text-4xl font-black text-slate-950">{healthScore}</p>
                <p className="text-xs font-semibold text-slate-400">out of 100</p>
              </div>
            </div>
          </div>

          {rawHealthScore && typeof rawHealthScore === "object" && (
            <div className="mt-5 space-y-2 text-sm">
              {[
                ["Security", rawHealthScore.security],
                ["Maintainability", rawHealthScore.maintainability],
                ["Documentation", rawHealthScore.documentation],
                ["Architecture", rawHealthScore.architecture],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex justify-between rounded-2xl bg-slate-50 px-4 py-3"
                >
                  <span className="font-semibold text-slate-500">{label}</span>
                  <span className="font-black text-slate-800">{value ?? 0}/100</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-[2rem] border border-white/80 bg-white/80 p-5 shadow-xl shadow-slate-200/70 backdrop-blur-xl">
          <p className="text-xs font-black uppercase tracking-wider text-slate-400">
            Sources used
          </p>

          <h3 className="mt-2 text-lg font-black text-slate-950">
            Last answer context
          </h3>

          <div className="mt-4 space-y-3">
            {sources.length === 0 ? (
              <p className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">
                Ask a question to see source files.
              </p>
            ) : (
              sources.map((source, index) => (
                <div
                  key={`${source.file}-${index}`}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <p className="break-all text-sm font-bold text-slate-950">
                    {source.file}
                  </p>

                  <div className="mt-2 flex gap-2 text-xs font-semibold text-slate-400">
                    <span>{source.type}</span>
                    <span>score {source.score}</span>
                  </div>

                  {source.preview && (
                    <p className="mt-2 line-clamp-3 text-xs leading-5 text-slate-500">
                      {source.preview}
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}