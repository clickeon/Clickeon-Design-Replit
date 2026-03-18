import { LayoutGrid, DollarSign, Search, Megaphone, ChevronRight, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Search,
    title: "Fintech SEO",
    description: "Dominate search results for high-value financial keywords. We build E-E-A-T compliant strategies that drive organic deposits.",
    href: "/services#fintech-seo"
  },
  {
    icon: DollarSign,
    title: "Media Buying",
    description: "Paid campaigns engineered for ROI. We navigate the complexities of financial advertising on Google, Meta, and niche networks.",
    href: "/services#media-buying"
  },
  {
    icon: LayoutGrid,
    title: "Martech",
    description: "Streamline your funnel. We implement and optimize CRMs, attribution tracking, and marketing automation for fintech scaling.",
    href: "/services#martech"
  },
  {
    icon: Megaphone,
    title: "PR Management",
    description: "Direct access to dozens of financial news sites and our exclusive publisher network to boost your authority and traffic.",
    href: "/services#pr-management"
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-background relative border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Our Services</h2>
          <div className="w-24 h-1 bg-primary"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div key={index} className="group p-8 border border-white/10 hover:border-primary/50 bg-white/5 hover:bg-white/[0.07] transition-all duration-300">
              <div className="mb-6 p-3 bg-white/5 w-fit rounded group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                <service.icon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 font-display">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {service.description}
              </p>
              <a href={service.href}>
                <span className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-primary hover:text-white transition-colors cursor-pointer">
                  Learn More <ChevronRight size={14} className="ml-1" />
                </span>
              </a>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link href="/services">
            <Button variant="outline" className="border-primary/20 hover:border-primary/50 text-primary rounded-none h-12 px-8 uppercase tracking-widest text-xs font-bold" data-testid="button-see-services">
              See Our Services
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
