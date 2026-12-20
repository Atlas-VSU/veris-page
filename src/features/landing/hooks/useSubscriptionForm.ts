"use client";
import { useRef, useState, type FormEvent } from "react";
import { EMPTY_SUBSCRIPTION_FORM } from "../data/tiers";
import { validateSubscriptionForm } from "../utils/subscriptionUtils";
import {
  submitSubscriptionRequest,
  SubscriptionServiceError,
} from "../services/subscriptionService";
import type {
  SubscriptionFormErrors,
  SubscriptionFormValues,
  SubscriptionSubmitStatus,
} from "../types/subscription-form.types";

interface UseSubscriptionFormOptions {
  onSuccess?: (values: SubscriptionFormValues) => void;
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

    const validation = validateSubscriptionForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setStatus("submitting");
    submitting.current = true;
    const generation = requestGeneration.current;

    try {
      await submitSubscriptionRequest(form);
      if (requestGeneration.current !== generation) return;
      setStatus("submitted");
      options.onSuccess?.(form);
    } catch (err) {
      if (requestGeneration.current !== generation) return;
      const message =
        err instanceof SubscriptionServiceError
          ? err.message
          : "Something went wrong. Please try again.";
      setSubmitError(message);
      setStatus("idle");
    } finally {
      if (requestGeneration.current === generation) submitting.current = false;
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
