export type HealthScore = {
  overall?: number;
  security?: number;
  maintainability?: number;
  documentation?: number;
  architecture?: number;
  top_risks?: string[];
  strengths?: string[];
};

export type Project = {
  id: number;
  name: string;
  status: "pending" | "indexing" | "ready" | "failed";
  total_files: number;
  indexed_files: number;
  summary: string | null;
  code_review?: string | null;
  onboarding_checklist?: string | null;
  health_score?: HealthScore | number | null;
  error_message?: string | null;
  created_at: string;
  updated_at: string;
};

export type DashboardResponse = {
  success: boolean;
  data: {
    stats: {
      projects_indexed: number;
      ready_projects: number;
      files_analyzed: number;
      ai_questions_answered: number;
      average_health_score: number;
    };
    recent_projects: Project[];
  };
};

export type ProjectResponse = {
  success: boolean;
  data: Project;
};

export type ProjectsResponse = {
  success: boolean;
  data: Project[];
};

export type AskResponse = {
  success: boolean;
  data: {
    answer: string;
    sources: {
      file: string;
      score: number;
      type: string;
      preview?: string;
    }[];
  };
};

export type InsightsResponse = {
  success: boolean;
  data: {
    summary: string | null;
    code_review: string | null;
    onboarding_checklist: string | null;
    health_score: HealthScore | number | null;
  };
};

export type ChatMessage = {
  id: number;
  role: "user" | "assistant";
  message: string;
  created_at: string;
};

export type MessagesResponse = {
  success: boolean;
  data: ChatMessage[];
};