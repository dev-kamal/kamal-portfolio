"use client";

import { Send } from "lucide-react";

import { useContactForm } from "@/hooks/use-contact-form";
import { Button } from "@/components/ui/button";

import { ContactField } from "./contact-field";

export function ContactForm() {
  const { errors, message, status, submit, updateValue, values } =
    useContactForm();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await submit();
  };

  return (
    <form
      className="glass-card rounded-[1.5rem] p-6 md:p-8"
      onSubmit={handleSubmit}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <ContactField
          error={errors.name}
          label="Name"
          onChange={(event) => updateValue("name", event.target.value)}
          placeholder="John Doe"
          required
          value={values.name}
        />
        <ContactField
          error={errors.email}
          label="Email"
          onChange={(event) => updateValue("email", event.target.value)}
          placeholder="john@example.com"
          required
          type="email"
          value={values.email}
        />
      </div>

      <div className="mt-5">
        <ContactField
          as="textarea"
          error={errors.message}
          label="Message"
          onChange={(event) => updateValue("message", event.target.value)}
          placeholder="Tell me about your project..."
          required
          rows={6}
          value={values.message}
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
