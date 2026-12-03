"use server";

import crypto from "node:crypto";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  isAdminAuthenticated,
  isAdminConfigured,
  verifyAdminCredentials,
} from "@/lib/admin-auth";
import { updatePortfolioData } from "@/lib/portfolio-store";
import type { Project, ProjectLink } from "@/data/projects";
import type { SkillGroupId } from "@/data/skills";

export interface AdminActionState {
  status: "idle" | "success" | "error";
  message?: string;
}

function revalidateAll() {
  revalidatePath("/", "layout");
  revalidatePath("/admin");
}

async function requireAdmin(): Promise<void> {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    throw new Error("دسترسی غیرمجاز: لطفاً وارد پنل ادمین شوید.");
  }
}

function parseCsvList(raw: string): string[] {
  return raw
    .split(/[,،\n]/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export async function loginAdminAction(
  _prev: AdminActionState,
  formData: FormData
): Promise<AdminActionState> {
  if (!isAdminConfigured()) {
    return {
      status: "error",
      message:
        "متغیر ADMIN_PASSWORD در فایل محیطی (.env.local) تنظیم نشده است.",
    };
  }

  const username = String(formData.get("username") ?? "");
  const password = String(formData.get("password") ?? "");
  if (!verifyAdminCredentials(username, password)) {
    return {
      status: "error",
      message: "نام کاربری یا رمز عبور نادرست است.",
    };
  }

  const token = createSessionToken();
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 7 * 24 * 60 * 60,
  });

  redirect("/admin");
}

export async function logoutAdminAction(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE_NAME);
  redirect("/admin/login");
}

const projectSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2, "اسلاگ پروژه باید حداقل ۲ کاراکتر انگلیسی باشد.")
    .regex(/^[a-z0-9-]+$/, "اسلاگ فقط می‌تواند شامل حروف کوچک، عدد و خط تیره باشد."),
  title: z.string().trim().min(2, "عنوان پروژه الزامی است."),
  subtitle: z.string().trim().min(2, "زیرعنوان پروژه الزامی است."),
  summary: z.string().trim().min(10, "خلاصه پروژه باید حداقل ۱۰ کاراکتر باشد."),
  year: z.string().trim().min(2, "سال اجرا الزامی است."),
  role: z.string().trim().min(2, "نقش شما در پروژه الزامی است."),
  problem: z.string().trim().min(10, "توضیح مسئله باید حداقل ۱۰ کاراکتر باشد."),
  architecture: z.string().trim().min(10, "توضیح معماری باید حداقل ۱۰ کاراکتر باشد."),
  techStack: z.string().trim().min(1, "حداقل یک فناوری وارد کنید."),
  highlights: z.string().trim().optional(),
  githubUrl: z.string().trim().optional(),
  liveUrl: z.string().trim().optional(),
  isFlagship: z.boolean().optional(),
  originalSlug: z.string().trim().optional(),
  promoteSlotId: z.string().trim().optional(),
});

