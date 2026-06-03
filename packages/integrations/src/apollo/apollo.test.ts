import { describe, expect, it } from "vitest";
import { qualifyAccount, searchCompanies } from "./index";

describe("apollo adapter", () => {
  it("returns mock companies without API key", async () => {
    const companies = await searchCompanies({ employee_count_min: 100 });
    expect(companies.length).toBeGreaterThan(0);
  });

  it("qualify_account returns structured evidence", async () => {
    const result = await qualifyAccount({
      company_name: "Test Co",
      company_domain: "test.example",
      play_hypothesis: "Pharma expansions need automation",
      segment: { industry: ["pharma"] },
    });
    expect(result.qualified).toBe(true);
    expect(result.evidence.length).toBeGreaterThanOrEqual(2);
    expect(result.evidence[0].label).toBeTruthy();
  });
});
