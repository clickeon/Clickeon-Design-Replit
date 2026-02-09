import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Target, BarChart3, ShieldCheck } from "lucide-react";

export default function About() {
  const timeline = [
    { date: "2022 Jan", title: "Company Launch", description: "Founded and kicked off Clickeon's mission to drive ROI for trading platforms." },
    { date: "2022 Apr", title: "Strategic Expansion", description: "Expanded our reach to support global Forex brokers with compliant marketing." },
    { date: "2023 Dec", title: "Tech Integration", description: "Launched our first suite of custom AI tools for fintech data analysis." },
    { date: "2024 Feb", title: "Global Recognition", description: "Recognized as a leading specialized agency for the Crypto sector." },
    { date: "2025 May", title: "Advanced Scaling", description: "Reached a milestone of $20M+ in managed ad spend for our partners." }
  ];

  const values = [
    {
      icon: Target,
      title: "ROI-Focused",
      description: "Every marketing initiative is designed with clear KPIs and return-on-investment metrics. We're obsessed with measurable results."
    },
    {
      icon: BarChart3,
      title: "Data-Driven",
      description: "We make decisions based on comprehensive data analysis. Our strategies evolve continuously based on performance insights."
    },
    {
      icon: ShieldCheck,
      title: "Compliance-First",
      description: "We navigate the complex regulatory landscape of financial marketing with expertise that ensures effective yet compliant campaigns."
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      <Navbar />
      
      <main className="pt-32 pb-24">
        {/* Hero Section */}
        <section className="container mx-auto px-6 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 font-display">Our <span className="text-gradient-primary">Story</span></h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              From our founding in 2022 to becoming the specialized FinTech marketing experts we are today, discover the journey of Clickeon.
            </p>
          </motion.div>
        </section>

        {/* Journey Section */}
        <section className="container mx-auto px-6 mb-32">
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-4 font-display">Our Journey</h2>
            <p className="text-muted-foreground">From our beginnings to becoming the leading FinTech marketing experts</p>
          </div>

          <div className="relative border-l border-white/10 ml-4 space-y-12">
            {timeline.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative pl-12"
              >
                <div className="absolute left-[-5px] top-2 w-2 h-2 rounded-full bg-primary ring-4 ring-primary/20"></div>
                <div className="text-primary font-bold text-sm mb-1">{item.date}</div>
                <h3 className="text-xl font-bold mb-2 font-display">{item.title}</h3>
                <p className="text-muted-foreground text-sm max-w-xl">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Values Section */}
        <section className="bg-secondary/20 py-24">
          <div className="container mx-auto px-6">
            <div className="mb-16 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 font-display">Our Values</h2>
              <p className="text-muted-foreground">The principles that guide our work and partnerships</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {values.map((value, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-panel p-8 border-white/10"
                >
                  <div className="mb-6 p-3 bg-primary/20 text-primary w-fit rounded">
                    <value.icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold mb-4 font-display">{value.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
