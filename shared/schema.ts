import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  company: text("company").notNull(),
  service: text("service").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertInquirySchema = createInsertSchema(inquiries).omit({ 
  id: true,
  createdAt: true 
});

export type InsertInquiry = z.infer<typeof insertInquirySchema>;
export type Inquiry = typeof inquiries.$inferSelect;

export const guideDownloads = pgTable("guide_downloads", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  role: text("role").notNull(),
  company: text("company").notNull(),
  industry: text("industry").notNull(),
  guideSlug: text("guide_slug").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertGuideDownloadSchema = createInsertSchema(guideDownloads).omit({
  id: true,
  createdAt: true,
});

export type InsertGuideDownload = z.infer<typeof insertGuideDownloadSchema>;
export type GuideDownload = typeof guideDownloads.$inferSelect;
