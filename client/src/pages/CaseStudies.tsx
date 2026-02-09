import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const CASE_STUDIES = [
  {
    title: "Exness.com",
    description: "Helped to turn their digital department profitable through martech and paid media services. Scaled them into SEA region and they now have a holistic marketing engine used internally.",
    tags: ["Martech", "Paid Media", "SEA Expansion"],
    results: ["Profitable Digital Dept", "SEA Market Entry", "Internal Growth Engine"]
  },
  {
    title: "Traze.com",
    description: "Helped with branding, site design and automations to help them enter and scale in UAE markets.",
    tags: ["Branding", "UI/UX", "Automations"],
    results: ["UAE Market Entry", "Brand Elevation", "Scaling Automations"]
  },
  {
    title: "ZFX.com",
    description: "Helped with their paid media scaling, and GTM strategy to assist them scaling profitably in SEA regions.",
    tags: ["Paid Media", "GTM Strategy", "SEA Scaling"],
    results: ["Profitable Scaling", "Regional Growth", "Strategic GTM"]
  },
  {
    title: "IUX.com",
    description: "Through advertising through our partner sites, we helped them enter SEA regions aggressively. Utilizing our 1st party data to find their highly profitable clients.",
    tags: ["1st Party Data", "Aggressive Growth", "Partner Network"],
    results: ["Aggressive SEA Entry", "High-Value Client Acquisition", "Data-Driven Targeting"]
  },
  {
    title: "vcgmarkets.com",
    description: "Helped with their go to market strategy, entering LATAM market and turning it profitable. Full marketing engine built to allow for automated growth and funnel.",
    tags: ["GTM Strategy", "LATAM Market", "Growth Funnel"],
    results: ["LATAM Profitability", "Automated Growth Engine", "Full Funnel Build"]
  }
];

export default function CaseStudies() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      <Navbar />
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 font-display">Institutional <span className="text-gradient-primary">Results</span>.</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Real-world success stories of how we scale global fintech brands through aggressive marketing, technical precision, and market expertise.
            </p>
          </motion.div>

          <div className="grid gap-12">
            {CASE_STUDIES.map((study, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-panel p-8 md:p-12 border-white/5 hover:border-primary/20 transition-all group"
              >
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {study.tags.map((tag, j) => (
                        <span key={j} className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-primary/10 text-primary border border-primary/20">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-6 font-display group-hover:text-primary transition-colors">{study.title}</h2>
                    <p className="text-lg text-muted-foreground mb-8 leading-relaxed italic">
                      "{study.description}"
                    </p>
                    <Link href="/contact">
                      <Button className="rounded-none h-12 px-8 uppercase tracking-widest text-xs font-bold group-hover:bg-primary group-hover:text-primary-foreground">
                        Find Out More
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                  <div className="bg-secondary/20 p-8 border border-white/5">
                    <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-primary">Key Outcomes</h4>
                    <div className="space-y-4">
                      {study.results.map((result, k) => (
                        <div key={k} className="flex items-center gap-3">
                          <CheckCircle2 size={18} className="text-primary shrink-0" />
                          <span className="text-sm font-medium">{result}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA Section */}
          <section className="mt-24 py-20 bg-primary/5 border border-primary/20 text-center">
            <h2 className="text-3xl font-bold mb-6 font-display">Ready for similar growth?</h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Our strategy is built on aggressive scaling and institutional precision. Let's build your growth engine.
            </p>
            <Link href="/contact">
              <Button size="lg" className="rounded-none h-14 px-12 uppercase tracking-widest font-bold">
                Book A GTM Strategy Call
              </Button>
            </Link>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
