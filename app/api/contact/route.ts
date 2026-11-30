import { NextResponse } from "next/server";
import { Resend } from "resend";
import { escapeHtml, inquiryLabels, isValidEmail } from "@/lib/contact";

const CONTACT_EMAIL = process.env.CONTACT_EMAIL ?? "francisco.guerra.lourenco@gmail.com";
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL ?? "onboarding@resend.dev";
const FROM_NAME = process.env.RESEND_FROM_NAME ?? "Francisco Lourenço";
const SUBJECT_PREFIX = process.env.CONTACT_SUBJECT_PREFIX ?? "[franlou.co] Contact from";

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX = 5;

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() ?? "unknown";
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp;
  return "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry) return false;
  if (now >= entry.resetAt) {
    rateLimitMap.delete(ip);
    return false;
  }
  return entry.count >= RATE_LIMIT_MAX;
}

function recordRequest(ip: string): void {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return;
  }
  entry.count += 1;
}

export async function POST(request: Request) {
  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json(
      { error: "Email is not configured (RESEND_API_KEY missing)." },
      { status: 500 }
    );
  }
  const resend = new Resend(process.env.RESEND_API_KEY);

  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 }
    );
  }

  let body: { inquiryType?: string[]; name?: string; email?: string; message?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const message = body.message?.trim() ?? "";
  const labels = inquiryLabels(body.inquiryType);

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Name, email, and message are required." },
      { status: 400 }
    );
  }
  if (name.length > 200 || message.length > 5000 || !isValidEmail(email)) {
    return NextResponse.json(
      { error: "Please check the name, email, and message." },
      { status: 400 }
    );
  }

  recordRequest(ip);

  const inquiryLabel = labels.length > 0 ? labels.join(", ") : "Not specified";
  const safeName = escapeHtml(name);
  const html = `
    <p><strong>Inquiry type:</strong> ${escapeHtml(inquiryLabel)}</p>
    <p><strong>Name:</strong> ${safeName}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Message:</strong></p>
    <pre>${escapeHtml(message)}</pre>
  `;

  const from = FROM_NAME ? `"${FROM_NAME.replace(/"/g, "")}" <${FROM_EMAIL}>` : FROM_EMAIL;
  const replyTo = email;
  const subjectName = name.replace(/[\r\n"]/g, " ").slice(0, 200);

  const { data, error } = await resend.emails.send({
    from,
    to: CONTACT_EMAIL,
    replyTo,
    subject: `${SUBJECT_PREFIX}: ${subjectName}`,
    html,
  });

  if (error) {
    console.error("Resend error:", error);
    return NextResponse.json(
      { error: "Failed to send email." },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true, id: data?.id });
}

