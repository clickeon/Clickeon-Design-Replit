import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";

export default function PrivacyPolicy() {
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6 font-display">Privacy <span className="text-gradient-primary">Policy</span></h1>
            <p className="text-muted-foreground">Last Updated: February 09, 2026</p>
          </motion.div>

          <div className="prose prose-invert max-w-none space-y-8 text-muted-foreground leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4 font-display">1. Information We Collect</h2>
              <p>We collect information you provide directly to us when you fill out a contact form, apply for a position, or communicate with us. This may include your name, email address, company name, and any other information you choose to provide.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4 font-display">2. How We Use Your Information</h2>
              <p>We use the information we collect to:
                <ul className="list-disc ml-6 mt-2 space-y-2">
                  <li>Provide, maintain, and improve our services;</li>
                  <li>Respond to your comments, questions, and requests;</li>
                  <li>Communicate with you about services, offers, and events;</li>
                  <li>Monitor and analyze trends, usage, and activities.</li>
                </ul>
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4 font-display">3. Data Security</h2>
              <p>We take reasonable measures to help protect information about you from loss, theft, misuse, and unauthorized access, disclosure, alteration, and destruction.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4 font-display">4. Contact Us</h2>
              <p>If you have any questions about this Privacy Policy, please contact us at team@clickeon.com.</p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
