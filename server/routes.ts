import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertInquirySchema } from "@shared/schema";
import { getUncachableResendClient } from "./email";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/inquiries", async (req, res) => {
    try {
      const result = insertInquirySchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: "Invalid form data" });
      }
      
      const inquiry = await storage.createInquiry(result.data);
      
      try {
        const { client, fromEmail } = await getUncachableResendClient();
        await client.emails.send({
          from: fromEmail || "onboarding@resend.dev",
          to: "sales@clickeon.com",
          subject: `New Inquiry from ${inquiry.name} (${inquiry.company})`,
          html: `
            <h3>New Inquiry Details</h3>
            <p><strong>Name:</strong> ${inquiry.name}</p>
            <p><strong>Email:</strong> ${inquiry.email}</p>
            <p><strong>Company:</strong> ${inquiry.company}</p>
            <p><strong>Service:</strong> ${inquiry.service}</p>
            <p><strong>Message:</strong></p>
            <p>${inquiry.message}</p>
          `,
        });
        console.log(`Email sent successfully for inquiry ${inquiry.id}`);
      } catch (emailError) {
        console.error("Email sending failed:", emailError);
        // We still return success because the inquiry was saved to the DB
      }
      
      res.json(inquiry);
    } catch (error) {
      console.error("Inquiry submission error:", error);
      res.status(500).json({ error: "Failed to submit inquiry" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
