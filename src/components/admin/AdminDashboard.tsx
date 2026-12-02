"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import {
  FolderKanban,
  Layers,
  UserCheck,
  Inbox,
  LogOut,
  ExternalLink,
  Trash2,
  Sparkles,
  Plus,
  Pencil,
} from "lucide-react";
import type { PortfolioData } from "@/lib/portfolio-store";
import type { Project, UpcomingSlot } from "@/data/projects";
import {
  addSkillAction,
  addUpcomingSlotAction,
  deleteInquiryAction,
  deleteProjectAction,
  deleteSkillAction,
  deleteUpcomingSlotAction,
  logoutAdminAction,
  updateProfileAndContactAction,
  upsertProjectAction,
  type AdminActionState,
} from "@/app/actions/admin";

type AdminTab = "projects" | "skills" | "profile" | "inquiries";

const INITIAL: AdminActionState = { status: "idle" };

const INPUT_CLASS =
  "w-full rounded-xl border border-white/10 bg-[#07070A] px-3.5 py-2 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-[#3B82F6]";

function ActionBanner({ state }: { state: AdminActionState }) {
  if (state.status === "idle" || !state.message) return null;
  const isOk = state.status === "success";
  return (
    <div
      role="status"
      className={`rounded-xl border px-3.5 py-2.5 text-xs ${
        isOk
          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
          : "border-rose-500/30 bg-rose-500/10 text-rose-300"
      }`}
    >
      {state.message}
    </div>
  );
}

