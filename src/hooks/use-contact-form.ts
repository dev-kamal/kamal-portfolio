"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { contactSubmissionSchema } from "@/lib/contact";
import type {
  ContactApiResponse,
  ContactSubmission,
} from "@/types/contact";

export function useContactForm() {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "error" | "idle" | "submitting" | "success"
  >("idle");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setError,
  } = useForm<ContactSubmission>({
    resolver: zodResolver(contactSubmissionSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  // Auto-hide success and error messages after 5 seconds
  useEffect(() => {
    if ((status === "success" || status === "error") && message) {
      const timer = setTimeout(() => {
        setMessage("");
        setStatus("idle");
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [status, message]);

  const onSubmit = async (data: ContactSubmission) => {
    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" },
        method: "POST",
      });
      const result = (await response.json()) as ContactApiResponse;

      if (!response.ok) {
        if (result.errors) {
          Object.entries(result.errors).forEach(([field, error]) => {
            setError(field as keyof ContactSubmission, {
              type: "server",
              message: error,
            });
          });
        }
        setMessage(result.message);
        setStatus("error");
        return;
      }

      reset();
      setMessage(result.message);
      setStatus("success");
    } catch {
      setMessage("Something went wrong while sending your message.");
      setStatus("error");
    }
  };

  return {
    register,
    handleSubmit: handleSubmit(onSubmit),
    errors: {
      name: errors.name?.message,
      email: errors.email?.message,
      message: errors.message?.message,
    },
    message,
    status,
  };
}
