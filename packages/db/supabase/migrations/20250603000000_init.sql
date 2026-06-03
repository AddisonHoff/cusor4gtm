-- Cursor4Outbound multi-tenant schema

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enums
CREATE TYPE workspace_role AS ENUM ('owner', 'admin', 'member');
CREATE TYPE integration_type AS ENUM ('apollo', 'smartlead', 'hubspot', 'gmail');
CREATE TYPE integration_status AS ENUM ('disconnected', 'connected', 'error', 'syncing');
CREATE TYPE play_status AS ENUM ('draft', 'ready', 'testing', 'paused', 'scaled', 'killed');
CREATE TYPE automation_level AS ENUM ('copilot', 'approvals', 'guardrails', 'autopilot');
CREATE TYPE approval_type AS ENUM (
  'launch_campaign', 'scale_campaign', 'enrichment_spend',
  'rewrite_message', 'pause_play', 'new_play'
);
CREATE TYPE approval_status AS ENUM ('pending', 'approved', 'rejected', 'expired');
CREATE TYPE reply_classification AS ENUM (
  'positive', 'referral', 'not_now', 'wrong_person', 'objection',
  'unsubscribe', 'automated', 'negative', 'unknown'
);
CREATE TYPE experiment_status AS ENUM ('draft', 'running', 'completed', 'rejected');
CREATE TYPE win_condition_type AS ENUM (
  'meeting_booked', 'signup', 'purchase', 'opportunity', 'revenue', 'crm_stage'
);
CREATE TYPE context_artifact_type AS ENUM (
  'product', 'personas', 'claims', 'learnings', 'positioning', 'competitors', 'customers'
);

-- Organizations
CREATE TABLE organizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  stripe_customer_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Workspaces (tenant)
CREATE TABLE workspaces (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  company_url TEXT,
  product_summary TEXT,
  target_geography TEXT DEFAULT 'US',
  max_daily_sends INT NOT NULL DEFAULT 100,
  max_enrichment_usd_per_trial NUMERIC(10,2) NOT NULL DEFAULT 50,
  automation_level automation_level NOT NULL DEFAULT 'approvals',
  win_condition_type win_condition_type NOT NULL DEFAULT 'meeting_booked',
  attribution_days INT NOT NULL DEFAULT 30,
  hubspot_stage_mapping JSONB,
  suppression_domains TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE workspace_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role workspace_role NOT NULL DEFAULT 'member',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (workspace_id, user_id)
);

-- Integrations (encrypted credentials)
CREATE TABLE integrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  type integration_type NOT NULL,
  status integration_status NOT NULL DEFAULT 'disconnected',
  encrypted_credentials TEXT,
  last_synced_at TIMESTAMPTZ,
  sync_error TEXT,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (workspace_id, type)
);

-- Company context artifacts
CREATE TABLE company_context (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  artifact_type context_artifact_type NOT NULL,
  version INT NOT NULL DEFAULT 1,
  title TEXT NOT NULL,
  content_json JSONB NOT NULL DEFAULT '{}',
  content_markdown TEXT,
  storage_path TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (workspace_id, artifact_type, version)
);

-- Plays
CREATE TABLE plays (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  slug TEXT NOT NULL,
  name TEXT NOT NULL,
  status play_status NOT NULL DEFAULT 'draft',
  automation_level automation_level,
  hypothesis TEXT,
  segment JSONB NOT NULL DEFAULT '{}',
  persona_priority JSONB DEFAULT '[]',
  qualification_rules JSONB DEFAULT '[]',
  message_template TEXT,
  sequence_steps JSONB DEFAULT '[]',
  trial_config JSONB DEFAULT '{}',
  yaml_content TEXT,
  storage_path TEXT,
  confidence TEXT,
  cost_estimate_usd NUMERIC(10,2),
  account_count_estimate INT,
  recommendation TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (workspace_id, slug)
);

CREATE TABLE play_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  play_id UUID NOT NULL REFERENCES plays(id) ON DELETE CASCADE,
  version INT NOT NULL,
  snapshot JSONB NOT NULL,
  yaml_content TEXT,
  change_summary TEXT,
  variable_changed TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (play_id, version)
);

