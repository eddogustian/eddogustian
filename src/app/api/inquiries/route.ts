import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const ALLOWED_ORIGINS = new Set([
  "https://eddogustian.github.io",
  "https://eddogustian.com",
  "https://www.eddogustian.com",
  "http://localhost:3000",
]);

function corsHeaders(origin: string | null): Record<string, string> {
  const allowOrigin =
    origin && ALLOWED_ORIGINS.has(origin)
      ? origin
      : "https://eddogustian.github.io";
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
}

const inquirySchema = z.object({
  name: z.string().trim().min(2, "Nama minimal 2 karakter").max(120),
  email: z.string().trim().email("Format email tidak valid").max(160),
  company: z.string().trim().max(160).optional().or(z.literal("")),
  topic: z.string().trim().min(1).max(80),
  packageSlug: z.string().trim().max(80).optional().or(z.literal("")),
  budget: z.string().trim().max(80).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Pesan minimal 10 karakter").max(3000),
  locale: z.enum(["id", "en"]).default("id"),
});

export async function OPTIONS(request: Request) {
  const origin = request.headers.get("origin");
  return new NextResponse(null, { status: 204, headers: corsHeaders(origin) });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const headers = corsHeaders(origin);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400, headers }
    );
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? "Input tidak valid";
    return NextResponse.json(
      { ok: false, message: firstIssue },
      { status: 400, headers }
    );
  }

  const data = parsed.data;

  try {
    const created = await prisma.inquiryLead.create({
      data: {
        name: data.name,
        email: data.email,
        company: data.company || null,
        topic: data.topic,
        packageSlug: data.packageSlug || null,
        budget: data.budget || null,
        message: data.message,
        locale: data.locale,
        status: "NEW",
      },
    });

    const apiKey = process.env.RESEND_API_KEY?.trim();
    const fromEmail =
      process.env.NOTIFICATION_FROM_EMAIL ??
      "Portfolio Intake <onboarding@resend.dev>";
    const toEmail = process.env.NOTIFICATION_TO_EMAIL;

    if (apiKey && apiKey !== "re_placeholder_key" && toEmail) {
      try {
        const resend = new Resend(apiKey);
        await resend.emails.send({
          from: fromEmail,
          to: toEmail,
          replyTo: data.email,
          subject: `[Portfolio Inquiry] ${data.topic} — ${data.name}`,
          text: [
            `Nama: ${data.name}`,
            `Email: ${data.email}`,
            `Perusahaan: ${data.company || "-"}`,
            `Topik: ${data.topic}`,
            `Paket: ${data.packageSlug || "-"}`,
            `Budget: ${data.budget || "-"}`,
            `Bahasa: ${data.locale}`,
            `Origin: ${origin || "direct"}`,
            "",
            "Pesan:",
            data.message,
          ].join("\n"),
        });
      } catch (emailErr) {
        console.warn("[Resend] Failed to send notification email:", emailErr);
      }
    }

    revalidatePath("/admin");

    return NextResponse.json(
      {
        ok: true,
        message:
          data.locale === "id"
            ? "Terima kasih! Pesan Anda tersimpan dan akan dibalas dalam 24 jam."
            : "Thank you! Your inquiry has been saved and will be answered within 24h.",
        data: { id: created.id },
      },
      { status: 201, headers }
    );
  } catch (err) {
    console.error("[POST /api/inquiries]", err);
    return NextResponse.json(
      {
        ok: false,
        message:
          data.locale === "id"
            ? "Gagal menyimpan pesan. Silakan kirim langsung via email."
            : "Failed to save inquiry. Please reach out directly via email.",
      },
      { status: 500, headers }
    );
  }
}
