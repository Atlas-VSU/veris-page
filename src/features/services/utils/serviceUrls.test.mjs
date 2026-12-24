import assert from "node:assert/strict";
import test from "node:test";
import { photoUrls, serviceUrl } from "./serviceUrls.ts";

test("accepts HTTP(S) URLs and local absolute paths after trimming", () => {
  for (const url of [
    "http://example.com",
    "HTTPS://example.com/card?view=full#details",
    "/images/card.png",
  ]) {
    assert.equal(serviceUrl(" \t" + url + "\n"), url);
  }
});

test("rejects unsupported schemes and paths that can resolve to external hosts", () => {
  for (const url of [
    "JaVaScRiPt:alert(1)",
    "data:text/html,example",
    "ftp://example.com",
    "//example.com",
    "/\\example.com",
    "/\texample.com",
    "images/card.png",
  ]) {
    assert.equal(serviceUrl(url), undefined, JSON.stringify(url));
  }
});

test("rejects nonstrings, blanks, and malformed web URLs", () => {
  for (const url of [null, undefined, 42, {}, "", " \t", "https://", "https://bad host.test"]) {
    assert.equal(serviceUrl(url), undefined, JSON.stringify(url));
  }
});

test("keeps unique valid photo URLs in their original order", () => {
  assert.deepEqual(
    photoUrls([" /one.png ", "//example.com", "/one.png", null, "https://example.com/two.png"]),
    ["/one.png", "https://example.com/two.png"],
  );
  assert.deepEqual(photoUrls("/one.png"), []);
});
