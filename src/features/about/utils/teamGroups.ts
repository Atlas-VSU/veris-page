import type { TeamMember, TeamMemberRole } from "../entities/team.entities";

export function compareTeamYears(left: string, right: string) {
  return left.localeCompare(right, undefined, { numeric: true });
}

export function getSortedTeamYears(members: readonly TeamMember[]) {
  return Array.from(new Set(members.map((member) => member.year))).sort(
    (left, right) => compareTeamYears(right, left),
  );
}

export function resolveTeamYear(years: string[], selectedYear: string) {
  return years.includes(selectedYear) ? selectedYear : years[0] ?? "2025";
}

function getMembersByRoleAndYear(
  members: TeamMember[],
  year: string,
  role: TeamMemberRole,
) {
  return members.filter(
    (member) => member.role === role && member.year === year,
  );
}

export function getTeamMembersByYear(members: TeamMember[], year: string) {
  return {
    pm: getMembersByRoleAndYear(members, year, "pm"),
    consultants: getMembersByRoleAndYear(members, year, "consultant"),
    leads: getMembersByRoleAndYear(members, year, "lead"),
    developers: getMembersByRoleAndYear(members, year, "developer"),
    qaMembers: getMembersByRoleAndYear(members, year, "qa"),
  };
}
