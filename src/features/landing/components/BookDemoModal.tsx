"use client";

import { useEffect, useId, useRef } from "react";
import { Loader2 } from "lucide-react";
import {
  Button,
  Dialog,
  DialogArtwork,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  Input,
  OrganicDialog,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/features/shared";
import {
  TIERS,
  getTierLabel,
  type BookDemoModalProps,
} from "../entities/subscription.entities";
import { useBookDemoModal } from "../hooks/useBookDemoModal";

export function BookDemoModal({
  trigger,
  triggerClassName,
  onSubmit,
}: BookDemoModalProps) {
  const id = useId();
  const {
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
  } = useBookDemoModal(onSubmit);

  const feedbackRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open || (!submitError && status !== "submitted")) return;
    const frame = requestAnimationFrame(() => {
      feedbackRef.current?.focus({ preventScroll: true });
      feedbackRef.current?.scrollIntoView({ block: "center" });
    });
    return () => cancelAnimationFrame(frame);
  }, [open, status, submitError]);

  const orgNameId = `${id}-orgName`;
  const orgNameErrorId = `${id}-orgName-error`;
  const orgEmailId = `${id}-orgEmail`;
  const orgEmailErrorId = `${id}-orgEmail-error`;
  const requesterNameId = `${id}-requesterName`;
  const requesterNameErrorId = `${id}-requesterName-error`;
  const studentId = `${id}-studentId`;
  const studentIdErrorId = `${id}-studentId-error`;
  const tierId = `${id}-tier`;

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      onOpenChangeComplete={onOpenChangeComplete}
    >
      <DialogTrigger className={triggerClassName}>{trigger}</DialogTrigger>

      <OrganicDialog
        artwork={<DialogArtwork confirmed={status === "submitted"} />}
      >
        {status === "submitted" ? (
          <div ref={feedbackRef} tabIndex={-1} className="flex flex-col items-center text-center gap-3 py-6" role="status">
            <DialogTitle className="font-serif text-xl text-foreground">
              Service request received
            </DialogTitle>
            <DialogDescription className="max-w-full font-sans text-muted-foreground [overflow-wrap:anywhere]">
              We’ll email{" "}
              <span className="text-foreground font-medium">
                {form.orgEmail}
              </span>{" "}
              with the next steps.
            </DialogDescription>
            <DialogClose render={<Button className="mt-2 w-full rounded-full h-11" />}>
              Close
            </DialogClose>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="font-serif text-xl text-foreground">
                Avail a <span>service</span>
              </DialogTitle>
              <DialogDescription className="font-sans text-muted-foreground">
                Enter your organization’s details and choose a VERIS tier.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={submit} noValidate className="mt-2">
              <FieldGroup>
                <Field data-invalid={!!errors.orgName}>
                  <FieldLabel htmlFor={orgNameId}>Organization name</FieldLabel>
                  <Input
                    id={orgNameId}
                    disabled={status === "submitting"}
                    maxLength={120}
                    placeholder="Enter your organization name"
                    value={form.orgName}
                    onChange={(e) => update("orgName", e.target.value)}
                    aria-invalid={!!errors.orgName}
                    aria-describedby={errors.orgName ? orgNameErrorId : undefined}
                    className="rounded-xl bg-input border-border focus-visible:ring-ring"
                  />
                  <FieldError
                    id={orgNameErrorId}
                    errors={
                      errors.orgName ? [{ message: errors.orgName }] : undefined
                    }
                  />
                </Field>

                <Field data-invalid={!!errors.orgEmail}>
                  <FieldLabel htmlFor={orgEmailId}>Organization/Personal email</FieldLabel>
                  <Input
                    id={orgEmailId}
                    disabled={status === "submitting"}
                    type="email"
                    maxLength={120}
                    placeholder="org@vsu.edu.ph"
                    value={form.orgEmail}
                    onChange={(e) => update("orgEmail", e.target.value)}
                    aria-invalid={!!errors.orgEmail}
                    aria-describedby={errors.orgEmail ? orgEmailErrorId : undefined}
                    className="rounded-xl bg-input border-border focus-visible:ring-ring"
                  />
                  <FieldError
                    id={orgEmailErrorId}
                    errors={
                      errors.orgEmail
                        ? [{ message: errors.orgEmail }]
                        : undefined
                    }
                  />
                </Field>

                <Field data-invalid={!!errors.requesterName}>
                  <FieldLabel htmlFor={requesterNameId}>
                    Requester name
                  </FieldLabel>
                  <Input
                    id={requesterNameId}
                    disabled={status === "submitting"}
                    maxLength={100}
                    placeholder="Your Name"
                    value={form.requesterName}
                    onChange={(e) => update("requesterName", e.target.value)}
                    aria-invalid={!!errors.requesterName}
                    aria-describedby={
                      errors.requesterName ? requesterNameErrorId : undefined
                    }
                    className="rounded-xl bg-input border-border focus-visible:ring-ring"
                  />
                  <FieldError
                    id={requesterNameErrorId}
                    errors={
                      errors.requesterName
                        ? [{ message: errors.requesterName }]
                        : undefined
                    }
                  />
                </Field>

                <Field data-invalid={!!errors.studentId}>
                  <FieldLabel htmlFor={studentId}>Student ID</FieldLabel>
                  <Input
                    id={studentId}
                    disabled={status === "submitting"}
                    maxLength={32}
                    placeholder="##-#-#####"
                    value={form.studentId}
                    onChange={(e) => update("studentId", e.target.value)}
                    aria-invalid={!!errors.studentId}
                    aria-describedby={
                      errors.studentId ? studentIdErrorId : undefined
                    }
                    className="rounded-xl bg-input border-border focus-visible:ring-ring"
                  />
                  <FieldError
                    id={studentIdErrorId}
                    errors={
                      errors.studentId
                        ? [{ message: errors.studentId }]
                        : undefined
                    }
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor={tierId}>Tier</FieldLabel>
                  <Select
                    value={form.tier}
                    onValueChange={handleTierChange}
                    disabled={status === "submitting"}
                  >
                    <SelectTrigger
                      id={tierId}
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
                <div ref={feedbackRef} role="alert" tabIndex={-1} className="mt-4 text-sm text-destructive">
                  {submitError}
                </div>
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
                    "Submit service request"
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
