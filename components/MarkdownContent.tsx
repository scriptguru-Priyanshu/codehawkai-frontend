"use client";

import ReactMarkdown from "react-markdown";

type MarkdownContentProps = {
  content?: string | null;
};

function stripCodeFence(value: string): string {
  return value
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```markdown\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```$/i, "")
    .trim();
}

function unescapeJsonLikeString(value: string): string {
  return value
    .replace(/\\"/g, '"')
    .replace(/\\n/g, "\n")
    .replace(/\\t/g, " ")
    .replace(/\\\\/g, "\\");
}

function pickMarkdown(parsed: unknown): string | null {
  if (!parsed || typeof parsed !== "object") return null;

  const obj = parsed as Record<string, unknown>;

  const keys = [
    "summary_markdown",
    "summary",
    "code_review_markdown",
    "code_review",
    "onboarding_checklist_markdown",
    "onboarding_checklist",
    "markdown",
    "content",
    "text",
  ];

  for (const key of keys) {
    if (typeof obj[key] === "string") {
      return obj[key];
    }
  }

  return null;
}

function tryParseJsonAndPickMarkdown(value: string): string | null {
  try {
    const parsed = JSON.parse(value);

    if (typeof parsed === "string") {
      return normalizeAiContent(parsed);
    }

    const markdown = pickMarkdown(parsed);

    if (markdown) {
      return normalizeAiContent(markdown);
    }
  } catch {
    return null;
  }

  return null;
}

function normalizeAiContent(content?: string | null): string {
  if (!content) return "";

  let text = stripCodeFence(content);

  const pureJsonResult = tryParseJsonAndPickMarkdown(text);
  if (pureJsonResult) return pureJsonResult;

  const jsonStart = text.indexOf("{");
  const jsonEnd = text.lastIndexOf("}");

  if (jsonStart !== -1 && jsonEnd !== -1 && jsonEnd > jsonStart) {
    const possibleJson = text.slice(jsonStart, jsonEnd + 1);

    const embeddedJsonResult = tryParseJsonAndPickMarkdown(possibleJson);
    if (embeddedJsonResult) return embeddedJsonResult;

    const unescapedJson = unescapeJsonLikeString(possibleJson);

    const unescapedResult = tryParseJsonAndPickMarkdown(unescapedJson);
    if (unescapedResult) return unescapedResult;

    const match = unescapedJson.match(
      /"summary_markdown"\s*:\s*"([\s\S]*?)"\s*(,\s*"|})/
    );

    if (match?.[1]) {
      return unescapeJsonLikeString(match[1]);
    }
  }

  text = unescapeJsonLikeString(text);

  const finalJsonResult = tryParseJsonAndPickMarkdown(text);
  if (finalJsonResult) return finalJsonResult;

  return text;
}

export function MarkdownContent({ content }: MarkdownContentProps) {
  const normalizedContent = normalizeAiContent(content);

  if (!normalizedContent) {
    return <p className="text-sm text-slate-500">No content generated yet.</p>;
  }

  return (
    <div className="max-w-full overflow-hidden text-sm leading-7 text-slate-700">
      <ReactMarkdown
        components={{
          h1: ({ children }) => (
            <h1 className="mb-5 mt-2 text-3xl font-black tracking-tight text-slate-950">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="mb-4 mt-7 text-2xl font-black tracking-tight text-slate-950">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mb-3 mt-6 text-lg font-black text-slate-800">
              {children}
            </h3>
          ),
          p: ({ children }) => (
            <p className="mb-4 leading-8 text-slate-600">{children}</p>
          ),
          ul: ({ children }) => (
            <ul className="mb-5 space-y-2 pl-1 text-slate-600">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="mb-5 list-decimal space-y-2 pl-6 text-slate-600">
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li className="min-w-0 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-600">
              <div className="flex min-w-0 gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-950" />
                <span className="min-w-0 flex-1 break-words">{children}</span>
              </div>
            </li>
          ),
          strong: ({ children }) => (
            <strong className="font-black text-slate-950">{children}</strong>
          ),
          code: ({ children }) => (
            <code className="max-w-full break-words rounded-md  px-1.5 py-0.5 text-slate-400">
              {children}
            </code>
          ),
          pre: ({ children }) => (
            <pre className="mb-5 max-w-full overflow-x-auto rounded-2xl border border-slate-200 bg-slate-950 p-4 text-sm text-slate-100">
              <div className="min-w-0">{children}</div>
            </pre>
          ),
        }}
      >
        {normalizedContent}
      </ReactMarkdown>
    </div>
  );
}