import test from "node:test";
import assert from "node:assert/strict";
import { resolveTeamYear } from "./teamGroups.ts";

test("team year retains an available selection and falls back to the latest available year", () => {
  assert.equal(resolveTeamYear(["2026", "2025"], "2025"), "2025");
  assert.equal(resolveTeamYear(["2026", "2024"], "2025"), "2026");
  assert.equal(resolveTeamYear([], "2026"), "2025");
});
