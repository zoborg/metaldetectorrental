"use client";

import { useState, type FormEvent } from "react";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { BUSINESS } from "@/lib/config";

type RequestToBookFormProps = {
  detectorSlug?: string;
  detectorName?: string;
};

type FormStatus = "idle" | "loading" | "success" | "error";

export default function RequestToBookForm({
  detectorSlug,
  detectorName,
}: RequestToBookFormProps) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);

    const pickupDate = data.get("pickupDate") as string;
    const returnDate = data.get("returnDate") as string;
    const notes = data.get("notes") as string;

    const messageParts = [
      `Pickup: ${pickupDate}`,
      `Return: ${returnDate}`,
      notes ? `Notes: ${notes}` : "",
    ].filter(Boolean);

    const body = {
      type: "BOOKING_REQUEST",
      name: data.get("name") as string,
      email: data.get("email") as string,
      phone: data.get("phone") as string,
      message: messageParts.join("\n"),
      detectorSlug: detectorSlug || undefined,
      extra: {
        pickupDate,
        returnDate,
      },
    };

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const json = await res.json().catch(() => null);
        throw new Error(json?.error || "Something went wrong");
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong. Try again."
      );
    }
  }

  if (status === "success") {
    return (
      <Card bg="bg-bush-600/5" className="border-bush-600/20">
        <div className="text-center py-8">
          <h3 className="font-display text-2xl font-bold text-bush-700">
            Booking request sent
          </h3>
          <p className="mt-3 text-earth-700">
            We&apos;ll get back to you within a few hours to confirm
            availability. Check your email.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <h3 className="font-display text-2xl font-bold text-earth-900">
        Request a booking
      </h3>
      {detectorName && (
        <p className="mt-1 text-sm font-semibold text-earth-700">
          Booking: {detectorName}
        </p>
      )}
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <Input label="Name" name="name" required autoComplete="name" />
        <Input
          label="Email"
          name="email"
          type="email"
          required
          autoComplete="email"
        />
        <Input
          label="Phone"
          name="phone"
          type="tel"
          required
          autoComplete="tel"
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Pickup date" name="pickupDate" type="date" required />
          <Input label="Return date" name="returnDate" type="date" required />
        </div>
        <Textarea
          label="Anything we should know?"
          name="notes"
          rows={3}
          placeholder="First time? Planning to detect somewhere specific? Let us know."
        />

        {status === "error" && (
          <p className="text-sm text-alert-600">{errorMessage}</p>
        )}

        <Button type="submit" size="lg" disabled={status === "loading"}>
          {status === "loading" ? "Sending..." : "Request booking"}
        </Button>

        <p className="text-xs text-earth-700/60">
          We&apos;ll reply within a few hours to confirm availability. No
          payment taken yet — deposit is collected at pickup.
        </p>
        <p className="mt-3 text-sm text-earth-700">
          Prefer to call? Ring{" "}
          <a
            href={`tel:${BUSINESS.phoneInternational}`}
            className="font-semibold text-surf-600 underline underline-offset-2 hover:text-surf-700"
          >
            {BUSINESS.phone}
          </a>
        </p>
      </form>
    </Card>
  );
}
