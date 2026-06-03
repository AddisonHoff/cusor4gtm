export type WorkspaceRole = "owner" | "admin" | "member";
export type IntegrationType = "apollo" | "smartlead" | "hubspot" | "gmail";
export type PlayStatus = "draft" | "ready" | "testing" | "paused" | "scaled" | "killed";
export type AutomationLevel = "copilot" | "approvals" | "guardrails" | "autopilot";
export type ApprovalType =
  | "launch_campaign"
  | "scale_campaign"
  | "enrichment_spend"
  | "rewrite_message"
  | "pause_play"
  | "new_play";
export type ApprovalStatus = "pending" | "approved" | "rejected" | "expired";
export type ReplyClassification =
  | "positive"
  | "referral"
  | "not_now"
  | "wrong_person"
  | "objection"
  | "unsubscribe"
  | "automated"
  | "negative"
  | "unknown";
export type ExperimentStatus = "draft" | "running" | "completed" | "rejected";
export type WinConditionType =
  | "meeting_booked"
  | "signup"
  | "purchase"
  | "opportunity"
  | "revenue"
  | "crm_stage";

export interface ProspectEvidence {
  label: string;
  detail: string;
  source_url?: string;
  source_type?: string;
}

export interface PlayYaml {
  hypothesis: string;
  segment: Record<string, unknown>;
  persona_priority: string[];
  research_questions?: string[];
  insight?: string;
  qualification_rules?: string[];
  message?: string;
  trial?: {
    accounts?: number;
    contacts_per_account?: number;
    variants?: number;
    maximum_sends?: number;
  };
}

export interface ScoreWeights {
  positive_replies: number;
  meetings: number;
  referrals: number;
  bounces: number;
  unsubscribes: number;
  enrichment_cost: number;
}

export interface Workspace {
  id: string;
  organization_id: string;
  name: string;
  company_url: string | null;
  product_summary: string | null;
  automation_level: AutomationLevel;
  win_condition_type: WinConditionType;
  attribution_days: number;
  max_daily_sends: number;
  max_enrichment_usd_per_trial: number;
}

export interface Play {
  id: string;
  workspace_id: string;
  slug: string;
  name: string;
  status: PlayStatus;
  hypothesis: string | null;
  segment: Record<string, unknown>;
  yaml_content: string | null;
  confidence: string | null;
  cost_estimate_usd: number | null;
  recommendation: string | null;
}

export interface Prospect {
  id: string;
  play_id: string;
  company_name: string;
  company_domain: string | null;
  contact_name: string | null;
  contact_email: string | null;
  trigger_signal: string | null;
  inclusion_reason: string | null;
  evidence: ProspectEvidence[];
  qualified: boolean;
  confidence: string | null;
}

export interface Approval {
  id: string;
  workspace_id: string;
  type: ApprovalType;
  status: ApprovalStatus;
  title: string;
  description: string | null;
  payload: Record<string, unknown>;
  play_id: string | null;
  campaign_id: string | null;
}

export interface Experiment {
  id: string;
  play_id: string;
  name: string;
  status: ExperimentStatus;
  trial_size: number;
  variable_changed: string | null;
  baseline_score: number | null;
  variant_score: number | null;
  recommendation: string | null;
  proposed_diff: Record<string, unknown> | null;
}