export function AdminDashboard({ data }: { data: PortfolioData }) {
  const [tab, setTab] = useState<AdminTab>("projects");
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [promotingSlot, setPromotingSlot] = useState<UpcomingSlot | null>(null);

  const [projectState, projectAction, projectPending] = useActionState(
    upsertProjectAction,
    INITIAL
  );
  const [slotState, slotAction, slotPending] = useActionState(
    addUpcomingSlotAction,
    INITIAL
  );
  const [skillState, skillAction, skillPending] = useActionState(
    addSkillAction,
    INITIAL
  );
  const [profileState, profileAction, profilePending] = useActionState(
    updateProfileAndContactAction,
    INITIAL
  );

  const emailChannel = data.contactChannels.find((c) => c.id === "email");
  const githubChannel = data.contactChannels.find((c) => c.id === "github");
  const linkedinChannel = data.contactChannels.find((c) => c.id === "linkedin");
  const telegramChannel = data.contactChannels.find((c) => c.id === "telegram");

  const tabs: { id: AdminTab; label: string; icon: typeof FolderKanban }[] = [
    { id: "projects", label: "پروژه‌ها و اسلات‌ها", icon: FolderKanban },
    { id: "skills", label: "مهارت‌ها", icon: Layers },
    { id: "profile", label: "پروفایل و تماس", icon: UserCheck },
    {
      id: "inquiries",
      label: `پیام‌ها (${data.inquiries.length})`,
      icon: Inbox,
    },
  ];

  const activeFormKey = editingProject
    ? `edit-${editingProject.slug}`
    : promotingSlot
      ? `promote-${promotingSlot.id}`
      : "new-project";

  return (
    <div className="min-h-screen bg-[#07070A] text-[#F4F4F8]">
      <header className="border-b border-white/10 bg-[#0E0E14]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <h1 className="font-display text-lg font-bold text-white sm:text-xl">
              پنل مدیریت پورتفولیو
            </h1>
            <p className="text-xs text-zinc-400">
              {data.profile.name} — تغییرات بلافاصله در سایت اصلی اعمال می‌شوند
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-zinc-200 hover:border-[#3B82F6]/40 hover:text-white"
            >
              <span>مشاهده سایت</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <form action={logoutAdminAction}>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-medium text-rose-300 hover:bg-rose-500/20"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>خروج</span>
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
        <nav aria-label="تب‌های مدیریت" className="flex flex-wrap gap-2">
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "border-[#3B82F6]/50 bg-[#3B82F6]/15 text-white"
                    : "border-white/10 bg-[#0E0E14] text-zinc-400 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </nav>

        {tab === "projects" && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <section className="rounded-2xl border border-white/10 bg-[#0E0E14] p-5 space-y-4">
                <h2 className="font-display text-base font-bold text-white">
                  پروژه‌های منتشرشده ({data.projects.length})
                </h2>
                <div className="space-y-3">
                  {data.projects.map((p) => (
                    <div
                      key={p.slug}
                      className="flex items-start justify-between gap-3 rounded-xl border border-white/10 bg-[#07070A]/70 p-3.5"
                    >
                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-white">
                          {p.title}
                        </p>
                        <p className="ltr-token text-xs text-zinc-400">
                          /projects/{p.slug}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setPromotingSlot(null);
                            setEditingProject(p);
                          }}
                          aria-label={`ویرایش ${p.title}`}
                          className="rounded-lg border border-white/10 p-1.5 text-zinc-300 hover:border-[#3B82F6]/50 hover:text-white"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <form action={deleteProjectAction}>
                          <input type="hidden" name="slug" value={p.slug} />
                          <button
                            type="submit"
                            aria-label={`حذف ${p.title}`}
                            className="rounded-lg border border-rose-500/20 p-1.5 text-rose-400 hover:bg-rose-500/15"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </form>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-2xl border border-white/10 bg-[#0E0E14] p-5 space-y-4">
                <h2 className="font-display text-base font-bold text-white">
                  اسلات‌های «به‌زودی» ({data.upcomingSlots.length})
                </h2>
                <div className="space-y-3">
                  {data.upcomingSlots.map((slot) => (
                    <div
                      key={slot.id}
                      className="space-y-2.5 rounded-xl border border-dashed border-white/15 bg-[#07070A]/60 p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-white">
                            {slot.title}
                          </p>
                          <p className="text-xs text-zinc-400">
                            {slot.statusLabel}
                          </p>
                        </div>
                        <form action={deleteUpcomingSlotAction}>
                          <input type="hidden" name="id" value={slot.id} />
                          <button
                            type="submit"
                            aria-label={`حذف اسلات ${slot.title}`}
                            className="rounded-lg border border-rose-500/20 p-1.5 text-rose-400 hover:bg-rose-500/15"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </form>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingProject(null);
                          setPromotingSlot(slot);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#7C3AED]/40 bg-[#7C3AED]/15 px-3 py-1.5 text-xs font-medium text-[#C4B5FD] hover:bg-[#7C3AED]/25"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>تبدیل به پروژه منتشرشده</span>
                      </button>
                    </div>
                  ))}
                </div>

                <form action={slotAction} className="space-y-3 border-t border-white/10 pt-4">
                  <h3 className="text-xs font-semibold text-zinc-300">
                    افزودن اسلات «به‌زودی» جدید
                  </h3>
                  <ActionBanner state={slotState} />
                  <input
                    name="title"
                    required
                    placeholder="عنوان اسلات"
                    className={INPUT_CLASS}
                  />
                  <input
                    name="description"
                    required
                    placeholder="توضیح کوتاه"
                    className={INPUT_CLASS}
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      name="statusLabel"
                      defaultValue="به‌زودی"
                      placeholder="برچسب وضعیت"
                      className={INPUT_CLASS}
                    />
                    <input
                      name="expectedStack"
                      required
                      dir="ltr"
                      placeholder="Next.js, Python"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={slotPending}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:border-[#3B82F6]/40"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>{slotPending ? "در حال افزودن..." : "افزودن اسلات"}</span>
                  </button>
                </form>
              </section>
            </div>

            <section className="rounded-2xl border border-white/10 bg-[#0E0E14] p-6 lg:col-span-7">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-display text-base font-bold text-white">
                  {editingProject
                    ? `ویرایش پروژه: ${editingProject.title}`
                    : promotingSlot
                      ? `تبدیل اسلات به پروژه: ${promotingSlot.title}`
                      : "افزودن پروژه جدید"}
                </h2>
                {(editingProject || promotingSlot) && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProject(null);
                      setPromotingSlot(null);
                    }}
                    className="text-xs text-zinc-400 hover:text-white"
                  >
                    انصراف و فرم جدید
                  </button>
                )}
              </div>

              <form key={activeFormKey} action={projectAction} className="space-y-4">
                <ActionBanner state={projectState} />
                {editingProject && (
                  <input
                    type="hidden"
                    name="originalSlug"
                    value={editingProject.slug}
                  />
                )}
                {promotingSlot && (
                  <input
                    type="hidden"
                    name="promoteSlotId"
                    value={promotingSlot.id}
                  />
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs text-zinc-400">
                      اسلاگ انگلیسی (URL)
                    </label>
                    <input
                      name="slug"
                      required
                      dir="ltr"
                      defaultValue={editingProject?.slug ?? ""}
                      placeholder="my-awesome-app"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-zinc-400">
                      عنوان پروژه
                    </label>
                    <input
                      name="title"
                      required
                      defaultValue={
                        editingProject?.title ?? promotingSlot?.title ?? ""
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs text-zinc-400">
                      زیرعنوان
                    </label>
                    <input
                      name="subtitle"
                      required
                      defaultValue={editingProject?.subtitle ?? ""}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-zinc-400">
                      سال
                    </label>
                    <input
                      name="year"
                      required
                      defaultValue={editingProject?.year ?? "۱۴۰۴"}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs text-zinc-400">
                    نقش شما
                  </label>
                  <input
                    name="role"
                    required
                    defaultValue={
                      editingProject?.role ?? "طراح و توسعه‌دهنده محصول"
                    }
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs text-zinc-400">
                    خلاصه معرفی
                  </label>
                  <textarea
                    name="summary"
                    required
                    rows={2}
                    defaultValue={
                      editingProject?.summary ?? promotingSlot?.description ?? ""
                    }
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs text-zinc-400">
                    مسئله و هدف
                  </label>
                  <textarea
                    name="problem"
                    required
                    rows={2}
                    defaultValue={editingProject?.problem ?? ""}
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs text-zinc-400">
                    معماری و راه‌حل فنی
                  </label>
                  <textarea
                    name="architecture"
                    required
                    rows={2}
                    defaultValue={editingProject?.architecture ?? ""}
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs text-zinc-400">
                    تکنولوژی‌ها (با کاما جدا کنید)
                  </label>
                  <input
                    name="techStack"
                    required
                    dir="ltr"
                    defaultValue={
                      editingProject?.techStack.join(", ") ??
                      promotingSlot?.expectedStack.join(", ") ??
                      "Next.js, TypeScript, Tailwind CSS"
                    }
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs text-zinc-400">
                    نکات کلیدی (هر خط یک مورد)
                  </label>
                  <textarea
                    name="highlights"
                    rows={3}
                    defaultValue={editingProject?.highlights.join("\n") ?? ""}
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs text-zinc-400">
                      لینک گیت‌هاب (اختیاری)
                    </label>
                    <input
                      name="githubUrl"
                      dir="ltr"
                      defaultValue={
                        editingProject?.links.find((l) => l.kind === "github")
                          ?.href ?? ""
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-zinc-400">
                      لینک نسخه زنده (اختیاری)
                    </label>
                    <input
                      name="liveUrl"
                      dir="ltr"
                      defaultValue={
                        editingProject?.links.find((l) => l.kind === "live")
                          ?.href ?? ""
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <label className="flex items-center gap-2 text-xs text-zinc-300">
                  <input
                    type="checkbox"
                    name="isFlagship"
                    defaultChecked={editingProject?.isFlagship ?? false}
                    className="h-4 w-4 accent-[#3B82F6]"
                  />
                  <span>نمایش به‌عنوان پروژه شاخص (Flagship)</span>
                </label>

                <button
                  type="submit"
                  disabled={projectPending}
                  className="rounded-xl bg-gradient-to-l from-[#3B82F6] to-[#7C3AED] px-6 py-2.5 text-sm font-semibold text-white hover:opacity-95 disabled:opacity-60"
                >
                  {projectPending ? "در حال ذخیره..." : "ذخیره پروژه"}
                </button>
              </form>
            </section>
          </div>
        )}

        {tab === "skills" && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              {data.skillGroups.map((group) => (
                <section
                  key={group.id}
                  className="rounded-2xl border border-white/10 bg-[#0E0E14] p-5 space-y-3"
                >
                  <h2 className="font-display text-base font-bold text-white">
                    {group.title}
                  </h2>
                  <div className="space-y-2">
                    {group.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#07070A]/70 p-3"
                      >
                        <div>
                          <p className="ltr-token text-sm font-semibold text-white">
                            {skill.name}
                          </p>
                          <p className="text-xs text-zinc-400">
                            {skill.context}
                          </p>
                        </div>
                        <form action={deleteSkillAction}>
                          <input
                            type="hidden"
                            name="groupId"
                            value={group.id}
                          />
                          <input type="hidden" name="name" value={skill.name} />
                          <button
                            type="submit"
                            aria-label={`حذف مهارت ${skill.name}`}
                            className="rounded-lg border border-rose-500/20 p-1.5 text-rose-400 hover:bg-rose-500/15"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </form>
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <section className="h-fit rounded-2xl border border-white/10 bg-[#0E0E14] p-6 lg:col-span-5">
              <h2 className="mb-4 font-display text-base font-bold text-white">
                افزودن مهارت جدید
              </h2>
              <form action={skillAction} className="space-y-4">
                <ActionBanner state={skillState} />
                <div>
                  <label className="mb-1 block text-xs text-zinc-400">
                    دسته‌بندی
                  </label>
                  <select
                    name="groupId"
                    defaultValue="frontend"
                    className={INPUT_CLASS}
                  >
                    {data.skillGroups.map((g) => (
                      <option key={g.id} value={g.id}>
                        {g.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs text-zinc-400">
                    نام مهارت
                  </label>
                  <input
                    name="name"
                    required
                    dir="ltr"
                    placeholder="Docker"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-zinc-400">
                    کاربرد عملی
                  </label>
                  <textarea
                    name="context"
                    required
                    rows={3}
                    placeholder="کانتینری‌سازی و اجرای یکسان محیط توسعه و تولید"
                    className={INPUT_CLASS}
                  />
                </div>
                <button
                  type="submit"
                  disabled={skillPending}
                  className="rounded-xl bg-gradient-to-l from-[#3B82F6] to-[#7C3AED] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95 disabled:opacity-60"
                >
                  {skillPending ? "در حال افزودن..." : "افزودن مهارت"}
                </button>
              </form>
            </section>
          </div>
        )}

        {tab === "profile" && (
          <section className="rounded-2xl border border-white/10 bg-[#0E0E14] p-6">
            <h2 className="mb-5 font-display text-base font-bold text-white">
              ویرایش پروفایل و راه‌های ارتباطی
            </h2>
            <form action={profileAction} className="space-y-4">
              <ActionBanner state={profileState} />
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs text-zinc-400">
                    نام فارسی
                  </label>
                  <input
                    name="name"
                    required
                    defaultValue={data.profile.name}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-zinc-400">
                    نام انگلیسی
                  </label>
                  <input
                    name="englishName"
                    required
                    dir="ltr"
                    defaultValue={data.profile.englishName}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-zinc-400">
                    برچسب سن
                  </label>
                  <input
                    name="ageLabel"
                    required
                    defaultValue={data.profile.ageLabel}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs text-zinc-400">
                  عنوان تخصصی
                </label>
                <input
                  name="role"
                  required
                  defaultValue={data.profile.role}
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-zinc-400">
                  تیتر معرفی (Headline)
                </label>
                <textarea
                  name="headline"
                  required
                  rows={2}
                  defaultValue={data.profile.headline}
                  className={INPUT_CLASS}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs text-zinc-400">
                    مسیر یادگیری
                  </label>
                  <textarea
                    name="journeySummary"
                    required
                    rows={3}
                    defaultValue={data.profile.journey.summary}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-zinc-400">
                    تمرکز فعلی
                  </label>
                  <textarea
                    name="focusSummary"
                    required
                    rows={3}
                    defaultValue={data.profile.focus.summary}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="grid gap-4 border-t border-white/10 pt-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs text-zinc-400">
                    ایمیل
                  </label>
                  <input
                    name="email"
                    type="email"
                    required
                    dir="ltr"
                    defaultValue={emailChannel?.value ?? ""}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-zinc-400">
                    آیدی تلگرام و لینک
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      name="telegramValue"
                      required
                      dir="ltr"
                      defaultValue={telegramChannel?.value ?? ""}
                      className={INPUT_CLASS}
                    />
                    <input
                      name="telegramHref"
                      required
                      dir="ltr"
                      defaultValue={telegramChannel?.href ?? ""}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs text-zinc-400">
                    نام کاربری و لینک گیت‌هاب
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      name="githubValue"
                      required
                      dir="ltr"
                      defaultValue={githubChannel?.value ?? ""}
                      className={INPUT_CLASS}
                    />
                    <input
                      name="githubHref"
                      required
                      dir="ltr"
                      defaultValue={githubChannel?.href ?? ""}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs text-zinc-400">
                    نام کاربری و لینک لینکدین
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      name="linkedinValue"
                      required
                      dir="ltr"
                      defaultValue={linkedinChannel?.value ?? ""}
                      className={INPUT_CLASS}
                    />
                    <input
                      name="linkedinHref"
                      required
                      dir="ltr"
                      defaultValue={linkedinChannel?.href ?? ""}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={profilePending}
                className="rounded-xl bg-gradient-to-l from-[#3B82F6] to-[#7C3AED] px-6 py-2.5 text-sm font-semibold text-white hover:opacity-95 disabled:opacity-60"
              >
                {profilePending ? "در حال ذخیره..." : "ذخیره تغییرات پروفایل"}
              </button>
            </form>
          </section>
        )}

        {tab === "inquiries" && (
          <section className="rounded-2xl border border-white/10 bg-[#0E0E14] p-6 space-y-4">
            <h2 className="font-display text-base font-bold text-white">
              پیام‌های دریافتی ({data.inquiries.length})
            </h2>
            {data.inquiries.length === 0 ? (
              <p className="text-sm text-zinc-400">
                هنوز پیامی از فرم تماس ثبت نشده است.
              </p>
            ) : (
              <div className="space-y-3">
                {data.inquiries.map((inq) => (
                  <article
                    key={inq.id}
                    className="rounded-xl border border-white/10 bg-[#07070A]/70 p-4 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold text-white">
                          {inq.name}
                        </span>
                        <span className="ltr-token text-xs text-[#60A5FA]">
                          {inq.email}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] text-zinc-400">
                          {inq.deliveryStatus === "sent"
                            ? "ارسال‌شده"
                            : "ذخیره محلی"}
                        </span>
                        <form action={deleteInquiryAction}>
                          <input type="hidden" name="id" value={inq.id} />
                          <button
                            type="submit"
                            aria-label={`حذف پیام ${inq.name}`}
                            className="rounded-lg border border-rose-500/20 p-1.5 text-rose-400 hover:bg-rose-500/15"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </form>
                      </div>
                    </div>
                    <p className="text-sm leading-7 text-zinc-300">
                      {inq.message}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
