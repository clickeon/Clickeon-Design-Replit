import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function PrivacyPolicy() {
  useDocumentTitle("Privacy Policy — Clickeon");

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
            <h1 className="text-4xl md:text-5xl font-bold mb-4 font-display">Privacy <span className="text-primary">Policy</span></h1>
            <p className="text-muted-foreground">Last Updated: February 09, 2026 · Clickeon FZCO, Dubai, UAE</p>
          </motion.div>

          <div className="prose prose-invert max-w-none space-y-10 text-muted-foreground leading-relaxed">

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-3 font-display">1. About This Policy</h2>
              <p>Clickeon FZCO ("Clickeon", "we", "us", or "our") is committed to protecting and respecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your personal information when you visit <strong className="text-foreground">www.clickeon.com</strong> or engage with our marketing services. Please read this policy carefully. If you disagree with its terms, please discontinue use of our site.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-3 font-display">2. Information We Collect</h2>
              <p className="mb-3">We collect information you provide directly to us and information collected automatically when you visit our website:</p>
              <h3 className="text-lg font-semibold text-foreground mb-2">Information You Provide</h3>
              <ul className="list-disc ml-6 space-y-2 mb-4">
                <li>Contact form submissions: name, email address, company name, service interest, and message content</li>
                <li>Guide download requests: name, email address, job role, company name, and industry</li>
                <li>Career applications: name, email address, CV/resume content, and any additional information you choose to share</li>
                <li>Direct correspondence: emails, calls, or messages you send to us</li>
              </ul>
              <h3 className="text-lg font-semibold text-foreground mb-2">Information Collected Automatically</h3>
              <ul className="list-disc ml-6 space-y-2">
                <li>Log data: IP address, browser type and version, operating system, referring URL, pages visited, and time spent</li>
                <li>Device information: hardware model, unique device identifiers</li>
                <li>Usage data: clicks, scrolling behaviour, and interaction patterns on our website</li>
                <li>Cookies and similar tracking technologies (see Section 6)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-3 font-display">3. How We Use Your Information</h2>
              <p className="mb-3">We use the information we collect for the following purposes:</p>
              <ul className="list-disc ml-6 space-y-2">
                <li>To respond to your inquiries, consultation requests, and communications</li>
                <li>To deliver requested resources, such as marketing guides and reports</li>
                <li>To provide, operate, and improve our website and services</li>
                <li>To send you relevant updates, newsletters, and marketing communications (where you have consented or where we have a legitimate interest)</li>
                <li>To process and evaluate job applications</li>
                <li>To analyse website usage and improve user experience</li>
                <li>To comply with our legal obligations and protect our legal rights</li>
                <li>To detect, prevent, and address technical issues or security threats</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-3 font-display">4. Legal Basis for Processing (GDPR)</h2>
              <p className="mb-3">Where the General Data Protection Regulation (GDPR) applies, we process your personal data on the following legal bases:</p>
              <ul className="list-disc ml-6 space-y-2">
                <li><strong className="text-foreground">Consent</strong> — where you have given clear consent to process your personal data for a specific purpose (e.g., newsletter sign-ups)</li>
                <li><strong className="text-foreground">Contractual necessity</strong> — where processing is necessary to fulfil a contract with you or to take pre-contractual steps at your request</li>
                <li><strong className="text-foreground">Legitimate interests</strong> — where processing is necessary for our legitimate business interests (e.g., improving our services, security), provided those interests are not overridden by your rights</li>
                <li><strong className="text-foreground">Legal obligation</strong> — where processing is necessary to comply with a legal obligation to which we are subject</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-3 font-display">5. Data Sharing and Disclosure</h2>
              <p className="mb-3">We do not sell, trade, or rent your personal information to third parties. We may share your information with:</p>
              <ul className="list-disc ml-6 space-y-2">
                <li><strong className="text-foreground">Service providers</strong> — third-party vendors who assist us in operating our website, providing our services, or conducting our business (such as email delivery, hosting, and analytics), subject to confidentiality obligations</li>
                <li><strong className="text-foreground">Professional advisors</strong> — lawyers, auditors, and consultants where required</li>
                <li><strong className="text-foreground">Regulatory authorities</strong> — law enforcement or government bodies where required by applicable law, court order, or legal process</li>
                <li><strong className="text-foreground">Business transfers</strong> — in connection with a merger, acquisition, or sale of all or part of our business assets, where your data may be transferred as a business asset</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-3 font-display">6. Cookies and Tracking Technologies</h2>
              <p className="mb-3">We use cookies and similar technologies to enhance your browsing experience, analyse site traffic, and understand where our visitors are coming from. Cookies are small data files stored on your device.</p>
              <ul className="list-disc ml-6 space-y-2">
                <li><strong className="text-foreground">Essential cookies</strong> — required for the website to function correctly; they cannot be disabled</li>
                <li><strong className="text-foreground">Analytics cookies</strong> — help us understand how visitors interact with our website (e.g., pages visited, time on site)</li>
                <li><strong className="text-foreground">Marketing cookies</strong> — used to track visitors across websites and deliver relevant advertisements</li>
              </ul>
              <p className="mt-3">You can control cookies through your browser settings. Disabling certain cookies may affect the functionality of our website.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-3 font-display">7. Data Retention</h2>
              <p>We retain personal data only for as long as necessary to fulfil the purposes for which it was collected, including for the purposes of satisfying any legal, regulatory, accounting, or reporting requirements. Contact form submissions are retained for up to 24 months. Guide download data is retained for up to 36 months. You may request deletion of your data at any time by contacting us (see Section 10).</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-3 font-display">8. International Data Transfers</h2>
              <p>Clickeon is based in Dubai, UAE. If you are accessing our website from outside the UAE, your information may be transferred to, stored, and processed in a country different from your own. We take appropriate safeguards to ensure that your personal information remains protected in accordance with this Privacy Policy whenever it is transferred internationally.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-3 font-display">9. Data Security</h2>
              <p>We implement appropriate technical and organisational measures to protect your personal information against accidental or unlawful destruction, loss, alteration, unauthorised disclosure, or access. These measures include encrypted data transmission (HTTPS/TLS), access controls, and regular security assessments. However, no internet transmission is completely secure, and we cannot guarantee absolute security.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-3 font-display">10. Your Rights</h2>
              <p className="mb-3">Depending on your jurisdiction, you may have the following rights regarding your personal data:</p>
              <ul className="list-disc ml-6 space-y-2">
                <li><strong className="text-foreground">Right of access</strong> — request a copy of the personal data we hold about you</li>
                <li><strong className="text-foreground">Right of rectification</strong> — request correction of inaccurate or incomplete data</li>
                <li><strong className="text-foreground">Right of erasure</strong> — request deletion of your personal data ("right to be forgotten")</li>
                <li><strong className="text-foreground">Right to restrict processing</strong> — request that we limit how we use your data</li>
                <li><strong className="text-foreground">Right to data portability</strong> — receive your data in a structured, machine-readable format</li>
                <li><strong className="text-foreground">Right to object</strong> — object to processing based on legitimate interests or for direct marketing</li>
                <li><strong className="text-foreground">Right to withdraw consent</strong> — where processing is based on consent, you may withdraw it at any time</li>
              </ul>
              <p className="mt-3">To exercise any of these rights, contact us at <strong className="text-foreground">team@clickeon.com</strong>. We will respond within 30 days.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-3 font-display">11. Third-Party Links</h2>
              <p>Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of those sites. We encourage you to review the privacy policies of any external sites you visit.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-3 font-display">12. Children's Privacy</h2>
              <p>Our website and services are not directed at individuals under the age of 18. We do not knowingly collect personal information from children. If you believe we have inadvertently collected such information, please contact us immediately and we will take steps to delete it.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-3 font-display">13. Changes to This Policy</h2>
              <p>We may update this Privacy Policy from time to time. We will notify you of significant changes by posting the new policy on this page with an updated revision date. We encourage you to review this policy periodically.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-3 font-display">14. Contact Us</h2>
              <p>If you have any questions, concerns, or requests relating to this Privacy Policy or your personal data, please contact us:</p>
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
