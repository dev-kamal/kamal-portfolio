"use client";

import { useState } from "react";

import { contactSubmissionSchema } from "@/lib/contact";
import type {
  ContactApiResponse,
  ContactFieldErrors,
  ContactSubmission,
} from "@/types/contact";

const initialValues: ContactSubmission = { email: "", message: "", name: "" };

export function useContactForm() {
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "error" | "idle" | "submitting" | "success"
  >("idle");
  const [values, setValues] = useState<ContactSubmission>(initialValues);

  const updateValue = (field: keyof ContactSubmission, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const submit = async () => {
    const parsed = contactSubmissionSchema.safeParse(values);

    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      setErrors({
        email: fieldErrors.email?.[0],
        message: fieldErrors.message?.[0],
        name: fieldErrors.name?.[0],
      });
      setMessage("Please fix the highlighted fields and try again.");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        body: JSON.stringify(parsed.data),
        headers: { "Content-Type": "application/json" },
        method: "POST",
      });
      const result = (await response.json()) as ContactApiResponse;

      if (!response.ok) {
        setErrors(result.errors ?? {});
        setMessage(result.message);
        setStatus("error");
        return;
      }

      setValues(initialValues);
      setErrors({});
      setMessage(result.message);
      setStatus("success");
    } catch {
      setMessage("Something went wrong while sending your message.");
      setStatus("error");
    }
  };

  return { errors, message, status, submit, updateValue, values };
}
