export function serviceDescription(description: string | null | undefined): string {
  if (!description?.trim()) return "We don’t have a description for this service yet.";

  const normalized = description.trim().replaceAll("’", "'").replace(/\.$/, "");
  if (normalized === "A separate repository for the VERIS system's existing public student modules for Plan subscribers") {
    return "If your organization subscribes to a VERIS plan, you can access the public student modules here.";
  }

  return description;
}
