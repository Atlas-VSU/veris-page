import test from "node:test";
import assert from "node:assert/strict";
import { applyPricingContent } from "./pricingContent.ts";

const tier = {
  id: "basic",
  name: "Basic",
  tagline: "",
  rate: "2",
  rateUnit: "/ student / year",
  minimumNote: "",
  minStudents: 100,
  floorPrice: 200,
  perStudentRate: 2,
  orgLimit: "1 Org Account",
  organicClass: "",
  features: ["Secure login"],
};

function withContent(content) {
  return applyPricingContent([tier], content)[0];
}

test("pricing rejects malformed feature arrays", () => {
  for (const features of ["null", "{}", "42", '["Valid", 4]', "[", '"string"']) {
    assert.deepEqual(withContent({ pricing_basic_features: features }).features, tier.features);
  }
});

test("pricing accepts valid feature arrays", () => {
  assert.deepEqual(withContent({ pricing_basic_features: '["New feature"]' }).features, ["New feature"]);
  assert.deepEqual(withContent({ pricing_basic_features: "[]" }).features, []);
});

test("pricing rejects invalid numeric overrides", () => {
  for (const value of ["", " ", "NaN", "Infinity", "-1", "abc"]) {
    const result = withContent({
      pricing_basic_min_students: value,
      pricing_basic_floor_price: value,
    });
    assert.equal(result.minStudents, 100);
    assert.equal(result.floorPrice, 200);
  }
  assert.equal(withContent({ pricing_basic_min_students: "1.5" }).minStudents, 100);
  assert.equal(withContent({ pricing_basic_min_students: "0" }).minStudents, 100);
});

test("pricing accepts valid numeric overrides", () => {
  const result = withContent({
    pricing_basic_min_students: "80",
    pricing_basic_floor_price: "180.5",
  });
  assert.equal(result.minStudents, 80);
  assert.equal(result.floorPrice, 180.5);
  assert.match(result.minimumNote, /80 students.*180\.5\/yr floor/);
});