export async function upsertProjectAction(
  _prev: AdminActionState,
  formData: FormData
): Promise<AdminActionState> {
  try {
    await requireAdmin();
  } catch (err) {
    return { status: "error", message: (err as Error).message };
  }

  const parsed = projectSchema.safeParse({
    slug: formData.get("slug") ?? "",
    title: formData.get("title") ?? "",
    subtitle: formData.get("subtitle") ?? "",
    summary: formData.get("summary") ?? "",
    year: formData.get("year") ?? "",
    role: formData.get("role") ?? "",
    problem: formData.get("problem") ?? "",
    architecture: formData.get("architecture") ?? "",
    techStack: formData.get("techStack") ?? "",
    highlights: formData.get("highlights") ?? "",
    githubUrl: formData.get("githubUrl") ?? "",
    liveUrl: formData.get("liveUrl") ?? "",
    isFlagship: formData.get("isFlagship") === "on",
    originalSlug: formData.get("originalSlug") ?? "",
    promoteSlotId: formData.get("promoteSlotId") ?? "",
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "اطلاعات پروژه نامعتبر است.",
    };
  }

  const d = parsed.data;
  const links: ProjectLink[] = [];
  if (d.liveUrl) {
    links.push({ label: "مشاهده نسخه زنده", href: d.liveUrl, kind: "live" });
  }
  if (d.githubUrl) {
    links.push({ label: "سورس کد در گیت‌هاب", href: d.githubUrl, kind: "github" });
  }

  const project: Project = {
    slug: d.slug,
    title: d.title,
    subtitle: d.subtitle,
    summary: d.summary,
    isFlagship: d.isFlagship,
    year: d.year,
    role: d.role,
    techStack: parseCsvList(d.techStack),
    problem: d.problem,
    architecture: d.architecture,
    highlights: d.highlights
      ? d.highlights
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean)
      : [],
    links,
  };

  await updatePortfolioData((current) => {
    const targetSlug = d.originalSlug || d.slug;
    const exists = current.projects.some((p) => p.slug === targetSlug);
    const nextProjects = exists
      ? current.projects.map((p) => (p.slug === targetSlug ? project : p))
      : [...current.projects, project];

    const nextSlots = d.promoteSlotId
      ? current.upcomingSlots.filter((s) => s.id !== d.promoteSlotId)
      : current.upcomingSlots;

    return {
      ...current,
      projects: nextProjects,
      upcomingSlots: nextSlots,
    };
  });

  revalidateAll();
  return { status: "success", message: `پروژه «${d.title}» ذخیره شد.` };
}

export async function deleteProjectAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const slug = String(formData.get("slug") ?? "").trim();
  if (!slug) return;

  await updatePortfolioData((current) => ({
    ...current,
    projects: current.projects.filter((p) => p.slug !== slug),
  }));
  revalidateAll();
}

const slotSchema = z.object({
  title: z.string().trim().min(2, "عنوان اسلات الزامی است."),
  description: z.string().trim().min(5, "توضیح کوتاه اسلات الزامی است."),
  statusLabel: z.string().trim().min(2, "برچسب وضعیت الزامی است."),
  expectedStack: z.string().trim().min(1, "حداقل یک فناوری وارد کنید."),
});

export async function addUpcomingSlotAction(
  _prev: AdminActionState,
  formData: FormData
): Promise<AdminActionState> {
  try {
    await requireAdmin();
  } catch (err) {
    return { status: "error", message: (err as Error).message };
  }

  const parsed = slotSchema.safeParse({
    title: formData.get("title") ?? "",
    description: formData.get("description") ?? "",
    statusLabel: formData.get("statusLabel") ?? "به‌زودی",
    expectedStack: formData.get("expectedStack") ?? "",
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "اطلاعات اسلات نامعتبر است.",
    };
  }

  const d = parsed.data;
  await updatePortfolioData((current) => ({
    ...current,
    upcomingSlots: [
      ...current.upcomingSlots,
      {
        id: `slot-${crypto.randomUUID().slice(0, 8)}`,
        title: d.title,
        description: d.description,
        statusLabel: d.statusLabel,
        expectedStack: parseCsvList(d.expectedStack),
      },
    ],
  }));

  revalidateAll();
  return { status: "success", message: `اسلات «${d.title}» اضافه شد.` };
}

export async function deleteUpcomingSlotAction(
  formData: FormData
): Promise<void> {
  await requireAdmin();
  const id = String(formData.get("id") ?? "").trim();
  if (!id) return;

  await updatePortfolioData((current) => ({
    ...current,
    upcomingSlots: current.upcomingSlots.filter((s) => s.id !== id),
  }));
  revalidateAll();
}

const skillSchema = z.object({
  groupId: z.enum(["frontend", "languages", "workflow"]),
  name: z.string().trim().min(1, "نام مهارت الزامی است."),
  context: z.string().trim().min(5, "توضیح کاربرد مهارت الزامی است."),
});

export async function addSkillAction(
  _prev: AdminActionState,
  formData: FormData
): Promise<AdminActionState> {
  try {
    await requireAdmin();
  } catch (err) {
    return { status: "error", message: (err as Error).message };
  }

  const parsed = skillSchema.safeParse({
    groupId: formData.get("groupId") ?? "frontend",
    name: formData.get("name") ?? "",
    context: formData.get("context") ?? "",
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "اطلاعات مهارت نامعتبر است.",
    };
  }

  const { groupId, name, context } = parsed.data;
  await updatePortfolioData((current) => ({
    ...current,
    skillGroups: current.skillGroups.map((group) =>
      group.id === (groupId as SkillGroupId)
        ? { ...group, skills: [...group.skills, { name, context }] }
        : group
    ),
  }));

  revalidateAll();
  return { status: "success", message: `مهارت «${name}» اضافه شد.` };
}

