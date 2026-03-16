import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GrowthEngine } from "@/components/GrowthEngine";
import { motion } from "framer-motion";
import { Search, DollarSign, LayoutGrid, Megaphone, ChevronRight, ArrowRight, Target, BarChart3, Zap, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useEffect, useState } from "react";

const services = [
  {
    id: "fintech-seo",
    icon: Search,
    title: "Fintech SEO",
    tagline: "Dominate Search Results in Financial Markets",
    description: "We build E-E-A-T compliant SEO strategies specifically for regulated financial brands. Our approach targets high-value keywords that drive qualified traffic — traders, investors, and decision-makers actively searching for financial products and services.",
    deliverables: [
      "Technical SEO audits & architecture optimization",
      "High-intent keyword strategy for financial verticals",
      "E-E-A-T content creation & authority building",
      "Link acquisition from trusted financial publications",
      "LLM visibility & AI search optimization",
      "Monthly performance reporting & strategy iteration"
    ]
  },
  {
    id: "media-buying",
    icon: DollarSign,
    title: "Media Buying",
    tagline: "High-ROI Paid Campaigns for Financial Brands",
    description: "We navigate the complexities of financial advertising across Google, Meta, programmatic networks, and niche financial platforms. Our media buying strategies are engineered for maximum ROI, with deep expertise in the compliance requirements unique to Forex, Crypto, and Fintech advertising.",
    deliverables: [
      "Google Ads & Microsoft Ads campaign management",
      "Meta & social media paid advertising",
      "Programmatic & native ad placements",
      "Financial compliance ad copy & creative",
      "Multi-geo campaign targeting & localization",
      "Attribution modeling & budget optimization"
    ]
  },
  {
    id: "martech",
    icon: LayoutGrid,
    title: "Martech",
    tagline: "Streamline Your Funnel with Smart Technology",
    description: "We implement, integrate, and optimize the marketing technology stack that powers your growth. From CRM setup to attribution tracking and marketing automation, we ensure your tools work together to convert leads into depositing clients at scale.",
    deliverables: [
      "CRM implementation & optimization",
      "Marketing automation workflows",
      "Attribution tracking & analytics setup",
      "Conversion rate optimization (CRO)",
      "Lead scoring & segmentation",
      "Data pipeline & reporting dashboards"
    ]
  },
  {
    id: "pr-management",
    icon: Megaphone,
    title: "PR Management",
    tagline: "Authority Building Through Strategic Placements",
    description: "Leverage our exclusive publisher network and direct relationships with financial media outlets to secure high-impact placements. We manage your brand's presence across dozens of trusted financial news sites, driving authority, trust signals, and qualified referral traffic.",
    deliverables: [
      "Sponsored content on financial news sites",
      "Press release distribution to financial media",
      "Exclusive publisher network access",
      "Brand mention monitoring & management",
      "Thought leadership placement strategy",
      "Backlink acquisition from high-DA financial sites"
    ]
  }
];

const process = [
  {
    step: "01",
    title: "Audit & Discovery",
    description: "We analyze your current position, competitors, and market opportunities to identify the highest-impact strategies."
  },
  {
    step: "02",
    title: "Strategy & Planning",
    description: "We build a custom roadmap tailored to your goals, budget, and target markets with clear KPIs and timelines."
  },
  {
    step: "03",
    title: "Execution & Scaling",
    description: "We launch campaigns, implement technology, and aggressively scale what works — cutting what doesn't."
  },
  {
    step: "04",
    title: "Reporting & Optimization",
    description: "Continuous performance tracking with transparent reporting. We iterate fast to maximize your ROI."
  }
];

export default function Services() {
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.slice(1);
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 300);
    }
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      <Navbar />

      <main className="pt-32 pb-24">
        <GrowthEngine />

        <section className="container mx-auto px-6 mb-24 mt-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 font-display" data-testid="text-services-title">Scale Faster in <span className="text-gradient-primary">Financial Markets</span></h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              Specialized marketing services built exclusively for Forex, Crypto, and Fintech brands. We combine deep industry expertise with aggressive growth tactics to deliver measurable results.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none h-12 px-8 text-base" data-testid="button-services-cta">
                Get Your Strategy
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </section>

        {services.map((service, index) => (
          <section
            key={service.id}
            id={service.id}
            className={`py-20 ${index % 2 === 0 ? "bg-white/[0.02]" : "bg-background"} border-t border-white/5 scroll-mt-24`}
            data-testid={`section-service-${service.id}`}
          >
            <div className="container mx-auto px-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <div className="grid lg:grid-cols-2 gap-12 items-start">
                  <div>
                    <div className="mb-6 p-4 bg-primary/10 w-fit text-primary">
                      <service.icon size={32} />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-3 font-display">{service.title}</h2>
                    <p className="text-primary text-sm font-bold uppercase tracking-widest mb-6">{service.tagline}</p>
                    <p className="text-muted-foreground leading-relaxed text-lg mb-8">
                      {service.description}
                    </p>
                    <Link href="/contact">
                      <span className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-primary hover:text-white transition-colors cursor-pointer">
                        Discuss This Service <ChevronRight size={14} className="ml-1" />
                      </span>
                    </Link>
                  </div>

                  <div className="border border-white/10 bg-white/[0.03] p-8">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-primary mb-6">Key Deliverables</h3>
                    <ul className="space-y-4">
                      {service.deliverables.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className="w-1.5 h-1.5 bg-primary mt-2 shrink-0"></div>
                          <span className="text-muted-foreground text-sm leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        ))}

        <section className="py-24 bg-secondary/10 border-t border-white/5">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 font-display">How We <span className="text-gradient-primary">Work</span></h2>
              <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                A proven process designed for speed and precision in financial markets.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {process.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative p-8 border border-white/10 bg-white/[0.03] group hover:border-primary/30 transition-all"
                >
                  <div className="text-5xl font-bold font-display text-primary/20 group-hover:text-primary/40 transition-colors mb-4">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-bold mb-3 font-display">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 border-t border-white/5">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 font-display">Why <span className="text-gradient-primary">Clickeon</span></h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Target, title: "Fintech-Only Focus", desc: "We don't do generic marketing. Every strategy is built for the unique demands of financial markets." },
                { icon: BarChart3, title: "Data-Driven Decisions", desc: "Every campaign is tracked, measured, and optimized based on hard performance data — not guesswork." },
                { icon: Zap, title: "Aggressive Scaling", desc: "We move fast. Our strategies are designed for high-velocity growth in competitive financial markets." },
                { icon: Users, title: "In-House Publisher Network", desc: "Access our exclusive portfolio of financial websites capturing high-intent organic and LLM traffic." }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="p-8 border border-white/10 bg-white/5 hover:border-primary/30 transition-all group"
                >
                  <div className="mb-4 p-3 bg-white/5 w-fit group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                    <item.icon size={24} />
                  </div>
                  <h3 className="text-lg font-bold mb-3 font-display">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 bg-primary/5 border-t border-white/5">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 font-display">Ready to <span className="text-gradient-primary">Scale</span>?</h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8 leading-relaxed">
              Let's discuss how we can accelerate your growth in financial markets. Book a free strategy consultation with our team.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none h-14 px-10 text-base uppercase tracking-widest font-bold" data-testid="button-services-bottom-cta">
                Book Your Consultation
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
