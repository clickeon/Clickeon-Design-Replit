import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, TrendingUp, Users, Globe, BarChart3, Zap, Shield, Target, Layers } from "lucide-react";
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
            className="max-w-4xl mb-24"
          >
            <p className="text-xs font-bold uppercase tracking-[0.3em] mb-4 text-primary">GOOGLE-INSPIRED PREVIEW</p>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 font-display">
              Surface Tints &{" "}
              <span className="text-gradient-primary">Subtle Color</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Large areas get a soft color wash (3-5% opacity). Full color reserved for small focal points — icons, numbers, badges.
            </p>
          </motion.div>

          <section className="mb-24">
            <p className="text-xs font-bold uppercase tracking-[0.3em] mb-3 text-primary">STATS</p>
            <p className="text-sm text-muted-foreground mb-8">Each stat card has a subtle tinted background. The number is the only full-color element.</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-6 text-center border"
                style={{ backgroundColor: `${CYAN}08`, borderColor: `${CYAN}12` }}
              >
                <BarChart3 className="w-4 h-4 mx-auto mb-3 text-muted-foreground" />
                <p className="text-3xl md:text-4xl font-bold font-display mb-2" style={{ color: CYAN }}>$20M+</p>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Ad Spend Managed</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-6 text-center border"
                style={{ backgroundColor: `${BLUE}08`, borderColor: `${BLUE}12` }}
              >
                <Users className="w-4 h-4 mx-auto mb-3 text-muted-foreground" />
                <p className="text-3xl md:text-4xl font-bold font-display mb-2" style={{ color: BLUE }}>50+</p>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Global Clients</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-6 text-center border"
                style={{ backgroundColor: `${GREEN}08`, borderColor: `${GREEN}12` }}
              >
                <TrendingUp className="w-4 h-4 mx-auto mb-3 text-muted-foreground" />
                <p className="text-3xl md:text-4xl font-bold font-display mb-2" style={{ color: GREEN }}>340%</p>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Avg. ROI Increase</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-6 text-center border"
                style={{ backgroundColor: `${CYAN}08`, borderColor: `${CYAN}12` }}
              >
                <Globe className="w-4 h-4 mx-auto mb-3 text-muted-foreground" />
                <p className="text-3xl md:text-4xl font-bold font-display mb-2" style={{ color: CYAN }}>30+</p>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Countries Reached</p>
              </motion.div>
            </div>
          </section>

          <section className="mb-24">
            <p className="text-xs font-bold uppercase tracking-[0.3em] mb-3 text-primary">SERVICES</p>
            <p className="text-sm text-muted-foreground mb-8">Alternating tinted surface backgrounds. Icon picks up the tint color. Titles stay white, descriptions stay muted.</p>
            <div className="grid md:grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-8 border group cursor-pointer transition-all"
                style={{ backgroundColor: `${CYAN}06`, borderColor: `${CYAN}10` }}
              >
                <div className="w-10 h-10 flex items-center justify-center mb-5" style={{ backgroundColor: `${CYAN}15` }}>
                  <Target className="w-5 h-5" style={{ color: CYAN }} />
                </div>
                <h3 className="text-xl font-bold font-display mb-3">Fintech SEO</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">Dominate search rankings in competitive forex and crypto verticals with data-driven SEO.</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-8 border group cursor-pointer transition-all"
                style={{ backgroundColor: `${BLUE}06`, borderColor: `${BLUE}10` }}
              >
                <div className="w-10 h-10 flex items-center justify-center mb-5" style={{ backgroundColor: `${BLUE}15` }}>
                  <Zap className="w-5 h-5" style={{ color: BLUE }} />
                </div>
                <h3 className="text-xl font-bold font-display mb-3">Media Buying</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">Precision-targeted paid media campaigns across Google, Meta, and programmatic networks.</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-8 border group cursor-pointer transition-all"
                style={{ backgroundColor: `${GREEN}06`, borderColor: `${GREEN}10` }}
              >
                <div className="w-10 h-10 flex items-center justify-center mb-5" style={{ backgroundColor: `${GREEN}15` }}>
                  <Layers className="w-5 h-5" style={{ color: GREEN }} />
                </div>
                <h3 className="text-xl font-bold font-display mb-3">Martech</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">Custom marketing technology stacks that automate, track, and optimize every touchpoint.</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-8 border group cursor-pointer transition-all"
                style={{ backgroundColor: `${BLUE}06`, borderColor: `${BLUE}10` }}
              >
                <div className="w-10 h-10 flex items-center justify-center mb-5" style={{ backgroundColor: `${BLUE}15` }}>
                  <Shield className="w-5 h-5" style={{ color: BLUE }} />
                </div>
                <h3 className="text-xl font-bold font-display mb-3">PR Management</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">Strategic media placement and reputation management across tier-1 fintech publications.</p>
              </motion.div>
            </div>
          </section>

          <section className="mb-24">
            <p className="text-xs font-bold uppercase tracking-[0.3em] mb-3 text-primary">CASE STUDY CARD</p>
            <p className="text-sm text-muted-foreground mb-8">Main card stays neutral glass. Outcomes panel gets a green-tinted surface. Tags stay cyan (primary). Color isn't forced.</p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel p-8 md:p-12 hover:border-primary/20 transition-all group"
            >
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="flex flex-wrap gap-2 mb-6">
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
                <div className="p-8 border" style={{ backgroundColor: `${GREEN}06`, borderColor: `${GREEN}15` }}>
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

          <section className="mb-24">
            <p className="text-xs font-bold uppercase tracking-[0.3em] mb-3 text-primary">FULL-WIDTH TINTED SECTION</p>
            <p className="text-sm text-muted-foreground mb-8">Like Google's colored surface blocks — a soft blue wash behind a whole section.</p>
            <div className="p-12 md:p-16 border" style={{ backgroundColor: `${BLUE}06`, borderColor: `${BLUE}10` }}>
              <div className="max-w-2xl mx-auto text-center">
                <div className="w-12 h-12 flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: `${BLUE}15` }}>
                  <Shield className="w-6 h-6" style={{ color: BLUE }} />
                </div>
                <h2 className="text-3xl font-bold mb-4 font-display">Trusted by 50+ Global Fintech Brands</h2>
                <p className="text-muted-foreground mb-8">
                  From Dubai to Singapore, our institutional-grade strategies have scaled brokers, exchanges, and fintech platforms across 30+ countries.
                </p>
                <Button className="rounded-none h-12 px-8 uppercase tracking-widest text-xs font-bold">
                  See Our Results
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
          </section>

          <section className="mb-24">
            <p className="text-xs font-bold uppercase tracking-[0.3em] mb-3 text-primary">BUTTONS</p>
            <p className="text-sm text-muted-foreground mb-8">Primary CTA is solid cyan. Secondary is a blue-tinted surface button — not an outline, a soft fill.</p>
            <div className="flex flex-wrap gap-4 items-center">
              <Button className="rounded-none h-12 px-8 uppercase tracking-widest text-xs font-bold">
                Book A Strategy Call
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <button
                className="h-12 px-8 uppercase tracking-widest text-xs font-bold transition-all"
                style={{ backgroundColor: `${BLUE}15`, color: BLUE, border: `1px solid ${BLUE}25` }}
              >
                View Case Studies
              </button>
              <button
                className="h-12 px-8 uppercase tracking-widest text-xs font-bold transition-all bg-white/5 text-white/70 border border-white/10 hover:bg-white/10"
              >
                Learn More
              </button>
            </div>
          </section>

          <section className="mb-24">
            <p className="text-xs font-bold uppercase tracking-[0.3em] mb-3 text-primary">CTA SECTION</p>
            <p className="text-sm text-muted-foreground mb-8">Cyan-tinted surface for the main CTA block. Secondary button uses blue soft fill.</p>
            <div className="p-12 md:p-16 text-center border" style={{ backgroundColor: `${CYAN}05`, borderColor: `${CYAN}12` }}>
              <h2 className="text-3xl font-bold mb-4 font-display">
                Ready for <span className="text-gradient-primary">institutional growth</span>?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Our strategy is built on aggressive scaling and data-driven precision. Let's build your growth engine.
              </p>
              <div className="flex justify-center gap-4 flex-wrap">
                <Button className="rounded-none h-14 px-12 uppercase tracking-widest font-bold">
                  Book A Strategy Call
                </Button>
                <button
                  className="h-14 px-12 uppercase tracking-widest font-bold text-xs transition-all"
                  style={{ backgroundColor: `${BLUE}15`, color: BLUE, border: `1px solid ${BLUE}25` }}
                >
                  View Case Studies
                </button>
              </div>
            </div>
          </section>

        </div>
      </main>
      <Footer />
    </div>
  );
}
