"use client";

type ChecklistPanelProps = {
  content?: string | null;
};

function extractChecklistItems(content?: string | null): string[] {
  if (!content) return [];

  let text = content.trim();

  try {
    const parsed = JSON.parse(text);

    if (Array.isArray(parsed)) {
      return parsed.map(String);
    }

    if (Array.isArray(parsed.items)) {
      return parsed.items.map(String);
    }

    if (Array.isArray(parsed.checklist)) {
      return parsed.checklist.map(String);
    }

    if (parsed.onboarding_checklist_markdown) {
      text = parsed.onboarding_checklist_markdown;
    } else if (parsed.markdown) {
      text = parsed.markdown;
    }
  } catch {
    // normal markdown
  }

  return text
    .split("\n")
    .map((line) => {
      return line
        .replace(/^#+\s*/, "")
        .replace(/^[-*+]\s*\[[ xX]\]\s*/, "")
        .replace(/^[-*+]\s+/, "")
        .replace(/^\d+\.\s+/, "")
        .replace(/^\[[ xX]\]\s*/, "")
        .replace(/`/g, "")
        .trim();
    })
    .filter((line) => {
      if (!line) return false;

      const lower = line.toLowerCase();

      if (
        [
          "new developer checklist",
          "developer onboarding",
          "onboarding checklist",
          "checklist",
          "important files",
          "important files to review",
        ].includes(lower)
      ) {
        return false;
      }

      return true;
    });
}

export function ChecklistPanel({ content }: ChecklistPanelProps) {
  const items = extractChecklistItems(content);

  if (items.length === 0) {
    return (
      <div className="rounded-[1.7rem] border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm">
        <h2 className="text-xl font-black text-slate-950">
          No checklist generated yet
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Refresh insights to generate an onboarding checklist.
        </p>
      </div>
    );
  }

  return (
    <div className="min-w-0">
      <div className="mb-6 rounded-[1.7rem] border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 shadow-sm">
        <p className="text-sm font-black text-slate-500">
          Developer onboarding
        </p>

        <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950">
          New Developer Checklist
        </h2>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
          A practical first-week path for understanding this codebase quickly.
        </p>
      </div>

      <div className="grid gap-4">
        {items.map((item, index) => (
          <div
            key={`${item}-${index}`}
            className="group rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-xl"
          >
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-sm font-black text-white shadow-lg shadow-slate-200">
                {index + 1}
              </div>

              <div className="min-w-0">
                <h3 className="break-words text-base font-bold leading-7 text-slate-800">
                  {item.replace(/\*\*/g, "")}
                </h3>

                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Review this step before moving deeper into the codebase.
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}