import { useCallback, useEffect, useMemo, useState } from "react";
import { prefersReducedMotion } from "@/features/shared";
import type { FolderFlipDirection, TeamMember } from "../entities/team.entities";
import { fetchTeamMembers } from "../services/teamMemberService";
import {
  compareTeamYears,
  getSortedTeamYears,
  getTeamMembersByYear,
  resolveTeamYear,
} from "../utils/teamGroups";

export function useTeamSection() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [selectedYear, setSelectedYear] = useState("2025");
  const [flipDirection, setFlipDirection] = useState<FolderFlipDirection>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [requestId, setRequestId] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadMembers() {
      setLoading(true);
      setError(false);

      try {
        const nextMembers = await fetchTeamMembers();
        if (active) setMembers(nextMembers);
      } catch (err) {
        console.error("Failed to fetch team members:", err);
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadMembers();

    return () => {
      active = false;
    };
  }, [requestId]);

  const retry = useCallback(() => {
    setRequestId((count) => count + 1);
  }, []);

  const years = useMemo(() => getSortedTeamYears(members), [members]);
  const year = resolveTeamYear(years, selectedYear);

  useEffect(() => {
    if (!flipDirection) return;
    const timer = window.setTimeout(() => setFlipDirection(undefined), 900);
    return () => window.clearTimeout(timer);
  }, [year, flipDirection]);

  const changeYear = useCallback(
    (nextYear: string) => {
      if (nextYear === year) return;
      setFlipDirection(
        prefersReducedMotion()
          ? undefined
          : compareTeamYears(nextYear, year) < 0
            ? "left"
            : "right",
      );
      setSelectedYear(nextYear);
    },
    [year],
  );

  const groupedMembers = useMemo(
    () => getTeamMembersByYear(members, year),
    [members, year],
  );

  return {
    year,
    years,
    loading,
    error,
    retry,
    flipDirection,
    changeYear,
    ...groupedMembers,
  };
}
