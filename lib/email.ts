import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

export type EnquiryType =
  | "BOOKING_REQUEST"
  | "LOST_ITEM"
  | "EXPERIENCE"
  | "BUY_INTEREST"
  | "REPAIR"
  | "GENERAL";

interface EnquiryEmailData {
  type: EnquiryType;
  name: string;
  email: string;
  phone?: string;
  message: string;
  detectorSlug?: string;
  modelInterest?: string;
  extra?: Record<string, string>;
}

const SUBJECT_PREFIX: Record<EnquiryType, string> = {
  BOOKING_REQUEST: "Booking Request",
  LOST_ITEM: "Lost Item Enquiry",
  EXPERIENCE: "Experience Enquiry",
  BUY_INTEREST: "Buy Interest",
  REPAIR: "Repair Enquiry",
  GENERAL: "General Enquiry",
};

export async function sendEnquiryEmail(data: EnquiryEmailData) {
  const subject = `${SUBJECT_PREFIX[data.type]}: ${data.name}`;
  const body = formatEmailBody(data);

  if (!resend) {
    console.log("=== ENQUIRY (no Resend API key) ===");
    console.log(`Subject: ${subject}`);
    console.log(body);
    console.log("===================================");
    return { success: true, mode: "console" as const };
  }

  const result = await resend.emails.send({
    from: process.env.FROM_EMAIL || "enquiry@metaldetectorhire.com.au",
    to: process.env.OWNER_EMAIL || "hello@metaldetectorhire.com.au",
    replyTo: data.email,
    subject,
    text: body,
  });

  return { success: true, mode: "email" as const, id: result.data?.id };
}

function formatEmailBody(data: EnquiryEmailData): string {
  const lines = [
    `Type: ${data.type}`,
    `Name: ${data.name}`,
    `Email: ${data.email}`,
  ];

  if (data.phone) lines.push(`Phone: ${data.phone}`);
  if (data.detectorSlug) lines.push(`Detector: ${data.detectorSlug}`);
  if (data.modelInterest) lines.push(`Model Interest: ${data.modelInterest}`);

  if (data.extra) {
    for (const [key, value] of Object.entries(data.extra)) {
      if (value) lines.push(`${key}: ${value}`);
    }
  }

  lines.push("", "Message:", data.message);

  return lines.join("\n");
}
