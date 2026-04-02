import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin, MessageSquare, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function Contact() {
  useDocumentTitle("Contact Clickeon | Book a Fintech Marketing Strategy Call");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.target as HTMLFormElement);
    const data = {
      name: (formData.get("name") as string || "").trim(),
      email: (formData.get("email") as string || "").trim(),
      company: (formData.get("company") as string || "").trim(),
      service: (e.target as HTMLFormElement).querySelector<HTMLSelectElement>('#service')?.value || "Fintech SEO",
      message: (formData.get("message") as string || "").trim(),
    };

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Failed to send");

      toast({
        title: "Inquiry Sent Successfully",
        description: "Your message has been sent to sales@clickeon.com. A specialist will contact you shortly.",
      });
      (e.target as HTMLFormElement).reset();
    } catch (error) {
      toast({
        title: "Error",
        description: "Could not send inquiry. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <div className="mb-16">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-6xl font-bold mb-6 font-display"
              >
                Let's Scale Your <span className="text-gradient-primary">Fintech</span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-xl text-muted-foreground max-w-2xl leading-relaxed"
              >
                Ready to dominate the financial markets? Contact our specialists for a bespoke ROI-driven marketing strategy.
              </motion.p>
            </div>

            <div className="grid lg:grid-cols-3 gap-12">
              {/* Contact Info */}
              <div className="lg:col-span-1 space-y-8">
                <Card className="glass-panel border-white/10 bg-white/5 rounded-none">
                  <CardContent className="p-8 space-y-8">
                    <div className="flex gap-4">
                      <div className="p-3 bg-primary/20 text-primary h-fit">
                        <Mail size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold mb-1 font-display uppercase tracking-wider text-xs">Email Us</h4>
                        <p className="text-muted-foreground text-sm">sales@clickeon.com</p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="p-3 bg-primary/20 text-primary h-fit">
                        <MapPin size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold mb-1 font-display uppercase tracking-wider text-xs">Office</h4>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          The One Tower - Sheikh Zayed Rd,<br />
                          Al Thanyah First - Barsha Heights, Dubai
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="p-8 border border-primary/20 bg-primary/5">
                  <h4 className="font-bold mb-4 font-display flex items-center gap-2">
                    <MessageSquare size={18} className="text-primary" />
                    Quick Consultation
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    Our specialists are available for a 1-on-1 strategy call to review your current funnel and scaling opportunities.
                  </p>
                  <Button 
                    variant="link" 
                    className="p-0 text-primary font-bold uppercase tracking-widest text-xs h-auto"
                    onClick={() => window.open('https://calendly.com/mohammad-clickeon/clickeon-meeting-request', '_blank')}
                  >
                    Schedule via Calendly <ArrowRight size={14} className="ml-1" />
                  </Button>
                </div>
              </div>

              {/* Form */}
              <div className="lg:col-span-2">
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-xs uppercase tracking-widest font-bold">Full Name</Label>
                      <Input id="name" name="name" required placeholder="John Doe" className="bg-white/5 border-white/10 rounded-none h-12 focus:border-primary/50" data-testid="input-name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-xs uppercase tracking-widest font-bold">Work Email</Label>
                      <Input id="email" name="email" required type="email" placeholder="john@fintech.com" className="bg-white/5 border-white/10 rounded-none h-12 focus:border-primary/50" data-testid="input-email" />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="company" className="text-xs uppercase tracking-widest font-bold">Company Name</Label>
                      <Input id="company" name="company" required placeholder="Fintech Global" className="bg-white/5 border-white/10 rounded-none h-12 focus:border-primary/50" data-testid="input-company" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="service" className="text-xs uppercase tracking-widest font-bold">Interested In</Label>
                      <select id="service" name="service" className="w-full bg-white/5 border-white/10 border p-3 text-sm focus:border-primary/50 outline-none transition-colors" data-testid="select-service">
                        <option className="bg-background">Fintech SEO</option>
                        <option className="bg-background">Performance Marketing</option>
                        <option className="bg-background">Branding & Identity</option>
                        <option className="bg-background">Full Scaling Strategy</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-xs uppercase tracking-widest font-bold">Message</Label>
                    <Textarea id="message" name="message" required placeholder="Tell us about your project goals..." className="bg-white/5 border-white/10 rounded-none min-h-[150px] focus:border-primary/50" data-testid="textarea-message" />
                  </div>

                  <Button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full md:w-auto px-12 py-6 bg-primary text-primary-foreground hover:bg-primary/90 rounded-none font-bold uppercase tracking-widest" 
                    data-testid="button-submit"
                  >
                    {isSubmitting ? "Sending..." : "Send Inquiry"}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
