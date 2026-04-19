"use client";

import { useState, type FormEvent } from "react";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";

const AGE_OPTIONS = [
  { value: "Under 1 year", label: "Under 1 year" },
  { value: "1-2 years", label: "1-2 years" },
  { value: "2-5 years", label: "2-5 years" },
  { value: "5+ years", label: "5+ years" },
  { value: "Not sure", label: "Not sure" },
];

export default function RepairEnquiryForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "REPAIR",
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          message: data.get("issue") || "Repair enquiry",
          extra: {
            "Detector model": data.get("model") as string,
            "How old": data.get("age") as string,
          },
        }),
      });

      if (!res.ok) throw new Error("Something went wrong. Please try again.");
      setStatus("success");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-lg bg-bush-600/10 border border-bush-600/20 p-8 text-center">
        <h3 className="font-display text-2xl font-bold text-earth-900">
          Got it. We&apos;ll have a look.
        </h3>
        <p className="mt-3 text-earth-700">
          We&apos;ll read through what you&apos;ve described and get back to
          you within a day or two with an honest assessment.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Input label="Name" name="name" required autoComplete="name" />
        <Input label="Email" name="email" type="email" required autoComplete="email" />
      </div>

      <Input label="Phone" name="phone" type="tel" required autoComplete="tel" />

      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Detector model"
          name="model"
          required
          placeholder="e.g. Minelab Equinox 800"
        />
        <Select
          label="How old is it?"
          name="age"
          options={AGE_OPTIONS}
          placeholder="Select age"
        />
      </div>

      <Textarea
        label="What's happening?"
        name="issue"
        required
        placeholder="Describe the problem. The more detail, the better — when it started, what you've tried, any weird behaviour."
      />

      {status === "error" && (
        <p className="text-sm text-alert-600">{errorMsg}</p>
      )}

      <Button type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Sending..." : "Send enquiry"}
      </Button>
    </form>
  );
}
