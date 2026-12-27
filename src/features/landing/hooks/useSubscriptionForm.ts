"use client";

import { useRef, useState, type FormEvent } from "react";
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

export function useSubscriptionForm(options: UseSubscriptionFormOptions = {}) {
  const [form, setForm] = useState<SubscriptionFormValues>(
    EMPTY_SUBSCRIPTION_FORM,
  );
  const [errors, setErrors] = useState<SubscriptionFormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [status, setStatus] = useState<SubscriptionSubmitStatus>("idle");
  const requestGeneration = useRef(0);
  const submitting = useRef(false);

  function update<K extends keyof SubscriptionFormValues>(
    field: K,
    value: SubscriptionFormValues[K],
  ) {
    if (submitting.current) return;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (submitError) setSubmitError(null);
  }

  function reset() {
    requestGeneration.current += 1;
    submitting.current = false;
    setForm(EMPTY_SUBSCRIPTION_FORM);
    setErrors({});
    setSubmitError(null);
    setStatus("idle");
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting.current) return;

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

    setForm(trimmed);
    setErrors({});
    setSubmitError(null);
    setStatus("submitting");
    submitting.current = true;
    const generation = requestGeneration.current;

    try {
      await submitSubscriptionRequest(trimmed);
      if (requestGeneration.current !== generation) return;
      setStatus("submitted");
    } catch (err) {
      if (requestGeneration.current !== generation) return;
      const message =
        err instanceof SubscriptionServiceError
          ? err.message
          : "Something went wrong. Please try again.";
      setSubmitError(message);
      setStatus("idle");
      return;
    } finally {
      if (requestGeneration.current === generation) submitting.current = false;
    }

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
    reset,
  };
}
