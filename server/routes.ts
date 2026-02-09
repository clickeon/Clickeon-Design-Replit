import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertInquirySchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/inquiries", async (req, res) => {
    try {
      const result = insertInquirySchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: "Invalid form data" });
      }
      
      const inquiry = await storage.createInquiry(result.data);
      
      // In a real production environment, you would use a service like Resend or SendGrid here.
      // For now, we are logging the successful submission and storing it in the database.
      console.log(`New inquiry received from ${inquiry.email} to sales@clickeon.com`);
      
      res.json(inquiry);
    } catch (error) {
      console.error("Inquiry submission error:", error);
      res.status(500).json({ error: "Failed to submit inquiry" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
