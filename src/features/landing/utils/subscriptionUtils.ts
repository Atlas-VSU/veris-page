import type {
  SubscriptionFormErrors,
  SubscriptionFormValues,
} from "../entities/subscription.entities";

const EMAIL_REGEX = /^[a-z0-9!#$%&'*+/=?^_{|}~.\x60-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
const STUDENT_ID = /^(?:\d{6}|\d{8}|\d{2}-\d-\d{5})$/;

function isValidEmail(email: string) {
  if (!EMAIL_REGEX.test(email) || email.includes("..")) return false;
  const [local, domain] = email.split("@");
  if (local.startsWith(".") || local.endsWith(".") || local.length > 64) return false;
  return domain.split(".").every(
    (label) => label.length > 0 && label.length <= 63 && !label.startsWith("-") && !label.endsWith("-"),
  );
}

interface ValidationResult {
  valid: boolean;
  errors: SubscriptionFormErrors;
}

export function trimSubscriptionForm(
  values: SubscriptionFormValues,
): SubscriptionFormValues {
  return {
    ...values,
    orgName: values.orgName.trim(),
    orgEmail: values.orgEmail.trim(),
    requesterName: values.requesterName.trim(),
    studentId: values.studentId.trim(),
  };
}

export function validateSubscriptionForm(
  values: SubscriptionFormValues,
): ValidationResult {
  const trimmed = trimSubscriptionForm(values);
  const errors: SubscriptionFormErrors = {};

  if (!trimmed.orgName) {
    errors.orgName = "Enter your organization name.";
  }

  if (!trimmed.orgEmail) {
    errors.orgEmail = "Enter an organization email.";
  } else if (!isValidEmail(trimmed.orgEmail)) {
    errors.orgEmail = "Enter a valid email address.";
  }

  if (!trimmed.requesterName) {
    errors.requesterName = "Enter the requester's name.";
  }

  if (!trimmed.studentId) {
    errors.studentId = "Enter a student ID.";
  } else if (!STUDENT_ID.test(trimmed.studentId)) {
    errors.studentId = "Use 6 or 8 digits, or the format 12-3-45678.";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}
