export type TeamMemberRole = "lead" | "developer" | "qa" | "pm" | "consultant";

export type TeamMemberIcon =
  | "code"
  | "terminal"
  | "database"
  | "briefcase"
  | "user-cog"
  | "user-check"
  | "check-circle";

export interface TeamMember {
  id: string;
  name: string;
  title: string;
  role: TeamMemberRole;
  year: string;
  imageUrl?: string;
  icon?: TeamMemberIcon;
}

export type FolderFlipDirection = "left" | "right";
export type TeamCardSize = "lg" | "md";

export interface TeamMemberCardProps {
  member: TeamMember;
  size?: TeamCardSize;
  flipDirection?: FolderFlipDirection;
}

export interface TeamFoldersProps {
  members: readonly TeamMember[];
  size: TeamCardSize;
  flipDirection?: FolderFlipDirection;
}

export type TeamGroupKey = "pm" | "consultants" | "leads" | "developers" | "qaMembers";

export interface TeamGroupMeta {
  key: TeamGroupKey;
  title: string;
  size: TeamCardSize;
  empty: string;
}

export const TEAM_GROUPS: readonly TeamGroupMeta[] = [
  { key: "pm", title: "Project Manager", size: "lg", empty: "No leadership on record" },
  { key: "consultants", title: "Consultants", size: "lg", empty: "" },
  { key: "leads", title: "Leads", size: "lg", empty: "No leadership on record" },
  { key: "developers", title: "Developers", size: "md", empty: "No builders on record" },
  { key: "qaMembers", title: "QA", size: "md", empty: "No QA members on record" },
];
