"use client";

import { useState, type FormEvent } from "react";
import {
  EMPTY_SUBSCRIPTION_FORM,
  type SubscriptionFormErrors,
  type SubscriptionFormValues,
  type SubscriptionSubmitStatus,
} from "../entities/subscription.entities";
import {
  trimSubscriptionForm,
  validateSubscriptionForm,
} from "../utils/subscriptionUtils";
import {
  submitSubscriptionRequest,
  SubscriptionServiceError,
} from "../services/subscriptionService";

interface UseSubscriptionFormOptions {
  onSuccess?: (values: SubscriptionFormValues) => void | Promise<void>;
}

interface PendingRequest {
  values: SubscriptionFormValues;
  result: Promise<void>;
}

// Share only the in-flight request across client-side page changes.
let pending: PendingRequest | null = null;

export function useSubscriptionForm(options: UseSubscriptionFormOptions = {}) {
  const [form, setForm] = useState<SubscriptionFormValues>(
    EMPTY_SUBSCRIPTION_FORM,
  );
  const [errors, setErrors] = useState<SubscriptionFormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [status, setStatus] = useState<SubscriptionSubmitStatus>("idle");

  function update<K extends keyof SubscriptionFormValues>(
    field: K,
    value: SubscriptionFormValues[K],
  ) {
    if (pending) return;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (submitError) setSubmitError(null);
  }

  function reset() {
    if (pending) return;
    setForm(EMPTY_SUBSCRIPTION_FORM);
    setErrors({});
    setSubmitError(null);
    setStatus("idle");
  }

  async function trackRequest(request: PendingRequest) {
    setForm(request.values);
    setErrors({});
    setSubmitError(null);
    setStatus("submitting");
    try {
      await request.result;
      setStatus("submitted");
      return true;
    } catch (err) {
      const message =
        err instanceof SubscriptionServiceError
          ? err.message
          : "Something went wrong. Please try again.";
      setSubmitError(message);
      setStatus("idle");
      return false;
    }
  }

  function openForm() {
    if (pending) void trackRequest(pending);
    else reset();
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;

    const trimmed = trimSubscriptionForm(form);
    const validation = validateSubscriptionForm(trimmed);
    if (!validation.valid) {
      setErrors(validation.errors);
      const element = e.currentTarget;
      requestAnimationFrame(() => {
        const firstInvalid = element.querySelector<HTMLInputElement>('input[aria-invalid="true"]');
        firstInvalid?.focus({ preventScroll: true });
        firstInvalid?.scrollIntoView({ block: "center" });
      });
      return;
    }

    pending = { values: trimmed, result: submitSubscriptionRequest(trimmed) };
    const succeeded = await trackRequest(pending);
    pending = null;
    if (!succeeded) return;

    try {
      await options.onSuccess?.(trimmed);
    } catch (err) {
      console.error("Service request succeeded, but its success callback failed.", err);
    }
  }

  return {
    form,
    errors,
    submitError,
    status,
    update,
    submit,
    openForm,
    reset,
  };
}
