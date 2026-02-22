import { inquiries, guideDownloads, type Inquiry, type InsertInquiry, type GuideDownload, type InsertGuideDownload } from "@shared/schema";
import { db } from "./db";

export interface IStorage {
  createInquiry(inquiry: InsertInquiry): Promise<Inquiry>;
  getInquiries(): Promise<Inquiry[]>;
  createGuideDownload(download: InsertGuideDownload): Promise<GuideDownload>;
}

export class DatabaseStorage implements IStorage {
  async createInquiry(insertInquiry: InsertInquiry): Promise<Inquiry> {
    const [inquiry] = await db.insert(inquiries).values(insertInquiry).returning();
    return inquiry;
  }

  async getInquiries(): Promise<Inquiry[]> {
    return await db.select().from(inquiries);
  }

  async createGuideDownload(insertDownload: InsertGuideDownload): Promise<GuideDownload> {
    const [download] = await db.insert(guideDownloads).values(insertDownload).returning();
    return download;
  }
}

export const storage = new DatabaseStorage();
