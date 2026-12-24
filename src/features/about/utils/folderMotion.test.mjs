import test from "node:test";
import assert from "node:assert/strict";
import { folderColumns, nextClipClick } from "./folderMotion.ts";

test("folder columns follow narrow, medium and wide layouts", () => {
  assert.equal(folderColumns(true, true), 2);
  assert.equal(folderColumns(false, true), 3);
  assert.equal(folderColumns(false, false), 4);
});

test("clip activation counts consecutive clicks within 1200ms and resets after a pause", () => {
  let clicks = nextClipClick({ count: 0, time: 0 }, 1000);
  assert.equal(clicks.count, 1);
  clicks = nextClipClick(clicks, 2200);
  assert.equal(clicks.count, 2);
  clicks = nextClipClick(clicks, 3400);
  assert.equal(clicks.count, 3);
  clicks = nextClipClick(clicks, 4601);
  assert.equal(clicks.count, 1);
});
