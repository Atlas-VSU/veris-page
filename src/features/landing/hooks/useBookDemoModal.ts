"use client";

import { useRef, useState } from "react";
import type {
  SubscriptionFormValues,
  Tier,
} from "../entities/subscription.entities";
import { useSubscriptionForm } from "./useSubscriptionForm";

export function useBookDemoModal(
  onSubmit?: (values: SubscriptionFormValues) => void | Promise<void>,
) {
  const [open, setOpen] = useState(false);
  const closedWhileSubmitting = useRef(false);
  const { form, errors, submitError, status, update, submit, openForm, reset } =
    useSubscriptionForm({ onSuccess: onSubmit });

  function onOpenChange(next: boolean) {
    if (!next) closedWhileSubmitting.current = status === "submitting";
    if (next && !closedWhileSubmitting.current) openForm();
    setOpen(next);
  }

  function onOpenChangeComplete(next: boolean) {
    if (!next && !closedWhileSubmitting.current) reset();
  }

  function handleTierChange(value: Tier | null) {
    if (value) update("tier", value);
  }

  return {
    open,
    onOpenChange,
    onOpenChangeComplete,
    handleTierChange,
    form,
    errors,
    submitError,
    status,
    update,
    submit,
  };
}
