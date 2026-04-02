import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function JoinTeam() {
  useDocumentTitle("Careers at Clickeon | Join Our Fintech Marketing Team");
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      <Navbar />
      
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight font-display">Join a Team of <br /><span className="text-gradient-primary">Fintech Disruptors</span>.</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-xl">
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
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-panel p-8 border-primary/20"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="text-primary text-xs font-bold uppercase tracking-widest mb-2">Hiring Now</div>
                  <h3 className="text-2xl font-bold font-display">SEO Website Manager & Developer (WordPress)</h3>
                </div>
                <div className="bg-primary/20 text-primary text-[10px] px-2 py-1 font-bold uppercase tracking-wider">Full Time</div>
              </div>
              
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                We are looking for a skilled SEO Website Manager & Developer with strong WordPress expertise to join our fintech marketing agency. You will be responsible for managing and optimizing our clients' digital presence, ensuring high performance, technical SEO excellence, and seamless user experiences.
              </p>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-2 text-xs font-medium">
                  <div className="w-1 h-1 bg-primary rounded-full"></div>
                  Advanced WordPress & PHP knowledge
                </div>
                <div className="flex items-center gap-2 text-xs font-medium">
                  <div className="w-1 h-1 bg-primary rounded-full"></div>
                  Proven Technical SEO track record
                </div>
                <div className="flex items-center gap-2 text-xs font-medium">
                  <div className="w-1 h-1 bg-primary rounded-full"></div>
                  Remote-friendly global team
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
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
