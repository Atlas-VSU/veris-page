import { useEffect, useMemo, useState } from "react";
import { getTeamMembersByYear } from "../data/teamGroups";
import { fetchTeamMembers } from "../services/teamMemberService";

export function useTeamSection() {
  const [members, setMembers] = useState(
    [] as Awaited<ReturnType<typeof fetchTeamMembers>>,
  );
  const [selectedYear, setYear] = useState("2025");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadMembers() {
      setLoading(true);
      const nextMembers = await fetchTeamMembers();

      if (isMounted) {
        setMembers(nextMembers);
        setLoading(false);
      }
    }

    void loadMembers();

    return () => {
      isMounted = false;
    };
  }, []);

  const years = useMemo(
    () =>
      Array.from(new Set(members.map((member) => member.year))).sort(
        (left, right) => Number(right) - Number(left),
      ),
    [members],
  );

  const year = years.includes(selectedYear) ? selectedYear : years[0] ?? "2025";

  const groupedMembers = useMemo(
    () => getTeamMembersByYear(members, year),
    [members, year],
  );

  return {
    year,
    setYear,
    years,
    loading,
    ...groupedMembers,
  };
}
