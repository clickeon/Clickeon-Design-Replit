import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertInquirySchema, insertGuideDownloadSchema } from "@shared/schema";
import { getUncachableResendClient } from "./email";

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  app.post("/api/inquiries", async (req, res) => {
    try {
      const rawData = req.body || {};
      const data = {
        name: String(rawData.name || "").trim(),
        email: String(rawData.email || "").trim(),
        company: String(rawData.company || "").trim(),
        service: String(rawData.service || "Fintech SEO").trim(),
        message: String(rawData.message || "").trim(),
      };

      const result = insertInquirySchema.safeParse(data);
      if (!result.success) {
        return res.status(400).json({ 
          error: "Invalid form data", 
          details: result.error.format() 
        });
      }
      
      const inquiry = await storage.createInquiry(result.data);
      
      try {
        const { client, fromEmail: resendFromEmail } = await getUncachableResendClient();
        const finalFromEmail = resendFromEmail || "send@clickeon.com";
        console.log(`Attempting to send email from: ${finalFromEmail}`);
        
        await client.emails.send({
          from: finalFromEmail,
          to: "sales@clickeon.com",
          subject: `New Inquiry: ${inquiry.name}`,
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
      } catch (emailError: any) {
        console.error("Email sending failed:", emailError?.message || emailError);
      }
      
      res.json(inquiry);
    } catch (error) {
      console.error("Inquiry submission error:", error);
      res.status(500).json({ error: "Failed to submit inquiry" });
    }
  });

  app.post("/api/guide-downloads", async (req, res) => {
    try {
      const rawData = req.body || {};
      const data = {
        name: String(rawData.name || "").trim(),
        email: String(rawData.email || "").trim(),
        role: String(rawData.role || "").trim(),
        company: String(rawData.company || "").trim(),
        industry: String(rawData.industry || "").trim(),
        guideSlug: String(rawData.guideSlug || "").trim(),
      };

      const result = insertGuideDownloadSchema.safeParse(data);
      if (!result.success) {
        return res.status(400).json({
          error: "Invalid form data",
          details: result.error.format(),
        });
      }

      const download = await storage.createGuideDownload(result.data);

      try {
        const { client, fromEmail: resendFromEmail } = await getUncachableResendClient();
        const finalFromEmail = resendFromEmail || "send@clickeon.com";

        await client.emails.send({
          from: finalFromEmail,
          to: "sales@clickeon.com",
          subject: `Guide Download: ${download.name} — ${download.guideSlug}`,
          html: `
            <h3>New Guide Download</h3>
            <p><strong>Guide:</strong> ${download.guideSlug}</p>
            <hr />
            <p><strong>Name:</strong> ${download.name}</p>
            <p><strong>Email:</strong> ${download.email}</p>
            <p><strong>Role:</strong> ${download.role}</p>
            <p><strong>Company:</strong> ${download.company}</p>
            <p><strong>Industry:</strong> ${download.industry}</p>
          `,
        });
        console.log(`Guide download email sent for ${download.id}`);
      } catch (emailError: any) {
        console.error("Guide download email failed:", emailError?.message || emailError);
      }

      res.json({ success: true, id: download.id });
    } catch (error) {
      console.error("Guide download submission error:", error);
      res.status(500).json({ error: "Failed to process download" });
    }
  });

  return httpServer;
}
