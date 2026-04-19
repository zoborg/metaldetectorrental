import { NextResponse } from "next/server";
import { sendEnquiryEmail, type EnquiryType } from "@/lib/email";

const VALID_TYPES: EnquiryType[] = [
  "BOOKING_REQUEST",
  "LOST_ITEM",
  "EXPERIENCE",
  "BUY_INTEREST",
  "REPAIR",
  "GENERAL",
];

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { type, name, email, message } = body;

    if (!type || !VALID_TYPES.includes(type)) {
      return NextResponse.json(
        { error: "Invalid enquiry type" },
        { status: 400 }
      );
    }

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required" },
        { status: 400 }
      );
    }

    const result = await sendEnquiryEmail({
      type,
      name,
      email,
      phone: body.phone,
      message,
      detectorSlug: body.detectorSlug,
      modelInterest: body.modelInterest,
      extra: body.extra,
    });

    return NextResponse.json({ success: true, mode: result.mode });
  } catch (error) {
    console.error("Enquiry submission error:", error);
    return NextResponse.json(
      { error: "Failed to send enquiry" },
      { status: 500 }
    );
  }
}