export async function deleteSkillAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const groupId = String(formData.get("groupId") ?? "").trim();
  const name = String(formData.get("name") ?? "").trim();
  if (!groupId || !name) return;

  await updatePortfolioData((current) => ({
    ...current,
    skillGroups: current.skillGroups.map((group) =>
      group.id === groupId
        ? { ...group, skills: group.skills.filter((s) => s.name !== name) }
        : group
    ),
  }));
  revalidateAll();
}

const profileContactSchema = z.object({
  name: z.string().trim().min(2),
  englishName: z.string().trim().min(2),
  ageLabel: z.string().trim().min(1),
  role: z.string().trim().min(2),
  headline: z.string().trim().min(5),
  journeySummary: z.string().trim().min(10),
  focusSummary: z.string().trim().min(10),
  email: z.string().trim().email("نشانی ایمیل نامعتبر است."),
  githubValue: z.string().trim().min(1),
  githubHref: z.string().trim().url("نشانی گیت‌هاب معتبر نیست."),
  linkedinValue: z.string().trim().min(1),
  linkedinHref: z.string().trim().url("نشانی لینکدین معتبر نیست."),
  telegramValue: z.string().trim().min(1),
  telegramHref: z.string().trim().url("نشانی تلگرام معتبر نیست."),
});

export async function updateProfileAndContactAction(
  _prev: AdminActionState,
  formData: FormData
): Promise<AdminActionState> {
  try {
    await requireAdmin();
  } catch (err) {
    return { status: "error", message: (err as Error).message };
  }

  const parsed = profileContactSchema.safeParse({
    name: formData.get("name") ?? "",
    englishName: formData.get("englishName") ?? "",
    ageLabel: formData.get("ageLabel") ?? "",
    role: formData.get("role") ?? "",
    headline: formData.get("headline") ?? "",
    journeySummary: formData.get("journeySummary") ?? "",
    focusSummary: formData.get("focusSummary") ?? "",
    email: formData.get("email") ?? "",
    githubValue: formData.get("githubValue") ?? "",
    githubHref: formData.get("githubHref") ?? "",
    linkedinValue: formData.get("linkedinValue") ?? "",
    linkedinHref: formData.get("linkedinHref") ?? "",
    telegramValue: formData.get("telegramValue") ?? "",
    telegramHref: formData.get("telegramHref") ?? "",
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "اطلاعات پروفایل نامعتبر است.",
    };
  }

  const d = parsed.data;
  await updatePortfolioData((current) => ({
    ...current,
    profile: {
      ...current.profile,
      name: d.name,
      englishName: d.englishName,
      ageLabel: d.ageLabel,
      role: d.role,
      headline: d.headline,
      journey: { ...current.profile.journey, summary: d.journeySummary },
      focus: { ...current.profile.focus, summary: d.focusSummary },
    },
    contactChannels: [
      {
        id: "email",
        label: "ایمیل",
        value: d.email,
        href: `mailto:${d.email}`,
        isExternal: false,
      },
      {
        id: "github",
        label: "گیت‌هاب",
        value: d.githubValue,
        href: d.githubHref,
        isExternal: true,
      },
      {
        id: "linkedin",
        label: "لینکدین",
        value: d.linkedinValue,
        href: d.linkedinHref,
        isExternal: true,
      },
      {
        id: "telegram",
        label: "تلگرام",
        value: d.telegramValue,
        href: d.telegramHref,
        isExternal: true,
      },
    ],
  }));

  revalidateAll();
  return { status: "success", message: "اطلاعات پروفایل و راه‌های ارتباطی ذخیره شد." };
}

export async function deleteInquiryAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = String(formData.get("id") ?? "").trim();
  if (!id) return;

  await updatePortfolioData((current) => ({
    ...current,
    inquiries: current.inquiries.filter((inq) => inq.id !== id),
  }));
  revalidateAll();
}
