import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const mockRevalidatePath = vi.fn();
vi.mock("next/cache", () => ({
  revalidatePath: (...args: unknown[]) => mockRevalidatePath(...args),
}));

const mockCookies = {
  get: vi.fn(),
  set: vi.fn(),
  delete: vi.fn(),
};
vi.mock("next/headers", () => ({
  cookies: async () => mockCookies,
}));

const mockRedirect = vi.fn();
vi.mock("next/navigation", () => ({
  redirect: (url: string) => mockRedirect(url),
}));

import { createSessionToken, ADMIN_COOKIE_NAME } from "@/lib/admin-auth";
import { getPortfolioData } from "@/lib/portfolio-store";
import {
  upsertProjectAction,
  addUpcomingSlotAction,
  addSkillAction,
  deleteSkillAction,
  updateProfileAndContactAction,
} from "../admin";

describe("admin Server Actions", () => {
  let tempDir: string;

  beforeEach(async () => {
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "admin-actions-"));
    process.env.PORTFOLIO_DATA_PATH = path.join(tempDir, "portfolio.json");
    process.env.ADMIN_PASSWORD = "test-admin-password";
    process.env.ADMIN_SESSION_SECRET = "test-admin-secret";
    mockRevalidatePath.mockReset();
    mockCookies.get.mockReset();
  });

  afterEach(async () => {
    delete process.env.PORTFOLIO_DATA_PATH;
    delete process.env.ADMIN_PASSWORD;
    delete process.env.ADMIN_SESSION_SECRET;
    await fs.rm(tempDir, { recursive: true, force: true });
  });

  function authenticate() {
    const token = createSessionToken();
    mockCookies.get.mockImplementation((name: string) =>
      name === ADMIN_COOKIE_NAME ? { value: token } : undefined
    );
  }

  it("rejects mutations when unauthenticated", async () => {
    mockCookies.get.mockReturnValue(undefined);
    const fd = new FormData();
    fd.set("slug", "new-app");
    const result = await upsertProjectAction({ status: "idle" }, fd);
    expect(result.status).toBe("error");
    expect(result.message).toContain("غیرمجاز");
  });

  it("adds an upcoming slot and promotes it to a full Project", async () => {
    authenticate();

    const slotFd = new FormData();
    slotFd.set("title", "فروشگاه مینیمال");
    slotFd.set("description", "پلتفرم فروشگاهی سریع با Next.js");
    slotFd.set("statusLabel", "در حال ساخت");
    slotFd.set("expectedStack", "Next.js, Tailwind CSS");

    const slotRes = await addUpcomingSlotAction({ status: "idle" }, slotFd);
    expect(slotRes.status).toBe("success");

    const afterSlot = await getPortfolioData();
    const createdSlot = afterSlot.upcomingSlots.find(
      (s) => s.title === "فروشگاه مینیمال"
    );
    expect(createdSlot).toBeDefined();

    // Promote that slot into a published project
    const projFd = new FormData();
    projFd.set("slug", "minimal-shop");
    projFd.set("title", "فروشگاه مینیمال");
    projFd.set("subtitle", "تجربه خرید سریع");
    projFd.set("summary", "یک فروشگاه آنلاین مدرن ساخته شده با Next.js و تایپ‌اسکریپت.");
    projFd.set("year", "۱۴۰۴");
    projFd.set("role", "توسعه‌دهنده فرانت‌اند");
    projFd.set("problem", "سرعت پایین فروشگاه‌های سنتی در موبایل.");
    projFd.set("architecture", "استفاده از App Router و رندرینگ هیبریدی.");
    projFd.set("techStack", "Next.js, TypeScript, Tailwind CSS");
    projFd.set("githubUrl", "https://github.com/Taha9898-github/minimal-shop");
    projFd.set("promoteSlotId", createdSlot!.id);

    const projRes = await upsertProjectAction({ status: "idle" }, projFd);
    expect(projRes.status).toBe("success");

    const finalData = await getPortfolioData();
    expect(finalData.projects.some((p) => p.slug === "minimal-shop")).toBe(true);
    expect(
      finalData.upcomingSlots.some((s) => s.id === createdSlot!.id)
    ).toBe(false);
    expect(mockRevalidatePath).toHaveBeenCalled();
  });

  it("adds and deletes a skill in a group", async () => {
    authenticate();

    const addFd = new FormData();
    addFd.set("groupId", "languages");
    addFd.set("name", "SQL");
    addFd.set("context", "طراحی کوئری‌های ساختاریافته و مدل‌سازی داده");
    const addRes = await addSkillAction({ status: "idle" }, addFd);
    expect(addRes.status).toBe("success");

    let data = await getPortfolioData();
    expect(
      data.skillGroups
        .find((g) => g.id === "languages")
        ?.skills.some((s) => s.name === "SQL")
    ).toBe(true);

    const delFd = new FormData();
    delFd.set("groupId", "languages");
    delFd.set("name", "SQL");
    await deleteSkillAction(delFd);

    data = await getPortfolioData();
    expect(
      data.skillGroups
        .find((g) => g.id === "languages")
        ?.skills.some((s) => s.name === "SQL")
    ).toBe(false);
  });

  it("updates Profile and Contact Channels", async () => {
    authenticate();
    const fd = new FormData();
    fd.set("name", "طاها نیکوئی");
    fd.set("englishName", "Taha Nikoee");
    fd.set("ageLabel", "۱۷ ساله");
    fd.set("role", "طراح وب");
    fd.set("headline", "تیتر جدید پروفایل برای تست ذخیره.");
    fd.set("journeySummary", "خلاصه مسیر یادگیری به‌روزرسانی‌شده با موفقیت.");
    fd.set("focusSummary", "خلاصه تمرکز فعلی به‌روزرسانی‌شده با موفقیت.");
    fd.set("email", "nikoeetaha@gmail.com");
    fd.set("githubValue", "taha-nikoee");
    fd.set("githubHref", "https://github.com/taha-nikoee");
    fd.set("linkedinValue", "taha-nikoee");
    fd.set("linkedinHref", "https://www.linkedin.com/in/taha-nikoee-664262277/");
    fd.set("telegramValue", "@Pv_Ted1");
    fd.set("telegramHref", "https://t.me/Pv_Ted1");

    const res = await updateProfileAndContactAction({ status: "idle" }, fd);
    expect(res.status).toBe("success");

    const data = await getPortfolioData();
    expect(data.contactChannels.find((c) => c.id === "github")?.value).toBe(
      "taha-nikoee"
    );
  });
});
