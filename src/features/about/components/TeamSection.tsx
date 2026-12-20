"use client";

import { useEffect, useState } from "react";
import type { FolderFlipDirection } from "../types/team.types";
import { YearSelect } from "@/features/shared";
import { TeamFolders } from "./TeamFolders";
import { useTeamSection } from "../hooks/useTeamSection";

export function TeamSection() {
  const {
    year,
    setYear,
    years,
    loading,
    leads,
    developers,
    qaMembers,
    pm,
    consultants,
  } = useTeamSection();

  const [flipDirection, setFlipDirection] = useState<FolderFlipDirection>();

  useEffect(() => {
    if (!flipDirection) return;
    const timer = window.setTimeout(() => setFlipDirection(undefined), 1000);
    return () => window.clearTimeout(timer);
  }, [year, flipDirection]);

  function changeYear(nextYear: string) {
    if (nextYear === year) return;
    setFlipDirection(Number(nextYear) < Number(year) ? "left" : "right");
    setYear(nextYear);
  }

  const groups = [
    { title: "Project Manager", members: pm, size: "lg", empty: "No leadership on record" },
    { title: "Consultants", members: consultants, size: "lg", empty: "" },
    { title: "Leads", members: leads, size: "lg", empty: "No leadership on record" },
    { title: "Developers", members: developers, size: "md", empty: "No builders on record" },
    { title: "QA", members: qaMembers, size: "md", empty: "No QA members on record" },
  ] as const;

  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="mx-auto w-[92%] max-w-6xl scroll-mt-28 pb-20 pt-16 sm:pt-24"
    >
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
        <h2 id="team-heading" className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          The Minds Behind VERIS
        </h2>
        {years.length > 0 && (
          <div className="flex items-center gap-3">
            <YearSelect
              value={year}
              years={years}
              onChange={changeYear}
              className="min-w-28 bg-card"
            />
          </div>
        )}
      </header>

      {loading ? (
        <p role="status" className="rounded-xl border border-border bg-card p-10 text-center text-muted-foreground">
          Loading team members...
        </p>
      ) : years.length === 0 ? (
        <p role="status" className="rounded-xl border border-border bg-card p-10 text-center text-muted-foreground">
          No team members on record.
        </p>
      ) : (
        <div className="space-y-5" aria-live="polite">
          {groups.filter(({ members, empty }) => members.length > 0 || empty).map(({ title, members, size, empty }) => (
            <section key={title} className="border-b border-border pb-10 pt-5">
              <h3 className="mb-5 text-center text-xl font-semibold tracking-tight text-primary sm:text-2xl">
                {title}
              </h3>
              {members.length > 0 ? (
                <TeamFolders members={members} size={size} flipDirection={flipDirection} />
              ) : (
                <p className="text-center text-muted-foreground">
                  {empty} for {year}.
                </p>
              )}
            </section>
          ))}
        </div>
      )}
    </section>
  );
}
