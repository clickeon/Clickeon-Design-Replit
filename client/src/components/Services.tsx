import { LayoutGrid, LineChart, Search, Globe, ChevronRight } from "lucide-react";
import { Link } from "wouter";

const services = [
  {
    icon: Search,
    title: "Fintech SEO",
    description: "Dominate search results for high-value financial keywords. We build E-E-A-T compliant strategies that drive organic deposits."
  },
  {
    icon: LineChart,
    title: "Performance Marketing",
    description: "PPC campaigns engineered for ROI. We navigate the complexities of financial advertising on Google, Meta, and niche networks."
  },
  {
    icon: LayoutGrid,
    title: "Martech Integration",
    description: "Streamline your funnel. We implement and optimize CRMs, attribution tracking, and marketing automation for fintech scaling."
  },
  {
    icon: Globe,
    title: "Market Expansion",
    description: "Break into new territories. We execute high-velocity entry strategies that capture market share from established competitors."
  },
  {
    icon: LayoutGrid,
    title: "PR Management",
    description: "Direct access to dozens of financial news sites and elite publisher partnerships to boost your authority and traffic."
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-background relative border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Precision Marketing <br /> for Financial Markets.</h2>
          <div className="w-24 h-1 bg-primary"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {services.map((service, index) => (
            <div key={index} className="group p-8 border border-white/10 hover:border-primary/50 bg-white/5 hover:bg-white/[0.07] transition-all duration-300">
              <div className="mb-6 p-3 bg-white/5 w-fit rounded group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                <service.icon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 font-display">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {service.description}
              </p>
              <Link href="/contact">
                <span className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-primary hover:text-white transition-colors cursor-pointer">
                  Learn More <ChevronRight size={14} className="ml-1" />
                </span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
