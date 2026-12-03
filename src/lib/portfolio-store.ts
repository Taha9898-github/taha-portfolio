import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { getStore } from "@netlify/blobs";
import { CONTACT_CHANNELS, type ContactChannel } from "@/data/contact";
import { PROFILE, type Profile } from "@/data/profile";
import {
  PROJECTS,
  UPCOMING_SLOTS,
  type Project,
  type UpcomingSlot,
} from "@/data/projects";
import { SKILL_GROUPS, type SkillGroup } from "@/data/skills";

export interface InquiryRecord {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
  deliveryStatus: "sent" | "fallback" | "error";
}

export interface PortfolioData {
  profile: Profile;
  skillGroups: SkillGroup[];
  projects: Project[];
  upcomingSlots: UpcomingSlot[];
  contactChannels: ContactChannel[];
  inquiries: InquiryRecord[];
}

const BLOB_STORE_NAME = "taha-portfolio-data";
const BLOB_KEY = "portfolio";
const BLOB_READ_TIMEOUT_MS = 2500;

function shouldUseNetlifyBlobs(): boolean {
  if (process.env.PORTFOLIO_DATA_PATH?.trim()) {
    return false;
  }
  return Boolean(process.env.NETLIFY_BLOBS_CONTEXT);
}

async function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return await Promise.race([
    promise,
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("Blob read timed out")), ms)
    ),
  ]);
}

function getStorePath(): string {
  const custom = process.env.PORTFOLIO_DATA_PATH?.trim();
  return custom || path.join(process.cwd(), "data", "portfolio.json");
}

function buildDefaultData(): PortfolioData {
  return structuredClone({
    profile: PROFILE,
    skillGroups: SKILL_GROUPS as SkillGroup[],
    projects: PROJECTS,
    upcomingSlots: UPCOMING_SLOTS,
    contactChannels: CONTACT_CHANNELS as ContactChannel[],
    inquiries: [],
  });
}

function mergeWithDefaults(parsed: Partial<PortfolioData> | null): PortfolioData {
  const defaults = buildDefaultData();
  if (!parsed) return defaults;
  return {
    profile: parsed.profile ?? defaults.profile,
    skillGroups: parsed.skillGroups ?? defaults.skillGroups,
    projects: parsed.projects ?? defaults.projects,
    upcomingSlots: parsed.upcomingSlots ?? defaults.upcomingSlots,
    contactChannels: parsed.contactChannels ?? defaults.contactChannels,
    inquiries: parsed.inquiries ?? defaults.inquiries,
  };
}

export async function getPortfolioData(): Promise<PortfolioData> {
  if (shouldUseNetlifyBlobs()) {
    try {
      const store = getStore(BLOB_STORE_NAME);
      const existing = (await withTimeout(
        store.get(BLOB_KEY, { type: "json" }),
        BLOB_READ_TIMEOUT_MS
      )) as Partial<PortfolioData> | null;
      return mergeWithDefaults(existing);
    } catch {
      return buildDefaultData();
    }
  }

  const storePath = getStorePath();
  try {
    const raw = await fs.readFile(storePath, "utf-8");
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    return mergeWithDefaults(parsed);
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") {
      return buildDefaultData();
    }
    throw err;
  }
}

export async function savePortfolioData(data: PortfolioData): Promise<void> {
  if (shouldUseNetlifyBlobs()) {
    const store = getStore(BLOB_STORE_NAME);
    await store.setJSON(BLOB_KEY, data);
    return;
  }

  const storePath = getStorePath();
  const dir = path.dirname(storePath);
  await fs.mkdir(dir, { recursive: true });
  const tmpPath = `${storePath}.${crypto.randomUUID()}.tmp`;
  await fs.writeFile(tmpPath, JSON.stringify(data, null, 2), "utf-8");
  await fs.rename(tmpPath, storePath);
}

export async function updatePortfolioData(
  updater: (current: PortfolioData) => PortfolioData
): Promise<PortfolioData> {
  const current = await getPortfolioData();
  const next = updater(current);
  await savePortfolioData(next);
  return next;
}

export async function appendInquiry(
  entry: Omit<InquiryRecord, "id" | "createdAt">
): Promise<InquiryRecord> {
  const record: InquiryRecord = {
    ...entry,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };

  await updatePortfolioData((current) => ({
    ...current,
    inquiries: [record, ...current.inquiries],
  }));

  return record;
}
