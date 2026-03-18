import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GrowthEngine } from "@/components/GrowthEngine";
import { motion, AnimatePresence } from "framer-motion";
import { Search, DollarSign, LayoutGrid, Megaphone, ChevronRight, ArrowRight, Target, BarChart3, Zap, Users, Compass, Bot, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useEffect, useState, useRef } from "react";

const allServices = [
  {
    id: "gtm-strategy",
    icon: Compass,
    title: "GTM Strategy",
    tagline: "Go-to-Market Planning for Financial Brands",
    description: "Where every engagement starts. We assess your goals, markets, and competition — then build the roadmap. Our GTM strategies are tailored for the unique regulatory and competitive landscape of Forex, Crypto, and Fintech.",
    deliverables: [
      "Market entry sequencing & prioritisation",
      "Channel strategy & budget allocation",
      "Competitive positioning & gap analysis",
      "Go-to-market roadmap with timelines"
    ]
  },
  {
    id: "fintech-seo",
    icon: Search,
    title: "Fintech SEO",
    tagline: "Dominate Search Results in Financial Markets",
    description: "We build E-E-A-T compliant SEO strategies specifically for regulated financial brands. Our approach targets high-value keywords that drive qualified traffic — traders, investors, and decision-makers actively searching for financial products and services. Own the conversation in Google, ChatGPT, and Perplexity.",
    deliverables: [
      "Technical SEO audits & architecture optimization",
      "High-intent keyword strategy for financial verticals",
      "E-E-A-T content creation & authority building",
      "Link acquisition from trusted financial publications",
      "LLM visibility & AI search optimization",
      "AI/LLM citation visibility & competitor benchmarking",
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
      "AI Influencers & AI Video",
      "Multi-geo campaign targeting & localization",
      "Attribution modeling & budget optimization"
    ]
  },
  {
    id: "martech",
    icon: LayoutGrid,
    title: "Martech & Attribution",
    tagline: "Streamline Your Funnel with Smart Technology",
    description: "We implement, integrate, and optimize the marketing technology stack that powers your growth. From CRM setup to attribution tracking and marketing automation, we ensure your tools work together to convert leads into depositing clients at scale. If your data isn't accurate, everything else is guesswork.",
    deliverables: [
      "Custom technology stack architecture",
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
    title: "PR & Distribution",
    tagline: "Authority Building Through Strategic Placements",
    description: "Leverage our exclusive publisher network and direct relationships with financial media outlets to secure high-impact placements. We manage your brand's presence across dozens of trusted financial news sites, driving authority, trust signals, and qualified referral traffic. Our owned publisher network provides distribution your competitors have to pay for.",
    deliverables: [
      "Sponsored content on financial news sites",
      "Press release distribution to financial media",
      "Exclusive publisher network access (300K+ monthly readers)",
      "Brand mention monitoring & management",
      "Thought leadership placement strategy",
      "SEO-optimised PR content",
      "Backlink acquisition from high-DA financial sites"
    ]
  },
  {
    id: "ai-automation",
    icon: Bot,
    title: "AI Marketing Automation",
    tagline: "Scale Output Without Scaling Your Team",
    description: "Automated workflows that scale your output without scaling your team. 15+ proven systems deployed across fintech. We leverage AI to supercharge every channel — from content creation to audience segmentation and reporting.",
    deliverables: [
      "Lead nurturing & drip campaigns",
      "Dynamic content personalisation",
      "Automated reporting & alerts",
      "AI-powered audience segmentation",
      "Workflow automation across channels"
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
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const [showGrowthEngine, setShowGrowthEngine] = useState(false);
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const growthEngineRef = useRef<HTMLDivElement | null>(null);

  const handleHash = (hash: string) => {
    if (!hash) return;
    const id = hash.replace("#", "");

    if (id === "performance-engine") {
      setShowGrowthEngine(true);
      setTimeout(() => {
        growthEngineRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 400);
      return;
    }

    const matchingService = allServices.find(s => s.id === id);
    if (matchingService) {
      setExpandedCard(id);
      setTimeout(() => {
        const el = cardRefs.current[id];
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 400);
    }
  };

  useEffect(() => {
    handleHash(window.location.hash);

    const onHashChange = () => handleHash(window.location.hash);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const handleCardClick = (id: string) => {
    setExpandedCard(prev => prev === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      <Navbar />

      <main className="pt-32 pb-24">
        <section className="container mx-auto px-6 mb-16">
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

        <section ref={growthEngineRef} className="container mx-auto px-6 mb-16 scroll-mt-28">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <button
              onClick={() => setShowGrowthEngine(!showGrowthEngine)}
              className="group flex items-center gap-3 px-6 py-4 border border-white/10 bg-white/[0.03] hover:border-primary/40 hover:bg-primary/5 transition-all duration-300 w-full md:w-auto cursor-pointer"
              data-testid="button-toggle-growth-engine"
            >
              <Zap className="w-5 h-5 text-primary" />
              <span className="text-sm font-bold uppercase tracking-widest text-foreground group-hover:text-primary transition-colors">
                {showGrowthEngine ? "Hide Growth Engine" : "See How It All Connects"}
              </span>
              <motion.div
                animate={{ rotate: showGrowthEngine ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronDown className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </motion.div>
            </button>
          </motion.div>

          <AnimatePresence>
            {showGrowthEngine && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="pt-4">
                  <GrowthEngine />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        <section className="container mx-auto px-6 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4 font-display" data-testid="text-services-grid-title">Our <span className="text-gradient-primary">Services</span></h2>
            <p className="text-muted-foreground max-w-2xl leading-relaxed">
              Full-spectrum marketing capabilities built for the unique demands of financial markets. Click any service to explore details and deliverables.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allServices.map((service, index) => {
              const isExpanded = expandedCard === service.id;
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.id}
                  ref={(el) => { cardRefs.current[service.id] = el; }}
                  id={service.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className={`scroll-mt-28 border bg-white/[0.03] cursor-pointer transition-colors duration-300 ${
                    isExpanded
                      ? "border-primary/50 bg-primary/[0.04] col-span-1 md:col-span-2 lg:col-span-2"
                      : "border-white/10 hover:border-primary/30"
                  }`}
                  onClick={() => handleCardClick(service.id)}
                  data-testid={`card-service-${service.id}`}
                >
                  <div className="p-6 md:p-8">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 transition-colors duration-300 ${
                        isExpanded ? "bg-primary/20 text-primary" : "bg-white/5 text-muted-foreground"
                      }`}>
                        <Icon size={24} />
                      </div>
                      <motion.div
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-muted-foreground"
                      >
                        <ChevronDown size={18} />
                      </motion.div>
                    </div>

                    <h3 className="text-xl font-bold mb-2 font-display" data-testid={`text-service-title-${service.id}`}>{service.title}</h3>
                    <p className="text-primary text-xs font-bold uppercase tracking-widest mb-3">{service.tagline}</p>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pt-4 border-t border-white/10">
                            <p className="text-muted-foreground leading-relaxed mb-6">
                              {service.description}
                            </p>

                            <div className="mb-6">
                              <h4 className="text-xs font-bold uppercase tracking-widest text-primary mb-4">Key Deliverables</h4>
                              <ul className="space-y-3">
                                {service.deliverables.map((item, i) => (
                                  <li key={i} className="flex items-start gap-3">
                                    <div className="w-1.5 h-1.5 bg-primary mt-2 shrink-0"></div>
                                    <span className="text-muted-foreground text-sm leading-relaxed">{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <Link href="/contact">
                              <span
                                className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-primary hover:text-white transition-colors cursor-pointer"
                                onClick={(e) => e.stopPropagation()}
                                data-testid={`link-discuss-${service.id}`}
                              >
                                Discuss This Service <ChevronRight size={14} className="ml-1" />
                              </span>
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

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