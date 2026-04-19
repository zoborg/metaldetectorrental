"use client";

import { useState, type FormEvent } from "react";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";

const SUBJECT_OPTIONS = [
  { value: "Rental", label: "Rental" },
  { value: "Lost item", label: "Lost item" },
  { value: "Experience", label: "Experience" },
  { value: "Buying a detector", label: "Buying a detector" },
  { value: "Repair", label: "Repair" },
  { value: "General", label: "General" },
];

const SUBJECT_TO_TYPE: Record<string, string> = {
  Rental: "BOOKING_REQUEST",
  "Lost item": "LOST_ITEM",
  Experience: "EXPERIENCE",
  "Buying a detector": "BUY_INTEREST",
  Repair: "REPAIR",
  General: "GENERAL",
};

type FormStatus = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);

    const subject = data.get("subject") as string;

    const payload = {
      type: SUBJECT_TO_TYPE[subject] || "GENERAL",
      name: data.get("name") as string,
      email: data.get("email") as string,
      phone: (data.get("phone") as string) || undefined,
      message: data.get("message") as string,
    };

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error || "Something went wrong. Try again.");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong. Try again."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-lg border border-bush-600/30 bg-bush-600/5 p-8 text-center">
        <h3 className="font-display text-xl font-semibold text-earth-900 mb-2">
          Message sent
        </h3>
        <p className="text-earth-700">
          Thanks for getting in touch. I&apos;ll get back to you as soon as I
          can — usually within a few hours.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-4 text-sm text-bush-600 hover:text-bush-700 underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Input label="Name" name="name" required autoComplete="name" />
      <Input
        label="Email"
        name="email"
        type="email"
        required
        autoComplete="email"
      />
      <Input
        label="Phone (optional)"
        name="phone"
        type="tel"
        autoComplete="tel"
      />
      <Select
        label="What's it about?"
        name="subject"
        options={SUBJECT_OPTIONS}
        placeholder="Choose one..."
        required
        defaultValue=""
      />
      <Textarea
        label="Message"
        name="message"
        required
        rows={5}
        placeholder="Tell me what you need..."
      />

      {status === "error" && (
        <p className="text-sm text-alert-600">{errorMessage}</p>
      )}

      <Button type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Sending..." : "Send message"}
      </Button>
    </form>
  );
}
