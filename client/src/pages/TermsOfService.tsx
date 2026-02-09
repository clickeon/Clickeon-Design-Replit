import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";

export default function TermsOfService() {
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6 font-display">Terms of <span className="text-gradient-primary">Service</span></h1>
            <p className="text-muted-foreground">Last Updated: February 09, 2026</p>
          </motion.div>

          <div className="prose prose-invert max-w-none space-y-8 text-muted-foreground leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4 font-display">1. Acceptance of Terms</h2>
              <p>By accessing or using the Clickeon website, you agree to be bound by these Terms of Service and all applicable laws and regulations.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4 font-display">2. Use License</h2>
              <p>Permission is granted to temporarily download one copy of the materials on Clickeon's website for personal, non-commercial transitory viewing only.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4 font-display">3. Disclaimer</h2>
              <p>The materials on Clickeon's website are provided on an 'as is' basis. Clickeon makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4 font-display">4. Limitations</h2>
              <p>In no event shall Clickeon or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Clickeon's website.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4 font-display">5. Governing Law</h2>
              <p>These terms and conditions are governed by and construed in accordance with the laws of Dubai, UAE and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.</p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
