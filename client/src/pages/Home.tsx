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

      {/* Join Our Team Section */}
      <section className="py-24 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Join a Team of <span className="text-gradient-primary">Fintech Disruptors</span>.</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We're always looking for ambitious individuals who are passionate about the intersection of finance and technology. At Clickeon, you'll work on global brands and deploy cutting-edge AI tools to drive real impact.
              </p>
              
              <div className="space-y-6 mb-10">
                <div className="flex gap-4">
                  <div className="w-12 h-12 shrink-0 bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                    <span className="font-bold">01</span>
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Global Exposure</h4>
                    <p className="text-sm text-muted-foreground">Work with elite Forex & Crypto brands across 30+ countries.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 shrink-0 bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                    <span className="font-bold">02</span>
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">AI-First Culture</h4>
                    <p className="text-sm text-muted-foreground">We deploy 10+ custom AI tools to automate and optimize every campaign.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-panel p-8 border-primary/20">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="text-primary text-xs font-bold uppercase tracking-widest mb-2">Hiring Now</div>
                  <h3 className="text-2xl font-bold font-display">Sales Representative</h3>
                </div>
                <div className="bg-primary/20 text-primary text-[10px] px-2 py-1 font-bold uppercase tracking-wider">Full Time</div>
              </div>
              
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                We are looking for a driven Sales Representative to join our fintech marketing agency. You will be responsible for identifying new opportunities within the Forex and Crypto sectors and building long-term relationships with global brokers.
              </p>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-2 text-xs font-medium">
                  <div className="w-1 h-1 bg-primary rounded-full"></div>
                  Experience in Fintech/Forex sales is a plus
                </div>
                <div className="flex items-center gap-2 text-xs font-medium">
                  <div className="w-1 h-1 bg-primary rounded-full"></div>
                  Remote-friendly environment
                </div>
                <div className="flex items-center gap-2 text-xs font-medium">
                  <div className="w-1 h-1 bg-primary rounded-full"></div>
                  High commission-based incentives
                </div>
              </div>

              <a 
                href="https://forms.gle/yMQxmMV9saAHMvBL8" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block w-full text-center py-4 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-sm hover:bg-primary/90 transition-colors"
              >
                Apply for this Position
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
