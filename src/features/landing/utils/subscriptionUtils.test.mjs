import assert from "node:assert/strict";
import test from "node:test";
import { validateSubscriptionForm } from "./subscriptionUtils.ts";

const validForm = {
  orgName: "Campus Club",
  orgEmail: "club@example.edu",
  requesterName: "Sam Rivera",
  studentId: "123456",
  tier: "basic",
};

test("accepts a complete subscription form", () => {
  assert.deepEqual(validateSubscriptionForm(validForm), { valid: true, errors: {} });
});

test("reports required-field errors for empty and whitespace-only values", () => {
  for (const blank of ["", " \t\n"]) {
    assert.deepEqual(
      validateSubscriptionForm({
        ...validForm,
        orgName: blank,
        orgEmail: blank,
        requesterName: blank,
        studentId: blank,
      }),
      {
        valid: false,
        errors: {
          orgName: "Enter your organization name.",
          orgEmail: "Enter an organization email.",
          requesterName: "Enter the requester's name.",
          studentId: "Enter a student ID.",
        },
      },
    );
  }
});

test("reports a format error for a nonblank malformed email", () => {
  for (const orgEmail of ["club", "club@example", "club @example.edu", "club@@example.edu"]) {
    assert.deepEqual(validateSubscriptionForm({ ...validForm, orgEmail }), {
      valid: false,
      errors: { orgEmail: "Enter a valid email address." },
    });
  }
});
