import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      <Navbar />
      <Hero />
      
      {/* USPs Section */}
      <section className="py-20 border-y border-white/5 bg-white/[0.02]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {[
              { label: "Google Certified", value: "Partner", sub: "Verified" },
              { label: "500+", value: "Analyzed", sub: "Trading Sites" },
              { label: "100+", value: "Clients", sub: "Forex & Crypto" },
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
      
      {/* About / Trust Section */}
      <section id="about" className="py-24 bg-secondary/20">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Compliance Meets Creativity.</h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              In the financial sector, marketing isn't just about visibility—it's about trust and regulation. 
              We understand the nuances of advertising financial products in strict regulatory environments (FCA, CySEC, ASIC).
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Our data-centric approach ensures every campaign is tracked, optimized, and compliant, 
              delivering measurable ROI without risking your license.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="border-l-2 border-primary pl-4">
                <h4 className="font-bold text-lg mb-1">Data-Centric</h4>
                <p className="text-sm text-muted-foreground">Decisions based on hard metrics, not guesses.</p>
              </div>
              <div className="border-l-2 border-primary pl-4">
                <h4 className="font-bold text-lg mb-1">Regulated</h4>
                <p className="text-sm text-muted-foreground">Compliant campaigns for global markets.</p>
              </div>
            </div>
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
