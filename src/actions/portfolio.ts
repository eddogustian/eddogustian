"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { Resend } from "resend";
import { z } from "zod";
import { auth, signIn, signOut } from "@/auth";
import { prisma } from "@/lib/prisma";
import type {
  CaseStudyData,
  ConsultationPackageData,
  LeadStatusType,
  ProductItemData,
  ResumeEducationData,
  ResumeExperienceData,
  SiteConfigData,
} from "@/types/portfolio";

const PUBLIC_PATHS = [
  "/",
  "/products",
  "/konsultasi",
  "/resume",
  "/contact",
  "/privacy",
  "/terms",
  "/en",
  "/en/products",
  "/en/konsultasi",
  "/en/resume",
  "/en/contact",
  "/en/privacy",
  "/en/terms",
];

function revalidatePortfolioCache() {
  revalidateTag("portfolio-content", { expire: 0 });
  for (const p of PUBLIC_PATHS) {
    revalidatePath(p);
  }
  revalidatePath("/admin");
}

async function requireAdminSession() {
  const session = await auth();
  if (!session?.user?.isAdmin) {
    throw new Error("Unauthorized: Admin access required.");
  }
  return session;
}

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey || apiKey === "re_placeholder_key") {
    return null;
  }
  return new Resend(apiKey);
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

export type ActionResult<T = undefined> = {
  ok: boolean;
  message: string;
  data?: T;
};

export async function submitInquiryLeadAction(
  input: z.infer<typeof inquirySchema>
): Promise<ActionResult<{ id: string }>> {
  const parsed = inquirySchema.safeParse(input);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? "Input tidak valid";
    return { ok: false, message: firstIssue };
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

    const resend = getResendClient();
    const fromEmail =
      process.env.NOTIFICATION_FROM_EMAIL ??
      "Portfolio Intake <onboarding@resend.dev>";
    const toEmail = process.env.NOTIFICATION_TO_EMAIL;

    if (resend && toEmail) {
      try {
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

    return {
      ok: true,
      message:
        data.locale === "id"
          ? "Terima kasih! Pesan Anda tersimpan dan akan dibalas dalam 24 jam."
          : "Thank you! Your inquiry has been saved and will be answered within 24h.",
      data: { id: created.id },
    };
  } catch (err) {
    console.error("[submitInquiryLeadAction]", err);
    return {
      ok: false,
      message:
        data.locale === "id"
          ? "Gagal menyimpan pesan. Silakan kirim langsung via email."
          : "Failed to save inquiry. Please reach out directly via email.",
    };
  }
}

export async function updateSiteConfigAction(
  payload: SiteConfigData
): Promise<ActionResult> {
  try {
    await requireAdminSession();

    const data = {
      brandName: payload.brandName,
      heroFirstName: payload.heroFirstName,
      heroLastName: payload.heroLastName,
      role: payload.role,
      availabilityText: payload.availabilityText,
      isAvailable: payload.isAvailable,
      bio: payload.bio,
      metrics: payload.metrics as object,
      coreStack: payload.coreStack,
      domains: payload.domains as object[],
      introParagraphs: payload.introParagraphs as object[],
      sectionHeaders: payload.sectionHeaders as object,
      consultationPageContent: payload.consultationPageContent as object,
      openSourceData: payload.openSourceData as object,
      technicalSkills: payload.technicalSkills as object[],
      resumeSummary: payload.resumeSummary as object,
      resumeNotableProjects: payload.resumeNotableProjects as object[],
      resumePdfUrl: payload.resumePdfUrl,
      privacyContent: payload.privacyContent as object,
      termsContent: payload.termsContent as object,
      navLinks: payload.navLinks as object[],
      socials: payload.socials as object[],
      contactEmail: payload.contactEmail,
      responseTimeBadge: payload.responseTimeBadge,
      collaborationTitle: payload.collaborationTitle,
      collaborationDesc: payload.collaborationDesc,
      floatingPillText: payload.floatingPillText,
      footerCopyright: payload.footerCopyright,
      footerLinks: payload.footerLinks as object[],
      releaseVersion: payload.releaseVersion,
      locationText: payload.locationText as object,
    };

    await prisma.siteConfig.upsert({
      where: { id: "default" },
      update: data,
      create: { id: "default", ...data },
    });

    revalidatePortfolioCache();
    return {
      ok: true,
      message: "Konfigurasi situs berhasil disimpan & dipublikasikan.",
    };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Gagal menyimpan SiteConfig.",
    };
  }
}

