import test from "node:test";
import assert from "node:assert/strict";
import { escapeHtml } from "./escapeHtml.ts";

test("escapes all HTML metacharacters", () => {
  assert.equal(escapeHtml('<img src="x" onerror=\'alert(1)\'> &'), "&lt;img src=&quot;x&quot; onerror=&#39;alert(1)&#39;&gt; &amp;");
});

test("preserves plain text, numbers and line breaks", () => {
  assert.equal(escapeHtml("Student report\nNew line"), "Student report\nNew line");
  assert.equal(escapeHtml(12345), "12345");
  assert.equal(escapeHtml(null), "");
});

test("escapes existing entities rather than interpreting them", () => {
  assert.equal(escapeHtml("&lt;script&gt;"), "&amp;lt;script&amp;gt;");
});
