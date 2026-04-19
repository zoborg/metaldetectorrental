"use client";

import { useState, type FormEvent } from "react";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";

const MODEL_OPTIONS = [
  { value: "GPZ 8000", label: "Minelab GPZ 8000" },
  { value: "Manticore", label: "Minelab Manticore" },
  { value: "Equinox upgrade", label: "Higher-end Equinox variant" },
  { value: "Gold Monster upgrade", label: "Gold Monster upgrade" },
  { value: "Not sure", label: "Not sure yet" },
];

const USE_OPTIONS = [
  { value: "Gold prospecting", label: "Gold prospecting" },
  { value: "Beach/jewellery", label: "Beach & jewellery hunting" },
  { value: "Both", label: "Both" },
  { value: "Professional recovery", label: "Professional recovery" },
];

type BuyEnquiryFormProps = {
  modelInterest?: string;
};

export default function BuyEnquiryForm({ modelInterest }: BuyEnquiryFormProps) {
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
          type: "BUY_INTEREST",
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          modelInterest: data.get("modelInterest"),
          intendedUse: data.get("intendedUse"),
          budget: data.get("budget"),
          timeline: data.get("timeline"),
          message: data.get("message"),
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
          Got it. We&apos;ll be in touch.
        </h3>
        <p className="mt-3 text-earth-700">
          We&apos;ll have a look at what you&apos;ve sent and get back to you
          within a day or two. No sales pitch — just honest advice.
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
        <Select
          label="Model you're interested in"
          name="modelInterest"
          options={MODEL_OPTIONS}
          placeholder="Pick a model"
          defaultValue={modelInterest || ""}
        />
        <Select
          label="Intended use"
          name="intendedUse"
          options={USE_OPTIONS}
          placeholder="What will you use it for?"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Input label="Budget (optional)" name="budget" placeholder="e.g. $3k–$5k" />
        <Input label="Timeline (optional)" name="timeline" placeholder="e.g. next month" />
      </div>

      <Textarea
        label="Message"
        name="message"
        required
        placeholder="Tell us what you're thinking. No wrong answers."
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