-- Prospects
CREATE TABLE prospects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  play_id UUID NOT NULL REFERENCES plays(id) ON DELETE CASCADE,
  company_name TEXT NOT NULL,
  company_domain TEXT,
  contact_name TEXT,
  contact_email TEXT,
  contact_title TEXT,
  trigger_signal TEXT,
  inclusion_reason TEXT,
  evidence JSONB NOT NULL DEFAULT '[]',
  personalization_vars JSONB DEFAULT '{}',
  qualified BOOLEAN NOT NULL DEFAULT false,
  confidence TEXT,
  external_apollo_id TEXT,
  excluded BOOLEAN NOT NULL DEFAULT false,
  exclusion_reason TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX prospects_play_idx ON prospects(play_id);
CREATE INDEX prospects_workspace_idx ON prospects(workspace_id);

-- Experiments
CREATE TABLE experiments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  play_id UUID NOT NULL REFERENCES plays(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  status experiment_status NOT NULL DEFAULT 'draft',
  trial_size INT NOT NULL DEFAULT 50,
  max_enrichment_usd NUMERIC(10,2) NOT NULL DEFAULT 35,
  max_sends INT NOT NULL DEFAULT 120,
  duration_days INT NOT NULL DEFAULT 7,
  variable_changed TEXT,
  baseline_score NUMERIC(10,4),
  variant_score NUMERIC(10,4),
  score_weights JSONB DEFAULT '{"positive_replies":3,"meetings":10,"referrals":2,"bounces":-2,"unsubscribes":-5,"enrichment_cost":-0.1}',
  result TEXT,
  recommendation TEXT,
  proposed_diff JSONB,
  started_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Campaigns (Smartlead)
CREATE TABLE campaigns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  play_id UUID NOT NULL REFERENCES plays(id) ON DELETE CASCADE,
  experiment_id UUID REFERENCES experiments(id) ON DELETE SET NULL,
  external_smartlead_id TEXT,
  name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft',
  variant_mapping JSONB DEFAULT '{}',
  launched_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  campaign_id UUID NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
  prospect_id UUID REFERENCES prospects(id) ON DELETE SET NULL,
  variant_key TEXT NOT NULL DEFAULT 'A',
  step_number INT NOT NULL DEFAULT 1,
  subject TEXT,
  body TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Replies
CREATE TABLE replies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  campaign_id UUID REFERENCES campaigns(id) ON DELETE SET NULL,
  prospect_id UUID REFERENCES prospects(id) ON DELETE SET NULL,
  external_event_id TEXT,
  from_email TEXT,
  subject TEXT,
  body TEXT NOT NULL,
  classification reply_classification DEFAULT 'unknown',
  classification_confidence NUMERIC(5,2),
  suggested_response TEXT,
  raw_payload JSONB,
  received_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  classified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Approvals
CREATE TABLE approvals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  type approval_type NOT NULL,
  status approval_status NOT NULL DEFAULT 'pending',
  title TEXT NOT NULL,
  description TEXT,
  payload JSONB NOT NULL DEFAULT '{}',
  play_id UUID REFERENCES plays(id) ON DELETE SET NULL,
  campaign_id UUID REFERENCES campaigns(id) ON DELETE SET NULL,
  experiment_id UUID REFERENCES experiments(id) ON DELETE SET NULL,
  approved_by UUID REFERENCES auth.users(id),
  approved_at TIMESTAMPTZ,
  rejected_at TIMESTAMPTZ,
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Outcomes (win condition tracking)
CREATE TABLE outcomes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  play_id UUID REFERENCES plays(id) ON DELETE SET NULL,
  prospect_id UUID REFERENCES prospects(id) ON DELETE SET NULL,
  campaign_id UUID REFERENCES campaigns(id) ON DELETE SET NULL,
  outcome_type win_condition_type NOT NULL,
  value NUMERIC(12,2),
  metadata JSONB DEFAULT '{}',
  attributed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Agent sessions
CREATE TABLE agent_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  claude_session_id TEXT,
  agent_definition_id TEXT,
  status TEXT NOT NULL DEFAULT 'active',
  last_activity_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (workspace_id, user_id)
);

-- Audit log
CREATE TABLE audit_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id),
  action TEXT NOT NULL,
  entity_type TEXT,
  entity_id UUID,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX audit_log_workspace_idx ON audit_log(workspace_id, created_at DESC);

-- Helper: workspace IDs for current user
CREATE OR REPLACE FUNCTION public.user_workspace_ids()
RETURNS SETOF UUID
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT workspace_id FROM workspace_members WHERE user_id = auth.uid();
$$;

