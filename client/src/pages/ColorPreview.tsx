import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Zap, TrendingUp, Shield, BarChart3 } from "lucide-react";

const CYAN = "#4DD8E0";
const BLUE = "#3B82F6";
const GREEN = "#22C55E";
const AMBER = "#F59E0B";

const MUTED = "#8B95A8";

export default function ColorPreview() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      <Navbar />
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-6">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mb-20"
          >
            <p className="text-xs font-bold uppercase tracking-[0.3em] mb-4" style={{ color: AMBER }}>
              COLOR PALETTE PREVIEW
            </p>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 font-display">
              <span style={{
                backgroundImage: `linear-gradient(135deg, ${BLUE}, ${CYAN})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}>
                Expanded Palette
              </span>{" "}
              Preview.
            </h1>
            <p className="text-xl leading-relaxed" style={{ color: MUTED }}>
              Comparing the current 2-color scheme against a richer 4-color system. 
              Same dark institutional aesthetic — more visual hierarchy.
            </p>
          </motion.div>

          <section className="mb-24">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] mb-2" style={{ color: MUTED }}>SECTION 01</h2>
            <h3 className="text-2xl md:text-3xl font-bold mb-10 font-display">Color Swatches</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { name: "Electric Cyan", hex: CYAN, role: "Primary CTA / Accent" },
                { name: "Institutional Blue", hex: BLUE, role: "Secondary / Links" },
                { name: "Signal Green", hex: GREEN, role: "Growth / Success" },
                { name: "Amber Gold", hex: AMBER, role: "Badges / Warnings" },
              ].map((c) => (
                <div key={c.hex} className="glass-panel p-5 border-white/5">
                  <div className="w-full h-16 mb-4" style={{ backgroundColor: c.hex }} />
                  <p className="text-sm font-bold font-display">{c.name}</p>
                  <p className="text-xs mt-1" style={{ color: MUTED }}>{c.hex}</p>
                  <p className="text-xs mt-1" style={{ color: MUTED }}>{c.role}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-24">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] mb-2" style={{ color: MUTED }}>SECTION 02</h2>
            <h3 className="text-2xl md:text-3xl font-bold mb-10 font-display">Before / After Comparison</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="glass-panel p-8 border-white/5">
                <p className="text-xs font-bold uppercase tracking-[0.3em] mb-6" style={{ color: CYAN }}>CURRENT — 2 COLORS</p>
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 border" style={{ backgroundColor: `${CYAN}15`, color: CYAN, borderColor: `${CYAN}33` }}>Paid Media</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 border" style={{ backgroundColor: `${CYAN}15`, color: CYAN, borderColor: `${CYAN}33` }}>SEO</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 border" style={{ backgroundColor: `${CYAN}15`, color: CYAN, borderColor: `${CYAN}33` }}>GTM</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 size={18} style={{ color: CYAN }} />
                    <span className="text-sm font-medium">SEA Regional Dominance</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 size={18} style={{ color: CYAN }} />
                    <span className="text-sm font-medium">Automated Scalability</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 size={18} style={{ color: CYAN }} />
                    <span className="text-sm font-medium">Profitable Market Scaling</span>
                  </div>
                  <div className="mt-6 flex gap-3">
                    <button className="h-10 px-6 text-xs font-bold uppercase tracking-widest" style={{ backgroundColor: CYAN, color: "#171B24" }}>Find Out More</button>
                    <button className="h-10 px-6 text-xs font-bold uppercase tracking-widest border" style={{ borderColor: CYAN, color: CYAN }}>Learn More</button>
                  </div>
                  <p className="text-xs mt-3" style={{ color: MUTED }}>Everything cyan — tags, checkmarks, buttons all blend together.</p>
                </div>
              </div>

              <div className="glass-panel p-8" style={{ borderColor: `${BLUE}33` }}>
                <p className="text-xs font-bold uppercase tracking-[0.3em] mb-6" style={{ color: GREEN }}>EXPANDED — 4 COLORS</p>
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 border" style={{ backgroundColor: `${BLUE}15`, color: BLUE, borderColor: `${BLUE}33` }}>Paid Media</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 border" style={{ backgroundColor: `${CYAN}15`, color: CYAN, borderColor: `${CYAN}33` }}>SEO</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 border" style={{ backgroundColor: `${GREEN}15`, color: GREEN, borderColor: `${GREEN}33` }}>GTM</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 size={18} style={{ color: GREEN }} />
                    <span className="text-sm font-medium">SEA Regional Dominance</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 size={18} style={{ color: GREEN }} />
                    <span className="text-sm font-medium">Automated Scalability</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 size={18} style={{ color: GREEN }} />
                    <span className="text-sm font-medium">Profitable Market Scaling</span>
                  </div>
                  <div className="mt-6 flex gap-3">
                    <button className="h-10 px-6 text-xs font-bold uppercase tracking-widest" style={{ backgroundColor: CYAN, color: "#171B24" }}>Find Out More</button>
                    <button className="h-10 px-6 text-xs font-bold uppercase tracking-widest border" style={{ borderColor: BLUE, color: BLUE }}>Learn More</button>
                  </div>
                  <p className="text-xs mt-3" style={{ color: MUTED }}>Distinct hierarchy — green for success, blue for secondary, cyan for primary CTA.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-24">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] mb-2" style={{ color: MUTED }}>SECTION 03</h2>
            <h3 className="text-2xl md:text-3xl font-bold mb-10 font-display">Stats Row — Multi-Color</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { value: "$20M+", label: "Managed Ad Spend", color: CYAN, icon: BarChart3 },
                { value: "50+", label: "Clients Scaled", color: BLUE, icon: TrendingUp },
                { value: "+340%", label: "Avg. ROI Increase", color: GREEN, icon: Zap },
                { value: "30+", label: "Countries Reached", color: AMBER, icon: Shield },
              ].map((stat) => (
                <div key={stat.label} className="glass-panel p-6 border-white/5 text-center">
                  <stat.icon size={24} className="mx-auto mb-3" style={{ color: stat.color }} />
                  <p className="text-3xl md:text-4xl font-bold font-display" style={{ color: stat.color }}>{stat.value}</p>
                  <p className="text-xs uppercase tracking-widest mt-2" style={{ color: MUTED }}>{stat.label}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-24">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] mb-2" style={{ color: MUTED }}>SECTION 04</h2>
            <h3 className="text-2xl md:text-3xl font-bold mb-10 font-display">Case Study Card — Expanded Palette</h3>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel p-8 md:p-12 border-white/5 group"
              style={{ borderColor: `${BLUE}15` }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = `${CYAN}33`)}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = `${BLUE}15`)}
            >
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex flex-wrap gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 border" style={{ backgroundColor: `${BLUE}15`, color: BLUE, borderColor: `${BLUE}33` }}>Martech</span>
                      <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 border" style={{ backgroundColor: `${BLUE}15`, color: BLUE, borderColor: `${BLUE}33` }}>Paid Media</span>
                      <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 border" style={{ backgroundColor: `${BLUE}15`, color: BLUE, borderColor: `${BLUE}33` }}>SEA Expansion</span>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 border ml-auto shrink-0" style={{ backgroundColor: `${AMBER}15`, color: AMBER, borderColor: `${AMBER}33` }}>NDA</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6 font-display">Exness</h2>
                  <p className="text-lg leading-relaxed mb-8" style={{ color: MUTED }}>
                    Transformed their digital operations into a high-performance profit center. Custom martech stack, precision-targeted paid media, scaled across SEA.
                  </p>
                  <div className="flex gap-3">
                    <button className="h-12 px-8 text-xs font-bold uppercase tracking-widest flex items-center gap-2" style={{ backgroundColor: CYAN, color: "#171B24" }}>
                      Find Out More <ArrowRight size={14} />
                    </button>
                    <button className="h-12 px-8 text-xs font-bold uppercase tracking-widest border flex items-center gap-2" style={{ borderColor: BLUE, color: BLUE }}>
                      View Results
                    </button>
                  </div>
                </div>
                <div className="p-8 border" style={{ backgroundColor: `${GREEN}08`, borderColor: `${GREEN}15` }}>
                  <h4 className="text-sm font-bold uppercase tracking-widest mb-6" style={{ color: GREEN }}>Key Outcomes</h4>
                  <div className="space-y-4">
                    {["Digital Dept Profitability", "SEA Regional Dominance", "Holistic Marketing Engine", "3.2x ROAS Improvement"].map((r, k) => (
                      <div key={k} className="flex items-center gap-3">
                        <CheckCircle2 size={18} style={{ color: GREEN }} className="shrink-0" />
                        <span className="text-sm font-medium">{r}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          <section className="mb-24">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] mb-2" style={{ color: MUTED }}>SECTION 05</h2>
            <h3 className="text-2xl md:text-3xl font-bold mb-10 font-display">Buttons & Badges</h3>
            <div className="glass-panel p-8 md:p-12 border-white/5">
              <div className="mb-10">
                <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: MUTED }}>BUTTONS</p>
                <div className="flex flex-wrap gap-3">
                  <button className="h-12 px-8 text-xs font-bold uppercase tracking-widest" style={{ backgroundColor: CYAN, color: "#171B24" }}>Primary CTA</button>
                  <button className="h-12 px-8 text-xs font-bold uppercase tracking-widest border" style={{ borderColor: BLUE, color: BLUE }}>Secondary Action</button>
                  <button className="h-12 px-8 text-xs font-bold uppercase tracking-widest border" style={{ borderColor: `${MUTED}66`, color: MUTED }}>Tertiary / Ghost</button>
                  <button className="h-12 px-8 text-xs font-bold uppercase tracking-widest" style={{ backgroundColor: GREEN, color: "#171B24" }}>Success / Confirm</button>
                </div>
              </div>
              <div className="mb-10">
                <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: MUTED }}>BADGES & TAGS</p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 border" style={{ backgroundColor: `${AMBER}15`, color: AMBER, borderColor: `${AMBER}33` }}>NDA</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 border" style={{ backgroundColor: `${GREEN}15`, color: GREEN, borderColor: `${GREEN}33` }}>FREE GUIDE</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 border" style={{ backgroundColor: `${BLUE}15`, color: BLUE, borderColor: `${BLUE}33` }}>PAID MEDIA</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 border" style={{ backgroundColor: `${CYAN}15`, color: CYAN, borderColor: `${CYAN}33` }}>AI & SEO</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 border" style={{ backgroundColor: `${AMBER}15`, color: AMBER, borderColor: `${AMBER}33` }}>FEATURED</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 border" style={{ backgroundColor: `${GREEN}15`, color: GREEN, borderColor: `${GREEN}33` }}>+340% ROI</span>
                </div>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: MUTED }}>GRADIENT TEXT</p>
                <p className="text-3xl md:text-4xl font-bold font-display" style={{
                  backgroundImage: `linear-gradient(135deg, ${CYAN}, ${BLUE})`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent"
                }}>
                  Cyan → Blue Gradient
                </p>
                <p className="text-3xl md:text-4xl font-bold font-display mt-2" style={{
                  backgroundImage: `linear-gradient(135deg, ${BLUE}, ${GREEN})`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent"
                }}>
                  Blue → Green Gradient
                </p>
                <p className="text-3xl md:text-4xl font-bold font-display mt-2" style={{
                  backgroundImage: `linear-gradient(135deg, ${AMBER}, ${CYAN})`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent"
                }}>
                  Amber → Cyan Gradient
                </p>
              </div>
            </div>
          </section>

          <section className="mb-24">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] mb-2" style={{ color: MUTED }}>SECTION 06</h2>
            <h3 className="text-2xl md:text-3xl font-bold mb-10 font-display">Engine Cards — Color Coded</h3>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { num: "01", title: "Paid Media", color: CYAN, desc: "Performance acquisition across Google, Meta, and programmatic.", items: ["Campaign management", "Audience targeting", "AI video creative"] },
                { num: "02", title: "AI & SEO", color: BLUE, desc: "Own the conversation in Google, ChatGPT, Perplexity.", items: ["Technical SEO audit", "AI/LLM visibility", "Content strategy"] },
                { num: "03", title: "PR & Distribution", color: GREEN, desc: "Our owned publisher network. 300K+ monthly high-intent readers.", items: ["Branded placements", "Product reviews", "Backlink infrastructure"] },
              ].map((engine) => (
                <div key={engine.num} className="glass-panel p-6 border-white/5 transition-all" style={{ borderTopWidth: 2, borderTopColor: engine.color }}>
                  <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: engine.color }}>ENGINE {engine.num}</p>
                  <h4 className="text-xl font-bold font-display mb-3">{engine.title}</h4>
                  <p className="text-sm mb-4" style={{ color: MUTED }}>{engine.desc}</p>
                  <div className="space-y-2">
                    {engine.items.map((item, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <CheckCircle2 size={14} style={{ color: engine.color }} />
                        <span className="text-xs font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] mb-2" style={{ color: MUTED }}>SECTION 07</h2>
            <h3 className="text-2xl md:text-3xl font-bold mb-10 font-display">CTA Section — Gradient Border</h3>
            <div className="relative p-[1px] overflow-hidden" style={{
              background: `linear-gradient(135deg, ${CYAN}, ${BLUE}, ${GREEN})`
            }}>
              <div className="bg-background py-16 px-8 text-center">
                <p className="text-xs font-bold uppercase tracking-[0.3em] mb-4" style={{ color: AMBER }}>READY TO SCALE?</p>
                <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display">
                  Start Your{" "}
                  <span style={{
                    backgroundImage: `linear-gradient(135deg, ${CYAN}, ${BLUE})`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent"
                  }}>Performance Engine</span>
                </h2>
                <p className="mb-8 max-w-xl mx-auto" style={{ color: MUTED }}>
                  Aggressive scaling, institutional precision. Let's build your growth engine.
                </p>
                <div className="flex justify-center gap-3">
                  <button className="h-14 px-12 text-xs font-bold uppercase tracking-widest flex items-center gap-2" style={{ backgroundColor: CYAN, color: "#171B24" }}>
                    Book A Strategy Call <ArrowRight size={14} />
                  </button>
                  <button className="h-14 px-8 text-xs font-bold uppercase tracking-widest border" style={{ borderColor: BLUE, color: BLUE }}>
                    View Case Studies
                  </button>
                </div>
              </div>
            </div>
          </section>

        </div>
      </main>
      <Footer />
    </div>
  );
}