import type { ProspectEvidence } from "@cursor4outbound/db";

export interface ApolloSearchFilters {
  geography?: string;
  industries?: string[];
  employee_count_min?: number;
  keywords?: string[];
  signal?: string;
}

export interface ApolloCompany {
  id: string;
  name: string;
  domain: string;
  industry?: string;
  employee_count?: number;
}

export interface ApolloContact {
  id: string;
  name: string;
  email: string;
  title: string;
  company_domain: string;
}

export interface QualifyAccountInput {
  company_name: string;
  company_domain: string;
  play_hypothesis: string;
  segment: Record<string, unknown>;
}

export interface QualifyAccountResult {
  qualified: boolean;
  confidence: "low" | "medium" | "medium-high" | "high";
  inclusion_reason: string;
  evidence: ProspectEvidence[];
  trigger_signal?: string;
}

const MOCK_COMPANIES: ApolloCompany[] = [
  { id: "apollo-1", name: "BioPharm Manufacturing Co", domain: "biopharm-mfg.example", industry: "Pharmaceuticals", employee_count: 850 },
  { id: "apollo-2", name: "Sterile Solutions Inc", domain: "sterilesolutions.example", industry: "Biotechnology", employee_count: 420 },
  { id: "apollo-3", name: "Precision Robotics Labs", domain: "precisionrobotics.example", industry: "Manufacturing", employee_count: 210 },
];

function useMock(apiKey?: string): boolean {
  return !apiKey || apiKey === "mock" || apiKey.startsWith("mock_");
}

export async function searchCompanies(
  filters: ApolloSearchFilters,
  apiKey?: string
): Promise<ApolloCompany[]> {
  if (useMock(apiKey)) {
    return MOCK_COMPANIES.filter((c) => {
      if (filters.employee_count_min && (c.employee_count ?? 0) < filters.employee_count_min) {
        return false;
      }
      if (filters.industries?.length && c.industry && !filters.industries.some((i) => c.industry?.toLowerCase().includes(i.toLowerCase()))) {
        return false;
      }
      return true;
    });
  }
  const res = await fetch("https://api.apollo.io/v1/mixed_companies/search", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Api-Key": apiKey!,
    },
    body: JSON.stringify({
      q_organization_keyword_tags: filters.keywords,
      organization_locations: filters.geography ? [filters.geography] : undefined,
      organization_num_employees_ranges: filters.employee_count_min
        ? [`${filters.employee_count_min},`]
        : undefined,
      per_page: 50,
    }),
  });
  if (!res.ok) {
    throw new Error(`Apollo search failed: ${res.status}`);
  }
  const data = (await res.json()) as { organizations?: Array<Record<string, unknown>> };
  return (data.organizations ?? []).map((o) => ({
    id: String(o.id ?? ""),
    name: String(o.name ?? ""),
    domain: String(o.primary_domain ?? o.website_url ?? ""),
    industry: String(o.industry ?? ""),
    employee_count: Number(o.estimated_num_employees ?? 0),
  }));
}

export async function enrichContacts(
  companyDomain: string,
  titles: string[],
  apiKey?: string
): Promise<ApolloContact[]> {
  if (useMock(apiKey)) {
    return [
      {
        id: `contact-${companyDomain}-1`,
        name: "Alex Rivera",
        email: `alex.rivera@${companyDomain}`,
        title: "Director of Automation",
        company_domain: companyDomain,
      },
      {
        id: `contact-${companyDomain}-2`,
        name: "Jordan Kim",
        email: `j.kim@${companyDomain}`,
        title: "VP Manufacturing Engineering",
        company_domain: companyDomain,
      },
    ].filter((c) => titles.length === 0 || titles.some((t) => c.title.toLowerCase().includes(t.toLowerCase().split(" ")[0] ?? "")));
  }
  const res = await fetch("https://api.apollo.io/v1/mixed_people/search", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Api-Key": apiKey!,
    },
    body: JSON.stringify({
      q_organization_domains: companyDomain,
      person_titles: titles,
      per_page: 5,
    }),
  });
  if (!res.ok) throw new Error(`Apollo enrich failed: ${res.status}`);
  const data = (await res.json()) as { people?: Array<Record<string, unknown>> };
  return (data.people ?? []).map((p) => ({
    id: String(p.id ?? ""),
    name: String(p.name ?? ""),
    email: String(p.email ?? ""),
    title: String(p.title ?? ""),
    company_domain: companyDomain,
  }));
}

export async function qualifyAccount(
  input: QualifyAccountInput,
  apiKey?: string
): Promise<QualifyAccountResult> {
  if (useMock(apiKey)) {
    const daysAgo = 45 + Math.floor(Math.random() * 90);
    return {
      qualified: true,
      confidence: "medium-high",
      inclusion_reason: `Matches play segment with observable expansion signal (${daysAgo} days ago).`,
      trigger_signal: "Facility expansion announced",
      evidence: [
        {
          label: "Expansion announcement",
          detail: `Announced new GMP manufacturing capacity ${daysAgo} days ago`,
          source_type: "news",
          source_url: `https://${input.company_domain}/news/expansion`,
        },
        {
          label: "Hiring signal",
          detail: "Senior Automation Engineer role mentions robotic material handling",
          source_type: "jobs",
          source_url: `https://${input.company_domain}/careers`,
        },
        {
          label: "Segment fit",
          detail: `Aligns with hypothesis: ${input.play_hypothesis.slice(0, 80)}...`,
          source_type: "qualification",
        },
      ],
    };
  }
  return {
    qualified: false,
    confidence: "low",
    inclusion_reason: "Live qualification requires mock mode or extended research pipeline.",
    evidence: [],
  };
}
