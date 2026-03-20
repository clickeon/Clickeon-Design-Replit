import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";

function ExpandedItems({ open, items }: { open: boolean; items: string[] }) {
  return (
    <div style={{ maxHeight: open ? "320px" : "0", overflow: "hidden", transition: "max-height 0.35s cubic-bezier(0.16,1,0.3,1)" }}>
      <div className="border-t border-white/5 pt-4 mt-3 space-y-2">
        {items.map((d, j) => (
          <div key={j} className="flex items-start gap-3">
            <span className="text-primary font-bold text-xs shrink-0 mt-0.5">—</span>
            <span className="text-sm text-muted-foreground leading-relaxed">{d}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AdvisoryCard({
  title, desc, items, id, open, setOpen
}: {
  title: string; desc: string; items: string[]; id: string;
  open: string | null; setOpen: (v: string | null) => void;
}) {
  const isOpen = open === id;
  return (
    <div
      onClick={() => setOpen(isOpen ? null : id)}
      className={`p-7 border cursor-pointer transition-all duration-200 bg-secondary/20 hover:bg-secondary/30 ${isOpen ? "border-primary/40" : "border-white/5 hover:border-primary/20"}`}
      data-testid={`card-advisory-${id}`}
    >
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-primary/10 text-primary border border-primary/20">
          ADVISORY
        </span>
      </div>
      <h4 className="text-lg font-bold font-display text-foreground mb-3">{title}</h4>
      <p className="text-sm text-muted-foreground leading-relaxed mb-3">{desc}</p>
      <ExpandedItems open={isOpen} items={items} />
      <div className="flex items-center gap-1 mt-3 text-[11px] font-semibold uppercase tracking-widest text-primary/50">
        <ChevronDown size={12} className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
        {isOpen ? "Collapse" : "Details"}
      </div>
    </div>
  );
}

export function GrowthEngine() {
  const [open, setOpen] = useState<string | null>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => { setTimeout(() => setVis(true), 300); }, []);

  const fadeIn = (delay = 0) => ({
    opacity: vis ? 1 : 0,
    transform: vis ? "translateY(0)" : "translateY(16px)",
    transition: `opacity 0.6s ${delay}s, transform 0.6s ${delay}s`,
  });

  return (
    <section id="performance-engine" className="scroll-mt-24 py-24 border-t border-white/5">
      <style>{`
        @media (max-width: 768px) {
          .ge-engines-grid { grid-template-columns: 1fr !important; }
          .ge-advisory-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <div className="container mx-auto px-6">

        {/* Header */}
        <div style={fadeIn(0)} className="mb-16">
          <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-primary/10 text-primary border border-primary/20 mb-6 inline-block">
            How We Scale You
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-4" data-testid="text-growth-engine-title">
            The Clickeon <span className="text-primary">Growth Engine</span>
          </h2>
          <p className="text-muted-foreground max-w-xl leading-relaxed">
            Advisory services provide strategy and infrastructure — the thinking layer. Execution engines activate one, two, or all three. The more engines running, the faster every channel grows.
          </p>
        </div>

        {/* Advisory Services */}
        <div style={fadeIn(0.15)} className="mb-0">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-px h-8 bg-primary" />
            <div>
              <h3 className="text-xl font-bold font-display text-foreground">Advisory Services</h3>
              <p className="text-xs text-muted-foreground uppercase tracking-widest mt-0.5">Strategy & Infrastructure — The Thinking Layer</p>
            </div>
          </div>
          <div className="ge-advisory-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px" }}>
            <AdvisoryCard title="GTM Strategy" desc="Where every engagement starts. We assess your goals, markets, and competition — then build the roadmap." items={["Market entry sequencing & prioritisation", "Channel strategy & budget allocation", "Competitive positioning & gap analysis", "Go-to-market roadmap with timelines"]} id="gtm" open={open} setOpen={setOpen} />
            <AdvisoryCard title="Martech & Attribution" desc="Custom stack architecture, CRM, tracking & automation. If your data isn't accurate, everything else is guesswork." items={["Custom technology stack architecture", "CRM integration & data flows", "Tracking & attribution setup", "Automation & reporting infrastructure"]} id="mt" open={open} setOpen={setOpen} />
            <AdvisoryCard title="AI Marketing Automation" desc="Automated workflows that scale your output without scaling your team. 15+ proven systems deployed across fintech." items={["Automated Media Buying Management — replaces 1x Media Buyer & 1x Analyst", "Automated Compliant Content & Ad-Copy — replaces 1x Compliance & 1x Editor", "Analytics & Funnel Drop-off Insights — replaces 1x Data Analyst & 1x Product Analyst", "Ad-Copy & Creative Insights — replaces 1x Editor, 1x Media Buyer & 0.5 Media Buyer"]} id="ai" open={open} setOpen={setOpen} />
          </div>
        </div>

        {/* Flow Lines SVG */}
        <div style={{ position: "relative", height: "120px", opacity: vis ? 1 : 0, transition: "opacity 1s 0.5s" }} className="hidden md:block">
          <svg width="100%" height="120" viewBox="0 0 1060 120" preserveAspectRatio="xMidYMid meet" style={{ position: "absolute", top: 0, left: 0, overflow: "visible" }}>
            <defs>
              <filter id="gl2"><feGaussianBlur stdDeviation="2" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
              <path id="mL" d="M177,0 C177,30 530,25 530,50" />
              <path id="mC" d="M530,0 L530,50" />
              <path id="mR" d="M883,0 C883,30 530,25 530,50" />
              <path id="sL" d="M530,50 C480,70 220,85 177,120" />
              <path id="sC" d="M530,50 L530,120" />
              <path id="sR" d="M530,50 C580,70 840,85 883,120" />
              <path id="j1" d="M177,0 C177,30 530,25 530,50 C480,70 220,85 177,120" />
              <path id="j2" d="M530,0 L530,50 L530,120" />
              <path id="j3" d="M883,0 C883,30 530,25 530,50 C580,70 840,85 883,120" />
            </defs>
            {["mL","mC","mR","sL","sC","sR"].map((id, i) => (
              <use key={id} href={`#${id}`} stroke="rgba(77,216,224,0.25)" strokeWidth="1" fill="none">
                <animate attributeName="stroke-dasharray" from="0,600" to="600,0" dur="1s" begin={`${i < 3 ? 0.6 : 1.2}s`} fill="freeze" />
              </use>
            ))}
            <circle cx="530" cy="50" r="4" fill="#4DD8E0" opacity="0" filter="url(#gl2)">
              <animate attributeName="opacity" from="0" to="0.5" dur="0.4s" begin="1.1s" fill="freeze" />
              <animate attributeName="r" values="4;6;4" dur="3s" repeatCount="indefinite" begin="1.5s" />
            </circle>
            {[
              { href: "#j1", dur: "5s", begin: "2s" },
              { href: "#j2", dur: "4.5s", begin: "3.5s" },
              { href: "#j3", dur: "5s", begin: "5s" },
            ].map((a, i) => (
              <g key={i} filter="url(#gl2)">
                <line x1="-10" y1="0" x2="0" y2="0" stroke="#4DD8E0" strokeWidth="2" strokeLinecap="round" opacity="0.8">
                  <animateMotion dur={a.dur} repeatCount="indefinite" begin={a.begin} rotate="auto">
                    <mpath href={a.href} />
                  </animateMotion>
                </line>
                <polygon points="0,-3 7,0 0,3" fill="#4DD8E0" opacity="0.8">
                  <animateMotion dur={a.dur} repeatCount="indefinite" begin={a.begin} rotate="auto">
                    <mpath href={a.href} />
                  </animateMotion>
                </polygon>
              </g>
            ))}
          </svg>
        </div>

        <div className="block md:hidden h-8" />

        {/* Execution Engines */}
        <div style={fadeIn(0.6)}>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-px h-8 bg-primary" />
            <div>
              <h3 className="text-xl font-bold font-display text-foreground">Execution Engines</h3>
              <p className="text-xs text-muted-foreground uppercase tracking-widest mt-0.5">Activate one, two, or all three — they compound</p>
            </div>
          </div>
          <div className="ge-engines-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "12px" }}>
            {[
              { k: "e1", n: "01", t: "Paid Media", d: "Performance acquisition across Google, Meta & programmatic.", items: ["Campaign architecture & management", "Audience research & targeting", "Creative assets & landing pages", "AI Influencers & AI Video", "Budget pacing & optimisation"], link: "/services#media-buying" },
              { k: "e2", n: "02", t: "AI & SEO", d: "Own the conversation — in Google, in ChatGPT, in Perplexity.", items: ["Technical SEO audit & optimisation", "AI/LLM citation visibility", "Content strategy & structuring", "Competitor AI benchmarking", "Brand mention tracking across LLMs"], link: "/services#fintech-seo" },
              { k: "e3", n: "03", t: "PR & Distribution", d: "Our owned publisher network — distribution your competitors have to pay for.", items: ["300K+ monthly high-intent readers", "Branded article placements", "Product & platform reviews", "SEO-optimised PR content", "Backlink infrastructure for all engines"], link: "/services#pr-management" },
            ].map((e) => {
              const isOpen = open === e.k;
              return (
                <div
                  key={e.k}
                  onClick={() => setOpen(isOpen ? null : e.k)}
                  className={`p-7 border-t-2 border-l border-r border-b cursor-pointer transition-all duration-200 ${isOpen ? "border-t-primary border-l-primary/20 border-r-primary/20 border-b-primary/20 bg-primary/[0.04]" : "border-t-primary/40 border-l-white/5 border-r-white/5 border-b-white/5 bg-secondary/20 hover:bg-secondary/30 hover:border-t-primary"}`}
                  data-testid={`card-engine-${e.k}`}
                >
                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-4xl font-bold font-display text-primary/15 leading-none">{e.n}</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/50">ENGINE</span>
                  </div>
                  <h4 className="text-xl font-bold font-display text-foreground mb-2">{e.t}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-2">{e.d}</p>
                  <ExpandedItems open={isOpen} items={e.items} />
                  {isOpen ? (
                    <a
                      href={e.link}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-primary hover:text-foreground transition-colors mt-4"
                      onClick={(ev) => ev.stopPropagation()}
                      data-testid={`link-engine-${e.k}`}
                    >
                      Full Service Detail <ArrowRight size={12} />
                    </a>
                  ) : (
                    <div className="flex items-center gap-1 mt-3 text-[11px] font-semibold uppercase tracking-widest text-primary/50">
                      <ChevronDown size={12} />Details
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer note + CTA */}
        <div style={{ opacity: vis ? 1 : 0, transition: "opacity 0.6s 1.1s" }}>
          <p className="text-xs text-muted-foreground/50 italic text-center mt-10 mb-10">
            Advisory services available as standalone engagements or bundled with any engine combination.
          </p>
          <div className="flex justify-center">
            <Link href="/contact">
              <Button className="rounded-none h-12 px-10 uppercase tracking-widest text-xs font-bold" data-testid="button-engine-cta">
                Start Your Growth Engine
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
