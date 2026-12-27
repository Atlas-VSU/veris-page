"use client";

import { Button, YearSelect } from "@/features/shared";
import { TEAM_GROUPS } from "../entities/team.entities";
import { useTeamSection } from "../hooks/useTeamSection";
import { TeamFolders } from "./TeamFolders";

export function TeamSection() {
  const {
    year,
    years,
    loading,
    error,
    retry,
    flipDirection,
    changeYear,
    ...groupedMembers
  } = useTeamSection();

  const statusAnnouncement =
    !loading && !error && years.length > 0 ? `Showing ${year} team roster.` : "";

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

      <p className="sr-only" aria-live="polite">
        {statusAnnouncement}
      </p>

      {loading ? (
        <p role="status" className="rounded-xl border border-border bg-card p-10 text-center text-muted-foreground">
          Loading team members...
        </p>
      ) : error ? (
        <div role="alert" className="flex flex-col items-center gap-4 rounded-xl border border-border bg-card p-10 text-center text-muted-foreground">
          <p>Couldn&apos;t load team members.</p>
          <Button type="button" variant="outline" onClick={retry}>
            Retry
          </Button>
        </div>
      ) : years.length === 0 ? (
        <p role="status" className="rounded-xl border border-border bg-card p-10 text-center text-muted-foreground">
          No team members on record.
        </p>
      ) : (
        <div className="space-y-5">
          {TEAM_GROUPS.map(({ key, title, size, empty }) => ({
            title,
            members: groupedMembers[key],
            size,
            empty,
          }))
            .filter(({ members, empty }) => members.length > 0 || empty)
            .map(({ title, members, size, empty }) => (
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
