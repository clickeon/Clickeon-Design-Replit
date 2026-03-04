import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, TrendingUp, Users, Globe, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";

const CYAN = "#4DD8E0";
const BLUE = "#3B82F6";
const GREEN = "#10B981";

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
            <p className="text-xs font-bold uppercase tracking-[0.3em] mb-4 text-primary">COLOR PALETTE PREVIEW</p>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 font-display">
              Restrained{" "}
              <span className="text-gradient-primary">Color System</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Cyan leads. Blue supports for trust. Green appears only on success metrics. Nothing forced.
            </p>
          </motion.div>

          <div className="flex flex-wrap gap-6 mb-20">
            {[
              { name: "Electric Cyan", hex: CYAN, role: "Primary — buttons, accents, hover states, headings" },
              { name: "Institutional Blue", hex: BLUE, role: "Secondary — outline buttons, some stats, trust elements" },
              { name: "Signal Green", hex: GREEN, role: "Success only — checkmarks, growth numbers, positive metrics" },
            ].map((c) => (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-panel p-6 flex-1 min-w-[200px]"
              >
                <div className="w-full h-16 mb-4" style={{ backgroundColor: c.hex }} />
                <p className="font-bold font-display text-sm">{c.name}</p>
                <p className="text-xs text-muted-foreground mt-1">{c.hex}</p>
                <p className="text-xs mt-2" style={{ color: c.hex }}>{c.role}</p>
              </motion.div>
            ))}
          </div>

          <section className="mb-20">
            <p className="text-xs font-bold uppercase tracking-[0.3em] mb-8 text-primary">STATS ROW</p>
            <p className="text-sm text-muted-foreground mb-6">Cyan for most stats. Blue for trust-related numbers. Green only for growth %.</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { value: "$20M+", label: "Ad Spend Managed", color: CYAN, icon: BarChart3 },
                { value: "50+", label: "Global Clients", color: BLUE, icon: Users },
                { value: "340%", label: "Avg. ROI Increase", color: GREEN, icon: TrendingUp },
                { value: "30+", label: "Countries Reached", color: CYAN, icon: Globe },
              ].map((stat) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="glass-panel p-6 text-center"
                >
                  <stat.icon className="w-5 h-5 mx-auto mb-3" style={{ color: stat.color }} />
                  <p className="text-3xl md:text-4xl font-bold font-display mb-2" style={{ color: stat.color }}>{stat.value}</p>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </section>

          <section className="mb-20">
            <p className="text-xs font-bold uppercase tracking-[0.3em] mb-8 text-primary">CASE STUDY CARD</p>
            <p className="text-sm text-muted-foreground mb-6">Cyan dominant. Green only on the checkmarks. No rainbow.</p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel p-8 md:p-12 hover:border-primary/20 transition-all group"
            >
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex flex-wrap gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-primary/10 text-primary border border-primary/20">
                        Paid Media
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-primary/10 text-primary border border-primary/20">
                        GTM Strategy
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-primary/10 text-primary border border-primary/20">
                        SEA Scaling
                      </span>
                    </div>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6 font-display group-hover:text-primary transition-colors">
                    Forex Broker 2 (NDA)
                  </h2>
                  <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                    Executed an aggressive GTM strategy focused on profitable scaling within Southeast Asia. By optimizing paid media allocation and refining audience targeting, we enabled this forex broker to capture significant market share.
                  </p>
                  <Button className="rounded-none h-12 px-8 uppercase tracking-widest text-xs font-bold">
                    Find Out More
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
                <div className="p-8 border" style={{ backgroundColor: `${GREEN}08`, borderColor: `${GREEN}20` }}>
                  <h4 className="text-sm font-bold uppercase tracking-widest mb-6" style={{ color: GREEN }}>Key Outcomes</h4>
                  <div className="space-y-4">
                    {["Profitable Market Scaling", "Enhanced GTM Efficiency", "SEA Regional Growth"].map((result, k) => (
                      <div key={k} className="flex items-center gap-3">
                        <CheckCircle2 size={18} style={{ color: GREEN }} className="shrink-0" />
                        <span className="text-sm font-medium">{result}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          <section className="mb-20">
            <p className="text-xs font-bold uppercase tracking-[0.3em] mb-8 text-primary">BUTTONS</p>
            <p className="text-sm text-muted-foreground mb-6">Cyan for primary CTAs. Blue for secondary/outline actions. That's it.</p>
            <div className="glass-panel p-8 md:p-12">
              <div className="flex flex-wrap gap-4">
                <Button className="rounded-none h-12 px-8 uppercase tracking-widest text-xs font-bold">
                  Book A Strategy Call
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button variant="outline" className="rounded-none h-12 px-8 uppercase tracking-widest text-xs font-bold" style={{ borderColor: BLUE, color: BLUE }}>
                  View Case Studies
                </Button>
                <Button variant="outline" className="rounded-none h-12 px-8 uppercase tracking-widest text-xs font-bold border-white/20 text-white hover:bg-white/5">
                  Learn More
                </Button>
              </div>
            </div>
          </section>

          <section className="mb-20">
            <p className="text-xs font-bold uppercase tracking-[0.3em] mb-8 text-primary">SERVICES — SUBTLE COLOR DIFFERENTIATION</p>
            <p className="text-sm text-muted-foreground mb-6">All cards stay cyan on hover. Icons get a touch of variety — but the overall feel stays cohesive.</p>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { title: "Fintech SEO", desc: "Dominate search rankings in competitive forex and crypto verticals with data-driven SEO.", color: CYAN, icon: BarChart3 },
                { title: "Media Buying", desc: "Precision-targeted paid media campaigns across Google, Meta, and programmatic networks.", color: BLUE, icon: TrendingUp },
                { title: "Martech", desc: "Custom marketing technology stacks that automate, track, and optimize every touchpoint.", color: CYAN, icon: Globe },
                { title: "PR Management", desc: "Strategic media placement and reputation management across tier-1 fintech publications.", color: BLUE, icon: Users },
              ].map((service) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="glass-panel p-8 hover:border-primary/20 transition-all group cursor-pointer"
                >
                  <service.icon className="w-8 h-8 mb-4" style={{ color: service.color }} />
                  <h3 className="text-xl font-bold font-display mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{service.desc}</p>
                </motion.div>
              ))}
            </div>
          </section>

          <section className="py-16 text-center border bg-primary/5 border-primary/20">
            <h2 className="text-3xl font-bold mb-4 font-display">
              Ready for <span className="text-gradient-primary">institutional growth</span>?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Our strategy is built on aggressive scaling and data-driven precision.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <Button className="rounded-none h-14 px-12 uppercase tracking-widest font-bold">
                Book A Strategy Call
              </Button>
              <Button variant="outline" className="rounded-none h-14 px-12 uppercase tracking-widest font-bold" style={{ borderColor: BLUE, color: BLUE }}>
                View Case Studies
              </Button>
            </div>
          </section>

        </div>
      </main>
      <Footer />
    </div>
  );
}
