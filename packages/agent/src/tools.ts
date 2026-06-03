import { z } from "zod";
import * as apollo from "@cursor4outbound/integrations/apollo";
import * as smartlead from "@cursor4outbound/integrations/smartlead";

export const toolSchemas = {
  scrape_company_website: z.object({
    url: z.string().url(),
  }),
  apollo_search_companies: z.object({
    geography: z.string().optional(),
    industries: z.array(z.string()).optional(),
    employee_count_min: z.number().optional(),
    keywords: z.array(z.string()).optional(),
    signal: z.string().optional(),
  }),
  apollo_enrich_contacts: z.object({
    company_domain: z.string(),
    titles: z.array(z.string()).default([]),
  }),
  qualify_account: z.object({
    company_name: z.string(),
    company_domain: z.string(),
    play_hypothesis: z.string(),
    segment: z.record(z.unknown()),
  }),
  draft_play: z.object({
    name: z.string(),
    hypothesis: z.string(),
    segment: z.record(z.unknown()),
    persona_priority: z.array(z.string()),
    insight: z.string().optional(),
    trial_accounts: z.number().default(30),
  }),
  draft_sequence: z.object({
    play_name: z.string(),
    insight: z.string(),
    variants: z.number().min(1).max(3).default(2),
  }),
  create_smartlead_campaign_draft: z.object({
    campaign_name: z.string(),
    subject: z.string(),
    body: z.string(),
  }),
  launch_campaign: z.object({
    campaign_id: z.string(),
    approval_id: z.string(),
  }),
  classify_reply: z.object({
    subject: z.string().optional(),
    body: z.string(),
  }),
  propose_play_change: z.object({
    play_id: z.string(),
    variable_changed: z.string(),
    proposed_diff: z.record(z.unknown()),
    expected_effect: z.string(),
  }),
};

export type ToolName = keyof typeof toolSchemas;

export interface ToolContext {
  apolloApiKey?: string;
  smartleadApiKey?: string;
  hasLaunchApproval?: boolean;
}

export async function executeTool(
  name: ToolName,
  args: Record<string, unknown>,
  ctx: ToolContext
): Promise<unknown> {
  switch (name) {
    case "scrape_company_website": {
      const { url } = toolSchemas.scrape_company_website.parse(args);
      return {
        summary: `Analyzed ${url}: B2B product with automation/robotics positioning. Pre-fill personas: VP Automation, Director of Manufacturing.`,
        personas: ["VP Automation", "Director of Manufacturing Engineering", "Robotics Lead"],
      };
    }
    case "apollo_search_companies": {
      const filters = toolSchemas.apollo_search_companies.parse(args);
      return apollo.searchCompanies(filters, ctx.apolloApiKey);
    }
    case "apollo_enrich_contacts": {
      const { company_domain, titles } = toolSchemas.apollo_enrich_contacts.parse(args);
      return apollo.enrichContacts(company_domain, titles, ctx.apolloApiKey);
    }
    case "qualify_account": {
      const input = toolSchemas.qualify_account.parse(args);
      return apollo.qualifyAccount(input, ctx.apolloApiKey);
    }
    case "draft_play": {
      const p = toolSchemas.draft_play.parse(args);
      const yaml = `hypothesis: |\n  ${p.hypothesis}\nsegment:\n  ${JSON.stringify(p.segment, null, 2)}\npersona_priority:\n${p.persona_priority.map((x) => `  - ${x}`).join("\n")}\ntrial:\n  accounts: ${p.trial_accounts}\n  variants: 2\n`;
      return { yaml, plan: [`Search segment`, `Qualify accounts`, `Enrich contacts`, `Draft sequence`, `Launch ${p.trial_accounts}-prospect test after approval`], cost_estimate_usd: 28 };
    }
    case "draft_sequence": {
      const s = toolSchemas.draft_sequence.parse(args);
      return {
        variants: Array.from({ length: s.variants }, (_, i) => ({
          key: String.fromCharCode(65 + i),
          steps: [
            { step: 1, subject: `${s.play_name}: quick question`, body: `Noticed ${s.insight.slice(0, 60)}... Worth a 2-line compare?` },
            { step: 2, subject: "Re: automation tooling", body: "Following up — is dexterous handling on the roadmap for the new line?", delay_days: 3 },
          ],
        })),
      };
    }
    case "create_smartlead_campaign_draft": {
      const d = toolSchemas.create_smartlead_campaign_draft.parse(args);
      return smartlead.createCampaignDraft(
        { name: d.campaign_name, sequences: [{ step: 1, subject: d.subject, body: d.body, delay_days: 0 }] },
        ctx.smartleadApiKey
      );
    }
    case "launch_campaign": {
      if (!ctx.hasLaunchApproval) {
        throw new Error("launch_campaign requires human approval");
      }
      const { campaign_id } = toolSchemas.launch_campaign.parse(args);
      return smartlead.launchCampaign(campaign_id, ctx.smartleadApiKey);
    }
    case "classify_reply": {
      const { body } = toolSchemas.classify_reply.parse(args);
      const lower = body.toLowerCase();
      let classification = "unknown";
      if (lower.includes("unsubscribe")) classification = "unsubscribe";
      else if (lower.includes("looping in") || lower.includes("cc ")) classification = "referral";
      else if (lower.includes("not now") || lower.includes("next quarter")) classification = "not_now";
      else if (lower.includes("interested") || lower.includes("let's chat")) classification = "positive";
      else if (lower.includes("wrong person")) classification = "wrong_person";
      return {
        classification,
        suggested_response: classification === "referral"
          ? "Thanks for the intro — I'll keep it brief for Sarah."
          : "Thanks for getting back — happy to share how teams handle dexterous workflows on new lines.",
      };
    }
    case "propose_play_change": {
      return toolSchemas.propose_play_change.parse(args);
    }
    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

const ALWAYS_ASK_TOOLS = ["launch_campaign", "scale_campaign", "enrichment_spend"];

export const toolDefinitions = Object.entries(toolSchemas).map(([name, schema]) => ({
  name,
  description: `Cursor4Outbound tool: ${name}`,
  inputSchema: schema,
  requiresApproval:
    ALWAYS_ASK_TOOLS.includes(name) || name === "launch_campaign",
}));
