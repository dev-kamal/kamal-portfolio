"use client";

import { Send } from "lucide-react";

import { useContactForm } from "@/hooks/use-contact-form";
import { Button } from "@/components/ui/button";

import { ContactField } from "./contact-field";

export function ContactForm() {
  const { errors, handleSubmit, message, register, status } = useContactForm();

  return (
    <form
      className="glass-card rounded-3xl p-6 md:p-8"
      onSubmit={handleSubmit}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <ContactField
          error={errors.name}
          label="Name"
          placeholder="John Doe"
          {...register("name")}
        />
        <ContactField
          error={errors.email}
          label="Email"
          placeholder="john@example.com"
          {...register("email")}
        />
      </div>

      <div className="mt-5">
        <ContactField
          as="textarea"
          error={errors.message}
          label="Message"
          placeholder="Tell me about your project..."
          rows={6}
          {...register("message")}
        />
      </div>

      <div className="mt-5">
        <Button disabled={status === "submitting"} type="submit">
          <Send size={16} />
          {status === "submitting" ? "Sending..." : "Send Message"}
        </Button>
      </div>

      {message ? (
        <p
          className={`mt-4 text-sm ${
            status === "success" ? "text-emerald-500" : "text-rose-500"
          }`}
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}