export async function upsertProductItemAction(
  item: Omit<ProductItemData, "id"> & { id?: string }
): Promise<ActionResult<ProductItemData>> {
  try {
    await requireAdminSession();

    const data = {
      slug: item.slug.trim(),
      category: item.category,
      monogram: item.monogram.trim().slice(0, 3).toUpperCase(),
      iconName: item.iconName || null,
      title: item.title,
      badge: item.badge ?? undefined,
      shortDesc: item.shortDesc,
      fullDesc: item.fullDesc,
      features: item.features,
      stack: item.stack,
      priceLabel: item.priceLabel ?? undefined,
      externalUrl: item.externalUrl || null,
      ctaLabel: item.ctaLabel ?? undefined,
      isFeatured: Boolean(item.isFeatured),
      sortOrder: Number(item.sortOrder) || 0,
      isPublished: Boolean(item.isPublished),
    };

    const saved = item.id
      ? await prisma.productItem.update({
          where: { id: item.id },
          data,
        })
      : await prisma.productItem.create({ data });

    revalidatePortfolioCache();

    return {
      ok: true,
      message: "Item produk berhasil disimpan.",
      data: {
        ...item,
        id: saved.id,
      },
    };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Gagal menyimpan produk.",
    };
  }
}

export async function deleteProductItemAction(id: string): Promise<ActionResult> {
  try {
    await requireAdminSession();
    await prisma.productItem.delete({ where: { id } });
    revalidatePortfolioCache();
    return { ok: true, message: "Item produk berhasil dihapus." };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Gagal menghapus produk.",
    };
  }
}

export async function upsertCaseStudyAction(
  cs: Omit<CaseStudyData, "id"> & { id?: string }
): Promise<ActionResult<CaseStudyData>> {
  try {
    await requireAdminSession();

    const data = {
      slug: cs.slug.trim(),
      clientName: cs.clientName.trim(),
      year: cs.year.trim(),
      title: cs.title,
      summary: cs.summary,
      context: cs.context,
      decisions: cs.decisions,
      execution: cs.execution,
      results: cs.results,
      metrics: cs.metrics as object[],
      stack: cs.stack,
      liveUrl: cs.liveUrl || null,
      sortOrder: Number(cs.sortOrder) || 0,
      isPublished: Boolean(cs.isPublished),
    };

    const saved = cs.id
      ? await prisma.caseStudy.update({
          where: { id: cs.id },
          data,
        })
      : await prisma.caseStudy.create({ data });

    revalidatePortfolioCache();

    return {
      ok: true,
      message: "Studi kasus berhasil disimpan.",
      data: {
        ...cs,
        id: saved.id,
      },
    };
  } catch (err) {
    return {
      ok: false,
      message:
        err instanceof Error ? err.message : "Gagal menyimpan studi kasus.",
    };
  }
}

export async function deleteCaseStudyAction(id: string): Promise<ActionResult> {
  try {
    await requireAdminSession();
    await prisma.caseStudy.delete({ where: { id } });
    revalidatePortfolioCache();
    return { ok: true, message: "Studi kasus berhasil dihapus." };
  } catch (err) {
    return {
      ok: false,
      message:
        err instanceof Error ? err.message : "Gagal menghapus studi kasus.",
    };
  }
}

export async function upsertConsultationPackageAction(
  pkg: Omit<ConsultationPackageData, "id"> & { id?: string }
): Promise<ActionResult<ConsultationPackageData>> {
  try {
    await requireAdminSession();

    const data = {
      slug: pkg.slug.trim(),
      title: pkg.title,
      durationLabel: pkg.durationLabel,
      sessionsLabel: pkg.sessionsLabel,
      minutes: Number(pkg.minutes) || 60,
      priceLabel: pkg.priceLabel,
      description: pkg.description ?? undefined,
      perks: pkg.perks,
      isPopular: Boolean(pkg.isPopular),
      sortOrder: Number(pkg.sortOrder) || 0,
      isPublished: Boolean(pkg.isPublished),
    };

    const saved = pkg.id
      ? await prisma.consultationPackage.update({
          where: { id: pkg.id },
          data,
        })
      : await prisma.consultationPackage.create({ data });

    revalidatePortfolioCache();

    return {
      ok: true,
      message: "Paket konsultasi berhasil disimpan.",
      data: {
        ...pkg,
        id: saved.id,
      },
    };
  } catch (err) {
    return {
      ok: false,
      message:
        err instanceof Error ? err.message : "Gagal menyimpan paket konsultasi.",
    };
  }
}

export async function deleteConsultationPackageAction(
  id: string
): Promise<ActionResult> {
  try {
    await requireAdminSession();
    await prisma.consultationPackage.delete({ where: { id } });
    revalidatePortfolioCache();
    return { ok: true, message: "Paket konsultasi berhasil dihapus." };
  } catch (err) {
    return {
      ok: false,
      message:
        err instanceof Error ? err.message : "Gagal menghapus paket konsultasi.",
    };
  }
}