-- RLS
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE workspaces ENABLE ROW LEVEL SECURITY;
ALTER TABLE workspace_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE integrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE company_context ENABLE ROW LEVEL SECURITY;
ALTER TABLE plays ENABLE ROW LEVEL SECURITY;
ALTER TABLE play_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE prospects ENABLE ROW LEVEL SECURITY;
ALTER TABLE experiments ENABLE ROW LEVEL SECURITY;
ALTER TABLE campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE replies ENABLE ROW LEVEL SECURITY;
ALTER TABLE approvals ENABLE ROW LEVEL SECURITY;
ALTER TABLE outcomes ENABLE ROW LEVEL SECURITY;
ALTER TABLE agent_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_log ENABLE ROW LEVEL SECURITY;

-- Organizations: members via workspace
CREATE POLICY org_select ON organizations FOR SELECT USING (
  id IN (SELECT organization_id FROM workspaces WHERE id IN (SELECT public.user_workspace_ids()))
);

-- Workspaces
CREATE POLICY workspace_select ON workspaces FOR SELECT USING (id IN (SELECT public.user_workspace_ids()));
CREATE POLICY workspace_update ON workspaces FOR UPDATE USING (id IN (SELECT public.user_workspace_ids()));

-- Workspace members
CREATE POLICY wm_select ON workspace_members FOR SELECT USING (workspace_id IN (SELECT public.user_workspace_ids()));
CREATE POLICY wm_insert ON workspace_members FOR INSERT WITH CHECK (workspace_id IN (SELECT public.user_workspace_ids()));

-- Tenant tables pattern
CREATE POLICY integrations_all ON integrations FOR ALL USING (workspace_id IN (SELECT public.user_workspace_ids()));
CREATE POLICY company_context_all ON company_context FOR ALL USING (workspace_id IN (SELECT public.user_workspace_ids()));
CREATE POLICY plays_all ON plays FOR ALL USING (workspace_id IN (SELECT public.user_workspace_ids()));
CREATE POLICY play_versions_all ON play_versions FOR ALL USING (
  play_id IN (SELECT id FROM plays WHERE workspace_id IN (SELECT public.user_workspace_ids()))
);
CREATE POLICY prospects_all ON prospects FOR ALL USING (workspace_id IN (SELECT public.user_workspace_ids()));
CREATE POLICY experiments_all ON experiments FOR ALL USING (workspace_id IN (SELECT public.user_workspace_ids()));
CREATE POLICY campaigns_all ON campaigns FOR ALL USING (workspace_id IN (SELECT public.user_workspace_ids()));
CREATE POLICY messages_all ON messages FOR ALL USING (workspace_id IN (SELECT public.user_workspace_ids()));
CREATE POLICY replies_all ON replies FOR ALL USING (workspace_id IN (SELECT public.user_workspace_ids()));
CREATE POLICY approvals_all ON approvals FOR ALL USING (workspace_id IN (SELECT public.user_workspace_ids()));
CREATE POLICY outcomes_all ON outcomes FOR ALL USING (workspace_id IN (SELECT public.user_workspace_ids()));
CREATE POLICY agent_sessions_all ON agent_sessions FOR ALL USING (workspace_id IN (SELECT public.user_workspace_ids()));
CREATE POLICY audit_log_select ON audit_log FOR SELECT USING (workspace_id IN (SELECT public.user_workspace_ids()));
CREATE POLICY audit_log_insert ON audit_log FOR INSERT WITH CHECK (workspace_id IN (SELECT public.user_workspace_ids()));

-- Signup: create org + workspace + membership
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  org_id UUID;
  ws_id UUID;
  org_name TEXT;
BEGIN
  org_name := COALESCE(NEW.raw_user_meta_data->>'company_name', split_part(NEW.email, '@', 1) || ' Workspace');
  INSERT INTO organizations (name) VALUES (org_name) RETURNING id INTO org_id;
  INSERT INTO workspaces (organization_id, name, company_url)
  VALUES (org_id, org_name, NEW.raw_user_meta_data->>'company_url')
  RETURNING id INTO ws_id;
  INSERT INTO workspace_members (workspace_id, user_id, role) VALUES (ws_id, NEW.id, 'owner');
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Updated_at trigger
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER workspaces_updated BEFORE UPDATE ON workspaces FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER plays_updated BEFORE UPDATE ON plays FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER integrations_updated BEFORE UPDATE ON integrations FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
