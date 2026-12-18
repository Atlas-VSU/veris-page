"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { DialogArtwork, OrganicDialog } from "@/features/shared";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogClose,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
} from "@/components/ui/field";
import { TIERS } from "../data/tiers";
import { useSubscriptionForm } from "../hooks/useSubscriptionForm";
import { createTierChangeHandler } from "../utils/modalHandlers";
import type { BookDemoModalProps } from "../types/subscription-form.types";
import { getTierLabel } from "../utils/subscriptionUtils";

export function BookDemoModal({
  trigger,
  triggerClassName,
  onSubmit,
}: BookDemoModalProps) {
  const [open, setOpen] = useState(false);
  const { form, errors, submitError, status, update, submit, reset } =
    useSubscriptionForm({ onSuccess: onSubmit });

  const handleTierChange = createTierChangeHandler(update);

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (next) reset();
        setOpen(next);
      }}
      onOpenChangeComplete={(next) => { if (!next) reset(); }}
    >
      <DialogTrigger className={triggerClassName}>{trigger}</DialogTrigger>

      <OrganicDialog artwork={<DialogArtwork confirmed={status === "submitted"} />}>
        {status === "submitted" ? (
          <div className="flex flex-col items-center text-center gap-3 py-6" role="status">
            <DialogTitle className="font-serif text-xl text-foreground">
              Request received
            </DialogTitle>
            <DialogDescription className="font-sans text-muted-foreground">
              Thanks — our team will reach out to{" "}
              <span className="text-foreground font-medium">
                {form.orgEmail}
              </span>{" "}
              to schedule your demo.
            </DialogDescription>
            <DialogClose render={<Button className="mt-2 w-full rounded-full h-11" />}>
              Close
            </DialogClose>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="font-serif text-xl text-foreground">
                Book a <span>demo</span>
              </DialogTitle>
              <DialogDescription className="font-sans text-muted-foreground">
                Tell us about your organization and we&apos;ll set up a time to
                walk you through VERIS.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={submit} noValidate className="mt-2">
              <FieldGroup>
                <Field data-invalid={!!errors.orgName}>
                  <FieldLabel htmlFor="orgName">Organization name</FieldLabel>
                  <Input
                    id="orgName"
                    disabled={status === "submitting"}
                    placeholder="Enter your organization name"
                    value={form.orgName}
                    onChange={(e) => update("orgName", e.target.value)}
                    aria-invalid={!!errors.orgName}
                    className="rounded-xl bg-input border-border focus-visible:ring-ring"
                  />
                  <FieldError
                    errors={
                      errors.orgName ? [{ message: errors.orgName }] : undefined
                    }
                  />
                </Field>

                <Field data-invalid={!!errors.orgEmail}>
                  <FieldLabel htmlFor="orgEmail">Organization/Personal email</FieldLabel>
                  <Input
                    id="orgEmail"
                    disabled={status === "submitting"}
                    type="email"
                    placeholder="guess@example.com"
                    value={form.orgEmail}
                    onChange={(e) => update("orgEmail", e.target.value)}
                    aria-invalid={!!errors.orgEmail}
                    className="rounded-xl bg-input border-border focus-visible:ring-ring"
                  />
                  <FieldError
                    errors={
                      errors.orgEmail
                        ? [{ message: errors.orgEmail }]
                        : undefined
                    }
                  />
                </Field>

                <Field data-invalid={!!errors.requesterName}>
                  <FieldLabel htmlFor="requesterName">
                    Requester name
                  </FieldLabel>
                  <Input
                    id="requesterName"
                    disabled={status === "submitting"}
                    placeholder="Your Name"
                    value={form.requesterName}
                    onChange={(e) => update("requesterName", e.target.value)}
                    aria-invalid={!!errors.requesterName}
                    className="rounded-xl bg-input border-border focus-visible:ring-ring"
                  />
                  <FieldError
                    errors={
                      errors.requesterName
                        ? [{ message: errors.requesterName }]
                        : undefined
                    }
                  />
                </Field>

                <Field data-invalid={!!errors.studentId}>
                  <FieldLabel htmlFor="studentId">Student ID</FieldLabel>
                  <Input
                    id="studentId"
                    disabled={status === "submitting"}
                    placeholder="##-#-#####"
                    value={form.studentId}
                    onChange={(e) => update("studentId", e.target.value)}
                    aria-invalid={!!errors.studentId}
                    className="rounded-xl bg-input border-border focus-visible:ring-ring"
                  />
                  <FieldError
                    errors={
                      errors.studentId
                        ? [{ message: errors.studentId }]
                        : undefined
                    }
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor="tier">Tier</FieldLabel>
                  <Select value={form.tier} onValueChange={handleTierChange} disabled={status === "submitting"}>
                    <SelectTrigger
                      id="tier"
                      className="rounded-xl w-full bg-input border-border focus-visible:ring-ring"
                    >
                      <SelectValue placeholder="Select a tier">
                        {getTierLabel(form.tier)}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent className="bg-popover text-popover-foreground border-border">
                      {TIERS.map((t) => (
                        <SelectItem key={t.value} value={t.value}>
                          {t.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
              </FieldGroup>

              {submitError && (
                <p role="alert" className="mt-4 text-sm text-destructive">{submitError}</p>
              )}

              <DialogFooter className="mt-6">
                <Button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground h-11"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 motion-safe:animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Submit request"
                  )}
                </Button>
              </DialogFooter>
            </form>
          </>
        )}
      </OrganicDialog>
    </Dialog>
  );
}

export default BookDemoModal;
