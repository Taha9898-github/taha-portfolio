import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const { mockBlobGet, mockBlobSetJSON, mockGetStore } = vi.hoisted(() => {
  const get = vi.fn();
  const setJSON = vi.fn();
  const getStore = vi.fn(() => ({ get, setJSON }));
  return { mockBlobGet: get, mockBlobSetJSON: setJSON, mockGetStore: getStore };
});

vi.mock("@netlify/blobs", () => ({
  getStore: mockGetStore,
}));

import {
  getPortfolioData,
  savePortfolioData,
  updatePortfolioData,
  appendInquiry,
} from "../portfolio-store";

describe("portfolio-store", () => {
  let tempDir: string;
  let storePath: string;

  beforeEach(async () => {
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "portfolio-store-"));
    storePath = path.join(tempDir, "portfolio.json");
    process.env.PORTFOLIO_DATA_PATH = storePath;
    delete process.env.NETLIFY;
    delete process.env.NETLIFY_BLOBS_CONTEXT;
    vi.clearAllMocks();
  });

  afterEach(async () => {
    delete process.env.PORTFOLIO_DATA_PATH;
    delete process.env.NETLIFY;
    delete process.env.NETLIFY_BLOBS_CONTEXT;
    await fs.rm(tempDir, { recursive: true, force: true });
  });

  it("seeds default Profile, SkillGroups, Projects, UpcomingSlots, and ContactChannels when file is missing", async () => {
    const data = await getPortfolioData();
    expect(data.profile.name).toBe("طاها نیکوئی");
    expect(data.skillGroups.length).toBeGreaterThanOrEqual(3);
    expect(data.projects.some((p) => p.slug === "taha-portfolio")).toBe(true);
    expect(data.upcomingSlots.length).toBe(2);
    expect(data.contactChannels.length).toBe(4);
    expect(data.inquiries).toEqual([]);
  });

  it("persists updates to disk and reads them back", async () => {
    await updatePortfolioData((current) => ({
      ...current,
      upcomingSlots: [
        ...current.upcomingSlots,
        {
          id: "slot-custom",
          title: "اپلیکیشن جدید",
          description: "توضیح تست",
          statusLabel: "به‌زودی",
          expectedStack: ["Next.js"],
        },
      ],
    }));

    const reloaded = await getPortfolioData();
    expect(reloaded.upcomingSlots.some((s) => s.id === "slot-custom")).toBe(
      true
    );
  });

  it("appends incoming Inquiries with id and timestamp", async () => {
    const saved = await appendInquiry({
      name: "سارا",
      email: "sara@example.com",
      message: "سلام طاها، درباره همکاری پیام دادم.",
      deliveryStatus: "fallback",
    });

    expect(saved.id).toBeTruthy();
    expect(saved.createdAt).toBeTruthy();

    const data = await getPortfolioData();
    expect(data.inquiries).toHaveLength(1);
    expect(data.inquiries[0].email).toBe("sara@example.com");
  });

  it("writes valid JSON atomically via savePortfolioData", async () => {
    const data = await getPortfolioData();
    await savePortfolioData({
      ...data,
      profile: { ...data.profile, age: 18 },
    });

    const raw = await fs.readFile(storePath, "utf-8");
    const parsed = JSON.parse(raw);
    expect(parsed.profile.age).toBe(18);
  });

  it("uses Netlify Blobs with strong consistency when NETLIFY_BLOBS_CONTEXT is present", async () => {
    delete process.env.PORTFOLIO_DATA_PATH;
    process.env.NETLIFY_BLOBS_CONTEXT = "test-blobs-context";
    mockBlobGet.mockResolvedValueOnce(null);

    const data = await getPortfolioData();
    expect(mockGetStore).toHaveBeenCalledWith({
      name: "taha-portfolio-data",
      consistency: "strong",
    });
    expect(data.profile.name).toBe("طاها نیکوئی");

    await savePortfolioData(data);
    expect(mockBlobSetJSON).toHaveBeenCalledWith("portfolio", data);
  });
});
