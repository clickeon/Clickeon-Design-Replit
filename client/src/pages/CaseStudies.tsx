import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2 } from "lucide-react";

// Logo imports
import exnessLogo from "@/assets/logos/exness.png";
import trazeLogo from "@/assets/logos/traze.png";
import zfxLogo from "@/assets/logos/zfx.png";
import iuxLogo from "@/assets/logos/iux.png";
import vcgLogo from "@/assets/logos/vcg.png";

const CASE_STUDIES = [
  {
    title: "Exness.com",
    logo: exnessLogo,
    description: "We transformed their digital operations into a high-performance profit center. By architecting a custom martech stack and deploying precision-targeted paid media, we successfully scaled their footprint across the SEA region, delivering a holistic, automated marketing engine that continues to drive internal growth.",
    tags: ["Martech", "Paid Media", "SEA Expansion"],
    results: ["Digital Dept Profitability", "SEA Regional Dominance", "Holistic Marketing Engine"]
  },
  {
    title: "Traze.com",
    logo: trazeLogo,
    description: "Orchestrated a comprehensive market entry strategy for the UAE. Our team led the full brand elevation, high-conversion site redesign, and the implementation of advanced marketing automations, ensuring a seamless and rapid scale-up in a highly competitive financial hub.",
    tags: ["Branding", "UI/UX", "Automations"],
    results: ["Successful UAE Entry", "Brand Authority", "Automated Scalability"]
  },
  {
    title: "ZFX.com",
    logo: zfxLogo,
    description: "Executed an aggressive GTM strategy focused on profitable scaling within Southeast Asia. By optimizing paid media allocation and refining audience targeting, we enabled ZFX to capture significant market share while maintaining institutional-grade ROI metrics.",
    tags: ["Paid Media", "GTM Strategy", "SEA Scaling"],
    results: ["Profitable Market Scaling", "Enhanced GTM Efficiency", "SEA Regional Growth"]
  },
  {
    title: "IUX.com",
    logo: iuxLogo,
    description: "Leveraged Clickeon's exclusive partner network and proprietary 1st-party data to drive an aggressive expansion into SEA. We identified and captured high-value client segments that traditional methods missed, resulting in accelerated growth and superior lead quality.",
    tags: ["1st Party Data", "Aggressive Growth", "Partner Network"],
    results: ["Data-Driven Expansion", "Premium Client Acquisition", "Accelerated Market Entry"]
  },
  {
    title: "vcgmarkets.com",
    logo: vcgLogo,
    description: "Developed and deployed a robust GTM framework for the LATAM market. Beyond initial entry, we engineered a full-scale automated growth engine and performance funnel, turning the region into a consistent revenue driver for the brand.",
    tags: ["GTM Strategy", "LATAM Market", "Growth Funnel"],
    results: ["LATAM Profitability", "End-to-End Growth Funnel", "Automated Revenue Engine"]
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
                    <div className="flex items-center justify-between mb-6">
                      <div className="h-8 md:h-12 w-auto grayscale brightness-200 contrast-125 hover:grayscale-0 transition-all duration-500">
                        <img 
                          src={study.logo} 
                          alt={`${study.title} logo`} 
                          className="h-full object-contain"
                          onError={(e) => {
                            // Fallback if logo fails to load
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {study.tags.map((tag, j) => (
                          <span key={j} className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-primary/10 text-primary border border-primary/20">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-6 font-display group-hover:text-primary transition-colors">{study.title}</h2>
                    <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                      {study.description}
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
