import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function TermsOfService() {
  useDocumentTitle("Terms of Service — Clickeon");

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      <Navbar />
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4 font-display">Terms of <span className="text-primary">Service</span></h1>
            <p className="text-muted-foreground">Last Updated: February 09, 2026 · Clickeon FZCO, Dubai, UAE</p>
          </motion.div>

          <div className="prose prose-invert max-w-none space-y-10 text-muted-foreground leading-relaxed">

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-3 font-display">1. Acceptance of Terms</h2>
              <p>By accessing or using the Clickeon website at <strong className="text-foreground">www.clickeon.com</strong>, or by engaging Clickeon FZCO ("Clickeon", "we", "us", or "our") for any marketing services, you confirm that you have read, understood, and agree to be bound by these Terms of Service ("Terms") and all applicable laws and regulations. If you do not agree to these Terms, you must not use our website or services. These Terms apply to all visitors, users, and clients of Clickeon.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-3 font-display">2. Services Description</h2>
              <p className="mb-3">Clickeon provides specialist fintech marketing services including, but not limited to:</p>
              <ul className="list-disc ml-6 space-y-2">
                <li>Go-to-market strategy and market entry consulting</li>
                <li>Search engine optimisation (SEO) for financial brands</li>
                <li>Paid media buying across digital advertising platforms</li>
                <li>Marketing technology (Martech) stack implementation and management</li>
                <li>Public relations and media placement within financial publications</li>
                <li>AI-powered marketing automation and workflow deployment</li>
              </ul>
              <p className="mt-3">The specific scope, deliverables, timelines, and fees for any engagement are defined in a separate Service Agreement or Statement of Work ("SOW") entered into between Clickeon and the client.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-3 font-display">3. Use of the Website</h2>
              <p className="mb-3">You are granted a limited, non-exclusive, non-transferable licence to access and use this website for lawful purposes only. You agree not to:</p>
              <ul className="list-disc ml-6 space-y-2">
                <li>Use the website in any way that violates applicable local, national, or international laws or regulations</li>
                <li>Transmit any unsolicited or unauthorised advertising or promotional material</li>
                <li>Attempt to gain unauthorised access to any part of the website or its related systems</li>
                <li>Use automated tools (scrapers, bots, crawlers) to extract content from the website without our prior written consent</li>
                <li>Reproduce, duplicate, copy, or resell any part of our website in contravention of these Terms</li>
                <li>Use the website to transmit any material that is defamatory, offensive, or otherwise objectionable</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-3 font-display">4. Intellectual Property</h2>
              <p>All content on this website — including but not limited to text, graphics, logos, images, data compilations, and software — is the property of Clickeon or its content suppliers and is protected by applicable intellectual property laws. The Clickeon name, logo, and all related names, logos, product and service names, designs, and slogans are trademarks of Clickeon FZCO. You may not use any of these marks without our prior written permission. Permission is granted to temporarily download one copy of any downloadable materials for personal, non-commercial, transitory viewing only. This licence does not include the right to modify or copy materials for commercial purposes.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-3 font-display">5. Client Obligations</h2>
              <p className="mb-3">Clients engaging Clickeon for marketing services agree to:</p>
              <ul className="list-disc ml-6 space-y-2">
                <li>Provide accurate, complete, and up-to-date information required for the delivery of services</li>
                <li>Ensure that all materials, content, and instructions provided to Clickeon comply with applicable laws, including financial advertising regulations in all target jurisdictions</li>
                <li>Obtain all necessary licences, permissions, and regulatory approvals required to advertise financial products and services in their target markets</li>
                <li>Make payments in accordance with agreed payment terms and schedules</li>
                <li>Designate an authorised contact person with sufficient authority to provide approvals and instructions</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-3 font-display">6. Confidentiality</h2>
              <p>Both parties acknowledge that in the course of their engagement they may have access to confidential information belonging to the other party. Each party agrees to maintain the confidentiality of such information, not to disclose it to third parties without prior written consent, and to use it only for the purposes contemplated by the engagement. This obligation survives termination of any service agreement.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-3 font-display">7. Payment Terms</h2>
              <p>Fees for services are set out in the relevant SOW or Service Agreement. Unless otherwise agreed in writing, invoices are due within fourteen (14) calendar days of issue. Clickeon reserves the right to suspend services where invoices remain unpaid beyond their due date, without prejudice to any other remedies available. Late payment may incur interest charges at a rate of 2% per month on outstanding balances.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-3 font-display">8. Disclaimer of Warranties</h2>
              <p>The materials and information on this website are provided on an "as is" and "as available" basis. Clickeon makes no warranties, expressed or implied, regarding the website's operation, accuracy, reliability, or fitness for a particular purpose. We do not warrant that the website will be uninterrupted, error-free, or free of viruses or other harmful components. Any reliance you place on information from our website is strictly at your own risk. Specific performance outcomes for marketing campaigns are subject to market conditions, platform policies, and factors outside our control; results described in case studies are illustrative and not guaranteed.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-3 font-display">9. Limitation of Liability</h2>
              <p>To the maximum extent permitted by applicable law, Clickeon, its directors, employees, partners, agents, suppliers, or affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages — including loss of profits, data, or goodwill — arising from your use of the website or our services, even if we have been advised of the possibility of such damages. Our total aggregate liability for any claim arising in connection with our services shall not exceed the total fees paid by the client to Clickeon in the three (3) months preceding the claim.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-3 font-display">10. Termination</h2>
              <p>Either party may terminate a service engagement in accordance with the notice provisions set out in the relevant SOW or Service Agreement. Clickeon reserves the right to terminate or suspend access to our website and services immediately, without prior notice, if a client breaches these Terms or any applicable law. Upon termination, any provisions of these Terms that by their nature should survive termination shall continue in effect, including intellectual property rights, confidentiality, and limitations of liability.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-3 font-display">11. Third-Party Links</h2>
              <p>Our website may contain links to external websites or services not owned or controlled by Clickeon. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party sites. We strongly advise you to read the terms and privacy policies of any third-party websites you visit.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-3 font-display">12. Privacy</h2>
              <p>Your use of our website and services is also governed by our <a href="/privacy" className="text-primary hover:text-foreground transition-colors">Privacy Policy</a>, which is incorporated into these Terms by reference. By using our website, you consent to the data practices described in that policy.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-3 font-display">13. Amendments</h2>
              <p>Clickeon reserves the right to revise these Terms at any time. We will notify users of material changes by updating the "Last Updated" date at the top of this page. Your continued use of the website after any changes constitutes your acceptance of the revised Terms. We encourage you to review these Terms periodically.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-3 font-display">14. Governing Law and Dispute Resolution</h2>
              <p>These Terms are governed by and construed in accordance with the laws of the Dubai International Financial Centre (DIFC), UAE. Any disputes arising from or in connection with these Terms shall first be attempted to be resolved through good-faith negotiation. If unresolved within thirty (30) days, disputes shall be referred to and finally resolved by arbitration under the DIFC-LCIA Arbitration Rules, with the seat of arbitration in Dubai, UAE. The language of arbitration shall be English.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-3 font-display">15. Contact Us</h2>
              <p>If you have any questions about these Terms of Service, please contact us:</p>
              <div className="mt-3 space-y-1">
                <p><strong className="text-foreground">Email:</strong> team@clickeon.com</p>
                <p><strong className="text-foreground">Address:</strong> Clickeon FZCO, The One Tower, Sheikh Zayed Road, Barsha Heights, Dubai, UAE</p>
              </div>
            </section>

          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
