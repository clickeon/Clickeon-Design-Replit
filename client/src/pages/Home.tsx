import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Footer } from "@/components/Footer";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      <Navbar />
      <Hero />
      
      {/* USPs Section */}
      <section className="py-20 border-y border-white/5 bg-white/[0.02]">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12 font-display uppercase tracking-widest text-primary/80">Our Numbers</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {[
              { label: "100+", value: "Analyzed", sub: "Trading Sites" },
              { label: "50+", value: "Clients", sub: "Forex & Crypto" },
              { label: "30+", value: "Countries", sub: "Served Global" },
              { label: "10+", value: "AI Tools", sub: "Deployed" },
              { label: "$20M", value: "Budget", sub: "Media Managed" },
            ].map((usp, i) => (
              <div key={i} className="text-center group">
                <div className="text-primary font-display text-2xl md:text-3xl font-bold mb-1 group-hover:scale-110 transition-transform duration-300">
                  {usp.label}
                </div>
                <div className="text-sm font-bold uppercase tracking-tighter mb-1">
                  {usp.value}
                </div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-widest">
                  {usp.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Services />

      {/* PR Partners Section */}
      <section className="py-24 bg-secondary/10 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 font-display">Exclusive Publisher <span className="text-gradient-primary">Network</span>.</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our in-house SEO team builds and manages a portfolio of high-authority financial websites. Each site captures high-intent traffic from Organic Search and LLMs, delivering qualified audiences directly to our clients.
              </p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold font-display text-primary">+7</div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Additional Premium Sites</div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: "Broker-Inspect.com", desc: "Forex broker comparison and review platform attracting high-intent traders actively researching and evaluating brokers." },
              { name: "Pippenguin.net", desc: "Broker reviews, trading education, and market insights — capturing high-intent traffic from traders seeking trusted recommendations." },
              { name: "Tradelize.com", desc: "Crypto review and education platform reaching high-intent users researching exchanges, wallets, and digital asset strategies." },
              { name: "bitcointechweekly.com", desc: "Weekly cryptocurrency news and market analysis." }
            ].map((site, i) => (
              <div key={i} className="glass-panel p-6 border-white/5 hover:border-primary/30 transition-all group">
                <div className="text-xs font-bold text-primary uppercase tracking-widest mb-3 opacity-70 group-hover:opacity-100 transition-opacity">In-House Property</div>
                <h4 className="text-lg font-bold mb-3 font-display">{site.name}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{site.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <Link href="/contact">
              <Button variant="outline" className="border-primary/20 hover:border-primary/50 text-primary rounded-none h-12 px-8 uppercase tracking-widest text-xs font-bold">
                Access Full Publisher Network
                <ChevronRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About / Trust Section */}
      <section id="about" className="py-24 bg-secondary/20">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Velocity Meets Strategy.</h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              In the financial sector, marketing is about speed and precision. We help you scale fast and capture market share while others are still planning.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Our data-centric approach ensures every campaign is tracked, optimized, and pushed to the limit, delivering measurable ROI and explosive growth.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="border-l-2 border-primary pl-4">
                <h4 className="font-bold text-lg mb-1">Data-Centric</h4>
                <p className="text-sm text-muted-foreground">Decisions based on hard metrics, not guesses.</p>
              </div>
              <div className="border-l-2 border-primary pl-4">
                <h4 className="font-bold text-lg mb-1">Scale-First</h4>
                <p className="text-sm text-muted-foreground">Aggressive growth tactics for competitive markets.</p>
              </div>
            </div>

            <Link href="/contact">
              <span className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-primary hover:text-white transition-colors cursor-pointer cursor-pointer">
                Learn More About Our Strategy <ChevronRight size={14} className="ml-1" />
              </span>
            </Link>
          </div>
          <div className="relative">
             <div className="absolute -inset-4 bg-primary/20 blur-2xl rounded-full opacity-20"></div>
             <div className="relative border border-white/10 bg-background p-8">
               <h3 className="text-2xl font-bold mb-6 font-display">Our Expertise</h3>
               <div className="space-y-4">
                 {['Forex Brokers', 'Crypto Exchanges', 'Payment Gateways', 'Wealth Tech', 'Neobanks'].map((item, i) => (
                   <div key={i} className="flex items-center justify-between border-b border-white/5 pb-4 last:border-0">
                     <span className="font-medium">{item}</span>
                     <span className="text-primary text-sm">Expert</span>
                   </div>
                 ))}
               </div>
             </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
