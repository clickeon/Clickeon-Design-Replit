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

export function GrowthEngine() {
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
        <div className="ge-advisory-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px" }}>
          <AdvCard title="GTM Strategy" desc="Where every engagement starts. We assess your goals, markets, and competition — then build the roadmap." items={["Market entry sequencing & prioritisation", "Channel strategy & budget allocation", "Competitive positioning & gap analysis", "Go-to-market roadmap with timelines"]} id="gtm" open={open} setOpen={setOpen} />
          <AdvCard title="Martech & Attribution" desc="Custom stack architecture, CRM, tracking & automation. If your data isn't accurate, everything else is guesswork." items={["Custom technology stack architecture", "CRM integration & data flows", "Tracking & attribution setup", "Automation & reporting infrastructure"]} id="mt" open={open} setOpen={setOpen} />
          <AdvCard title="AI Marketing Automation" desc="Automated workflows that scale your output without scaling your team. 15+ proven systems deployed across fintech." items={["Automated Media Buying Management — replaces 1x Media Buyer & 1x Analyst", "Automated Compliant Content & Ad-Copy — replaces 1x Compliance & 1x Editor", "Analytics & Funnel Drop-off Insights — replaces 1x Data Analyst & 1x Product Analyst", "Ad-Copy & Creative Insights — replaces 1x Editor, 1x Media Buyer & 0.5 Media Buyer"]} id="ai" open={open} setOpen={setOpen} />
        </div>
      </div>

      <div style={{ position: "relative", height: "140px", opacity: vis ? 1 : 0, transition: "opacity 1s 0.6s" }} className="hidden md:block">
        <svg width="100%" height="140" viewBox="0 0 1060 140" preserveAspectRatio="xMidYMid meet" style={{ position: "absolute", top: 0, left: 0, overflow: "visible" }}>
          <defs>
            <filter id="gl"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
            <path id="mergeL" d="M177,0 C177,35 530,30 530,55" />
            <path id="mergeC" d="M530,0 L530,55" />
            <path id="mergeR" d="M883,0 C883,35 530,30 530,55" />
            <path id="splitL" d="M530,55 C480,80 220,95 177,140" />
            <path id="splitC" d="M530,55 L530,140" />
            <path id="splitR" d="M530,55 C580,80 840,95 883,140" />
            <path id="j1" d="M177,0 C177,35 530,30 530,55 C480,80 220,95 177,140" />
            <path id="j2" d="M530,0 L530,55 L530,140" />
            <path id="j3" d="M883,0 C883,35 530,30 530,55 C580,80 840,95 883,140" />
          </defs>
          {["mergeL","mergeC","mergeR","splitL","splitC","splitR"].map((id, i) => (
            <use key={id} href={`#${id}`} stroke="rgba(59,130,246,0.3)" strokeWidth="1.5" fill="none">
              <animate attributeName="stroke-dasharray" from="0,600" to="600,0" dur="1s" begin={`${i < 3 ? 0.7 : 1.4}s`} fill="freeze" />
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
            { k: "e1", n: "01", t: "Paid Media", d: "Performance acquisition across Google, Meta & programmatic.", items: ["Campaign architecture & management", "Audience research & targeting", "Creative assets & landing pages", "AI Influencers & AI Video", "Budget pacing & optimisation"], link: "/services#media-buying" },
            { k: "e2", n: "02", t: "AI & SEO", d: "Own the conversation — in Google, in ChatGPT, in Perplexity.", items: ["Technical SEO audit & optimisation", "AI/LLM citation visibility", "Content strategy & structuring", "Competitor AI benchmarking", "Brand mention tracking across LLMs"], link: "/services#fintech-seo" },
            { k: "e3", n: "03", t: "PR & Distribution", d: "Our owned publisher network — distribution your competitors have to pay for.", items: ["300K+ monthly high-intent readers", "Branded article placements", "Product & platform reviews", "SEO-optimised PR content", "Backlink infrastructure for all engines"], link: "/services#pr-management" },
          ].map((e, i) => (
            <div key={i} onClick={() => setOpen(open === e.k ? null : e.k)} style={{ padding: "28px 22px", borderRadius: "14px", cursor: "pointer", background: open === e.k ? "rgba(59,130,246,0.04)" : "rgba(15,23,42,0.5)", border: open === e.k ? "1px solid rgba(59,130,246,0.4)" : "1px solid rgba(30,41,59,0.6)", borderTop: "4px solid #3b82f6", transition: "all 0.2s" }} data-testid={`card-engine-${e.k}`}>
              <div style={{ display: "flex", alignItems: "baseline", gap: "8px", marginBottom: "10px" }}>
                <span style={{ fontSize: "40px", fontWeight: 900, color: "rgba(59,130,246,0.2)", lineHeight: 1 }}>{e.n}</span>
                <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", color: "#475569" }}>ENGINE</span>
              </div>
              <div style={{ fontSize: "22px", fontWeight: 700, color: "#f1f5f9", marginBottom: "10px" }}>{e.t}</div>
              <p style={{ fontSize: "14px", fontWeight: 300, color: "#94a3b8", lineHeight: 1.55, marginBottom: "10px" }}>{e.d}</p>
              <Exp open={open === e.k} items={e.items} />
              {open === e.k ? (
                <a href={e.link} style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: 600, color: "#3b82f6", marginTop: "12px", textDecoration: "none" }} onClick={(ev) => ev.stopPropagation()} data-testid={`link-engine-${e.k}`}>
                  Learn more →
                </a>
              ) : (
                <div style={{ fontSize: "11px", color: "#475569", fontWeight: 500, marginTop: "8px" }}>click for details →</div>
              )}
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