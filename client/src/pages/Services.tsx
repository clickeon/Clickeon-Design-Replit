import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Search, DollarSign, LayoutGrid, Megaphone, ChevronRight, ArrowRight, Target, BarChart3, Zap, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useEffect, useState } from "react";

function Exp({ open, items }: { open: boolean; items: string[] }) {
  return (
    <div style={{ maxHeight: open ? "260px" : "0", overflow: "hidden", transition: "max-height 0.35s cubic-bezier(0.16,1,0.3,1)" }}>
      <div style={{ borderTop: "1px solid rgba(30,41,59,0.4)", paddingTop: "14px", marginTop: "8px" }}>
        {items.map((d, j) => (
          <div key={j} style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "9px" }}>
            <span style={{ color: "#3b82f6", fontSize: "14px", fontWeight: 700, flexShrink: 0 }}>+</span>
            <span style={{ fontSize: "13px", fontWeight: 400, color: "#cbd5e1" }}>{d}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AdvCard({ title, desc, items, id, open, setOpen }: { title: string; desc: string; items: string[]; id: string; open: string | null; setOpen: (v: string | null) => void }) {
  const isOpen = open === id;
  return (
    <div onClick={() => setOpen(isOpen ? null : id)} style={{ padding: "28px", borderRadius: "14px", cursor: "pointer", background: "linear-gradient(135deg, rgba(59,130,246,0.08) 0%, rgba(15,23,42,0.6) 100%)", border: isOpen ? "1px solid rgba(59,130,246,0.5)" : "1px solid rgba(59,130,246,0.25)", transition: "border-color 0.2s" }} data-testid={`card-advisory-${id}`}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px", flexWrap: "wrap" }}>
        <span style={{ fontSize: "20px", fontWeight: 700, color: "#f1f5f9" }}>{title}</span>
        <span style={{ fontSize: "10px", fontWeight: 600, letterSpacing: "0.1em", color: "#3b82f6", background: "rgba(59,130,246,0.12)", border: "1px solid rgba(59,130,246,0.25)", padding: "4px 12px", borderRadius: "20px" }}>ADVISORY</span>
      </div>
      <p style={{ fontSize: "14px", fontWeight: 300, color: "#94a3b8", lineHeight: 1.6, marginBottom: "10px" }}>{desc}</p>
      <Exp open={isOpen} items={items} />
      <div style={{ fontSize: "11px", color: "#475569", fontWeight: 500, marginTop: "8px" }}>{isOpen ? "click to collapse" : "click for details →"}</div>
    </div>
  );
}

function GrowthEngine() {
  const [open, setOpen] = useState<string | null>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => { setTimeout(() => setVis(true), 300); }, []);

  return (
    <section id="performance-engine" className="scroll-mt-24" style={{ maxWidth: "1060px", width: "100%", margin: "0 auto", padding: "80px 24px" }}>
      <style>{`
        @keyframes gp {
          0%, 100% { box-shadow: 0 0 20px rgba(59,130,246,0.3); }
          50% { box-shadow: 0 0 40px rgba(59,130,246,0.5); }
        }
        @media (max-width: 768px) {
          .ge-engines-grid { grid-template-columns: 1fr !important; }
          .ge-advisory-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
      <h2 style={{ fontSize: "clamp(36px,5vw,52px)", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.03em", color: "#f1f5f9", marginBottom: "6px", opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(12px)", transition: "all 0.6s" }} data-testid="text-growth-engine-title">The Clickeon Growth Engine</h2>
      <p style={{ fontSize: "16px", fontWeight: 300, color: "#64748b", marginBottom: "40px", opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(12px)", transition: "all 0.6s 0.1s" }}>The more engines running, the faster every channel grows.</p>

      <div style={{ marginBottom: "0", opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(16px)", transition: "all 0.6s 0.2s" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
          <div style={{ width: "4px", height: "36px", background: "#3b82f6", borderRadius: "2px" }} />
          <div>
            <h3 style={{ fontSize: "28px", fontWeight: 900, color: "#f1f5f9" }}>Advisory Services</h3>
            <p style={{ fontSize: "14px", fontWeight: 300, color: "#64748b", marginTop: "2px" }}>Strategy & infrastructure — the thinking layer</p>
          </div>
        </div>
        <div className="ge-advisory-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          <AdvCard title="GTM Strategy" desc="Where every engagement starts. We assess your goals, markets, and competition — then build the roadmap." items={["Market entry sequencing & prioritisation", "Channel strategy & budget allocation", "Competitive positioning & gap analysis", "Go-to-market roadmap with timelines"]} id="gtm" open={open} setOpen={setOpen} />
          <AdvCard title="Martech & Attribution" desc="Custom stack architecture, CRM, tracking & automation. If your data isn't accurate, everything else is guesswork." items={["Custom technology stack architecture", "CRM integration & data flows", "Tracking & attribution setup", "Automation & reporting infrastructure"]} id="mt" open={open} setOpen={setOpen} />
        </div>
      </div>

      <div style={{ position: "relative", height: "140px", opacity: vis ? 1 : 0, transition: "opacity 1s 0.6s" }} className="hidden md:block">
        <svg width="100%" height="140" viewBox="0 0 1060 140" preserveAspectRatio="xMidYMid meet" style={{ position: "absolute", top: 0, left: 0, overflow: "visible" }}>
          <defs>
            <filter id="gl"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
            <path id="mergeL" d="M265,0 C265,35 530,30 530,55" />
            <path id="mergeR" d="M795,0 C795,35 530,30 530,55" />
            <path id="splitL" d="M530,55 C480,80 220,95 177,140" />
            <path id="splitC" d="M530,55 L530,140" />
            <path id="splitR" d="M530,55 C580,80 840,95 883,140" />
            <path id="j1" d="M265,0 C265,35 530,30 530,55 C480,80 220,95 177,140" />
            <path id="j2" d="M795,0 C795,35 530,30 530,55 L530,140" />
            <path id="j3" d="M265,0 C265,35 530,30 530,55 C580,80 840,95 883,140" />
          </defs>
          {["mergeL","mergeR","splitL","splitC","splitR"].map((id, i) => (
            <use key={id} href={`#${id}`} stroke="rgba(59,130,246,0.3)" strokeWidth="1.5" fill="none">
              <animate attributeName="stroke-dasharray" from="0,600" to="600,0" dur="1s" begin={`${i < 2 ? 0.7 : 1.4}s`} fill="freeze" />
            </use>
          ))}
          <circle cx="530" cy="55" r="5" fill="#3b82f6" opacity="0" filter="url(#gl)">
            <animate attributeName="opacity" from="0" to="0.3" dur="0.4s" begin="1.3s" fill="freeze" />
            <animate attributeName="r" values="5;7;5" dur="3s" repeatCount="indefinite" begin="1.7s" />
          </circle>
          {[
            { href: "#j1", dur: "5s", begin: "2s" },
            { href: "#j2", dur: "4.5s", begin: "4s" },
            { href: "#j3", dur: "5s", begin: "6s" },
          ].map((a, i) => (
            <g key={i} filter="url(#gl)">
              <line x1="-12" y1="0" x2="0" y2="0" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" opacity="0.9">
                <animateMotion dur={a.dur} repeatCount="indefinite" begin={a.begin} rotate="auto">
                  <mpath href={a.href} />
                </animateMotion>
              </line>
              <polygon points="0,-4 8,0 0,4" fill="#3b82f6" opacity="0.9">
                <animateMotion dur={a.dur} repeatCount="indefinite" begin={a.begin} rotate="auto">
                  <mpath href={a.href} />
                </animateMotion>
              </polygon>
            </g>
          ))}
        </svg>
      </div>

      <div className="block md:hidden" style={{ height: "40px" }} />

      <div style={{ opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(16px)", transition: "all 0.6s 0.7s" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
          <div style={{ width: "4px", height: "36px", background: "#3b82f6", borderRadius: "2px" }} />
          <div>
            <h3 style={{ fontSize: "28px", fontWeight: 900, color: "#f1f5f9" }}>Execution Engines</h3>
            <p style={{ fontSize: "14px", fontWeight: 300, color: "#64748b", marginTop: "2px" }}>Activate one, two, or all three — they compound</p>
          </div>
        </div>
        <div className="ge-engines-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "16px" }}>
          {[
            { k: "e1", n: "01", t: "Paid Media", d: "Performance acquisition across Google, Meta & programmatic.", items: ["Campaign architecture & management", "Audience research & targeting", "Creative assets & landing pages", "AI Influencers & AI Video", "Budget pacing & optimisation"] },
            { k: "e2", n: "02", t: "AI & SEO", d: "Own the conversation — in Google, in ChatGPT, in Perplexity.", items: ["Technical SEO audit & optimisation", "AI/LLM citation visibility", "Content strategy & structuring", "Competitor AI benchmarking", "Brand mention tracking across LLMs"] },
            { k: "e3", n: "03", t: "PR & Distribution", d: "Our owned publisher network — distribution your competitors have to pay for.", items: ["300K+ monthly high-intent readers", "Branded article placements", "Product & platform reviews", "SEO-optimised PR content", "Backlink infrastructure for all engines"] },
          ].map((e, i) => (
            <div key={i} onClick={() => setOpen(open === e.k ? null : e.k)} style={{ padding: "28px 22px", borderRadius: "14px", cursor: "pointer", background: open === e.k ? "rgba(59,130,246,0.04)" : "rgba(15,23,42,0.5)", border: open === e.k ? "1px solid rgba(59,130,246,0.4)" : "1px solid rgba(30,41,59,0.6)", borderTop: "4px solid #3b82f6", transition: "all 0.2s" }} data-testid={`card-engine-${e.k}`}>
              <div style={{ display: "flex", alignItems: "baseline", gap: "8px", marginBottom: "10px" }}>
                <span style={{ fontSize: "40px", fontWeight: 900, color: "rgba(59,130,246,0.2)", lineHeight: 1 }}>{e.n}</span>
                <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", color: "#475569" }}>ENGINE</span>
              </div>
              <div style={{ fontSize: "22px", fontWeight: 700, color: "#f1f5f9", marginBottom: "10px" }}>{e.t}</div>
              <p style={{ fontSize: "14px", fontWeight: 300, color: "#94a3b8", lineHeight: 1.55, marginBottom: "10px" }}>{e.d}</p>
              <Exp open={open === e.k} items={e.items} />
              <div style={{ fontSize: "11px", color: "#475569", fontWeight: 500, marginTop: "8px" }}>{open === e.k ? "click to collapse" : "click for details →"}</div>
            </div>
          ))}
        </div>
      </div>

      <p style={{ fontSize: "13px", fontWeight: 300, color: "#475569", fontStyle: "italic", marginTop: "32px", textAlign: "center", opacity: vis ? 1 : 0, transition: "opacity 0.6s 1.2s" }}>Advisory services available as standalone engagements or bundled with any engine combination.</p>

      <div style={{ textAlign: "center", marginTop: "48px", opacity: vis ? 1 : 0, transition: "opacity 0.6s 1.4s" }}>
        <a href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: "16px", background: "#3b82f6", borderRadius: "14px", padding: "18px 40px", cursor: "pointer", textDecoration: "none", animation: "gp 3s infinite" }} data-testid="button-engine-cta">
          <span style={{ fontSize: "20px", fontWeight: 700, color: "#0b0f1a" }}>Start Your Performance Engine</span>
        </a>
      </div>
    </section>
  );
}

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
