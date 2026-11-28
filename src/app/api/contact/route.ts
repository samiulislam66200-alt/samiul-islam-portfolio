import { NextResponse } from "next/server";
import { contactData } from "@/data";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const requestLog = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (requestLog.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(ip, recent);
    return true;
  }

  recent.push(now);
  requestLog.set(ip, recent);
  return false;
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object") {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }
    body = parsed as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  // Honeypot check: silently accept bot submissions without sending email
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      { error: "Too many messages sent. Please wait a few minutes and try again." },
      { status: 429 }
    );
  }

  const rawName = typeof body.name === "string" ? sanitizeHeaderValue(body.name) : "";
  const rawEmail =
    typeof body.email === "string" ? sanitizeHeaderValue(body.email) : "";
  const rawMessage = typeof body.message === "string" ? body.message.trim() : "";

  if (rawName.length < 2 || rawName.length > 100) {
    return NextResponse.json(
      { error: "Please enter a valid name (2 to 100 characters)." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(rawEmail) || rawEmail.length > 254) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (rawMessage.length < 5 || rawMessage.length > 5000) {
    return NextResponse.json(
      { error: "Message must be between 5 and 5000 characters." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || contactData.email;

  if (!apiKey || !toEmail) {
    console.error("Contact API misconfiguration: missing RESEND_API_KEY or recipient email.");
    return NextResponse.json(
      {
        error:
          "Email delivery is not configured yet. Please reach out directly via the email address listed.",
      },
      { status: 503 }
    );
  }

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: [toEmail],
        reply_to: rawEmail,
        subject: `Portfolio Inquiry from ${rawName}`,
        text: [
          "New message from your portfolio contact form",
          "",
          `Name: ${rawName}`,
          `Email: ${rawEmail}`,
          "",
          "Message:",
          rawMessage,
        ].join("\n"),
      }),
    });

    if (!resendResponse.ok) {
      const errorText = await resendResponse.text();
      console.error("Resend API error:", resendResponse.status, errorText);
      return NextResponse.json(
        {
          error:
            "Unable to send your message right now. Please try again later or email directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error("Failed to send contact email:", err);
    return NextResponse.json(
      {
        error:
          "A network error occurred while sending your message. Please try again.",
      },
      { status: 500 }
    );
  }
}
