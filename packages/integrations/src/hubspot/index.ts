/** HubSpot read-only outcomes stub — Phase 1.1 */

export interface HubSpotDealStage {
  id: string;
  label: string;
}

export async function listDealStages(_apiKey?: string): Promise<HubSpotDealStage[]> {
  return [
    { id: "appointmentscheduled", label: "Appointment Scheduled" },
    { id: "qualifiedtobuy", label: "Qualified To Buy" },
  ];
}

export async function syncOutcomes(
  _workspaceId: string,
  _apiKey?: string
): Promise<{ synced: number }> {
  return { synced: 0 };
}
