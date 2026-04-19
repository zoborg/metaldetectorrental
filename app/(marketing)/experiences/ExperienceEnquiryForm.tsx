"use client";

import { useState, type FormEvent } from "react";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

const experienceOptions = [
  { value: "kids-birthday", label: "Kids birthday treasure hunt" },
  { value: "family", label: "Family treasure hunt" },
  { value: "corporate", label: "Corporate team event" },
  { value: "other", label: "Something else" },
];

type Props = {
  defaultExperience?: string;
};

export default function ExperienceEnquiryForm({
  defaultExperience = "",
}: Props) {
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "EXPERIENCE",
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          message: data.get("notes") || "Experience enquiry",
          extra: {
            "Experience type": data.get("experience") as string,
            "Preferred date": data.get("date") as string,
            "Group size": data.get("group-size") as string,
            "Location": data.get("location") as string,
          },
        }),
      });

      if (!res.ok) throw new Error("Failed to submit");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <Card bg="bg-bush-600/10" className="text-center py-12">
        <h3 className="font-display text-2xl font-bold text-earth-900 mb-2">
          Got it. We&apos;ll be in touch.
        </h3>
        <p className="text-earth-700">
          We&apos;ll get back to you within 24 hours to sort out the details.
        </p>
      </Card>
    );
  }

  return (
    <Card>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            label="Your name"
            name="name"
            required
            placeholder="Jane Smith"
          />
          <Input
            label="Email"
            name="email"
            type="email"
            required
            placeholder="jane@example.com"
          />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            label="Phone"
            name="phone"
            type="tel"
            placeholder="0400 000 000"
          />
          <Select
            label="Experience type"
            name="experience"
            options={experienceOptions}
            placeholder="Pick one..."
            required
            defaultValue={defaultExperience}
          />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <Input label="Preferred date" name="date" type="date" />
          <Input
            label="Group size"
            name="group-size"
            type="number"
            min={1}
            placeholder="e.g. 12"
          />
        </div>
        <Input
          label="Location (if not Freshwater Beach)"
          name="location"
          placeholder="e.g. Manly Beach, a park in Dee Why"
        />
        <Textarea
          label="Anything else we should know?"
          name="notes"
          placeholder="Ages of kids, dietary needs for catering, accessibility requirements..."
        />
        {status === "error" && (
          <p className="text-sm text-alert-600">
            Something went wrong. Give us a call if this keeps happening.
          </p>
        )}
        <Button type="submit" disabled={status === "submitting"} size="lg">
          {status === "submitting" ? "Sending..." : "Send enquiry"}
        </Button>
      </form>
    </Card>
  );
}
