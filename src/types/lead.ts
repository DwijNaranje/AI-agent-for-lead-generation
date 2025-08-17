export type LeadStatus = "NEW" | "GENERATED" | "SCORED" | "EMAILED" | "RESPONDED" | "DEAD";

export interface Lead {
  id: number;
  companyName: string;
  contactName?: string | null;
  email?: string | null;
  website?: string | null;
  industry?: string | null;
  employeeCount?: number | null;
  notes?: string | null;
  score?: number | null;
  status: LeadStatus;
  createdAt: string;
}