export async function upsertResumeExperienceAction(
  exp: Omit<ResumeExperienceData, "id"> & { id?: string }
): Promise<ActionResult<ResumeExperienceData>> {
  try {
    await requireAdminSession();

    const data = {
      role: exp.role,
      company: exp.company.trim(),
      employmentType: exp.employmentType,
      location: exp.location.trim(),
      period: exp.period,
      description: exp.description,
      techStack: exp.techStack,
      sortOrder: Number(exp.sortOrder) || 0,
      isVisible: Boolean(exp.isVisible),
    };

    const saved = exp.id
      ? await prisma.resumeExperience.update({
          where: { id: exp.id },
          data,
        })
      : await prisma.resumeExperience.create({ data });

    revalidatePortfolioCache();

    return {
      ok: true,
      message: "Pengalaman kerja berhasil disimpan.",
      data: {
        ...exp,
        id: saved.id,
      },
    };
  } catch (err) {
    return {
      ok: false,
      message:
        err instanceof Error ? err.message : "Gagal menyimpan pengalaman kerja.",
    };
  }
}

export async function deleteResumeExperienceAction(
  id: string
): Promise<ActionResult> {
  try {
    await requireAdminSession();
    await prisma.resumeExperience.delete({ where: { id } });
    revalidatePortfolioCache();
    return { ok: true, message: "Pengalaman kerja dihapus." };
  } catch (err) {
    return {
      ok: false,
      message:
        err instanceof Error ? err.message : "Gagal menghapus pengalaman kerja.",
    };
  }
}

export async function upsertResumeEducationAction(
  edu: Omit<ResumeEducationData, "id"> & { id?: string }
): Promise<ActionResult<ResumeEducationData>> {
  try {
    await requireAdminSession();

    const data = {
      degree: edu.degree,
      institution: edu.institution.trim(),
      period: edu.period.trim(),
      note: edu.note ?? undefined,
      sortOrder: Number(edu.sortOrder) || 0,
    };

    const saved = edu.id
      ? await prisma.resumeEducation.update({
          where: { id: edu.id },
          data,
        })
      : await prisma.resumeEducation.create({ data });

    revalidatePortfolioCache();

    return {
      ok: true,
      message: "Pendidikan berhasil disimpan.",
      data: {
        ...edu,
        id: saved.id,
      },
    };
  } catch (err) {
    return {
      ok: false,
      message:
        err instanceof Error ? err.message : "Gagal menyimpan pendidikan.",
    };
  }
}

export async function deleteResumeEducationAction(
  id: string
): Promise<ActionResult> {
  try {
    await requireAdminSession();
    await prisma.resumeEducation.delete({ where: { id } });
    revalidatePortfolioCache();
    return { ok: true, message: "Pendidikan dihapus." };
  } catch (err) {
    return {
      ok: false,
      message:
        err instanceof Error ? err.message : "Gagal menghapus pendidikan.",
    };
  }
}

export async function updateInquiryLeadAction(input: {
  id: string;
  status: LeadStatusType;
  adminNotes?: string;
}): Promise<ActionResult> {
  try {
    await requireAdminSession();

    await prisma.inquiryLead.update({
      where: { id: input.id },
      data: {
        status: input.status,
        adminNotes: input.adminNotes ?? undefined,
      },
    });

    revalidatePath("/admin");
    return { ok: true, message: "Status lead diperbarui." };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Gagal update lead.",
    };
  }
}

export async function replyInquiryLeadAction(input: {
  id: string;
  toEmail: string;
  subject: string;
  replyBody: string;
}): Promise<ActionResult> {
  try {
    await requireAdminSession();

    const resend = getResendClient();
    const fromEmail =
      process.env.NOTIFICATION_FROM_EMAIL ??
      "Eddo Gustian <onboarding@resend.dev>";

    if (!resend) {
      return {
        ok: false,
        message:
          "RESEND_API_KEY masih placeholder. Isi API key Resend di .env.local untuk mengirim balasan email langsung.",
      };
    }

    await resend.emails.send({
      from: fromEmail,
      to: input.toEmail,
      subject: input.subject,
      text: input.replyBody,
    });

    await prisma.inquiryLead.update({
      where: { id: input.id },
      data: {
        status: "CONTACTED",
        adminNotes: `[Email sent ${new Date().toISOString()}]\n${input.replyBody}`,
      },
    });

    revalidatePath("/admin");
    return { ok: true, message: `Balasan terkirim ke ${input.toEmail}.` };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Gagal mengirim balasan.",
    };
  }
}

export async function deleteInquiryLeadAction(id: string): Promise<ActionResult> {
  try {
    await requireAdminSession();
    await prisma.inquiryLead.delete({ where: { id } });
    revalidatePath("/admin");
    return { ok: true, message: "Lead dihapus." };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Gagal menghapus lead.",
    };
  }
}

export async function signInWithGitHubAction() {
  await signIn("github", { redirectTo: "/admin" });
}

export async function signOutAdminAction() {
  await signOut({ redirectTo: "/" });
}
