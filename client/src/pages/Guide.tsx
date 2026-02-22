import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle, ArrowRight, Download, FileText, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useRoute } from "wouter";
import { Link } from "wouter";
import { guides } from "@/data/guides";

const INDUSTRY_OPTIONS = [
  "Forex / CFD",
  "Crypto / Digital Assets",
  "Payments / Payment Gateways",
  "Banking / Neobanking",
  "Lending / Credit",
  "Insurance / Insurtech",
  "Wealth Management",
  "Other Fintech",
  "Non-Fintech",
];

const STATS = [
  { label: "100+", value: "Analyzed", sub: "Trading Sites" },
  { label: "50+", value: "Clients", sub: "Forex & Crypto" },
  { label: "30+", value: "Countries", sub: "Served Global" },
  { label: "$20M", value: "Budget", sub: "Media Managed" },
];

export default function Guide() {
  const [, params] = useRoute("/guides/:slug");
  const slug = params?.slug || "";
  const guide = guides[slug];

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!guide) {
    return (
      <div className="min-h-screen bg-background text-foreground font-sans">
        <Navbar />
        <main className="pt-32 pb-24">
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-4xl font-bold font-display mb-4">Guide Not Found</h1>
            <p className="text-muted-foreground mb-8">The guide you're looking for doesn't exist.</p>
            <Link href="/">
              <Button className="bg-primary text-primary-foreground rounded-none px-8 h-12 uppercase tracking-widest text-xs font-bold" data-testid="button-go-home">
                Go Home
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const validateForm = (formData: FormData): boolean => {
    const newErrors: Record<string, string> = {};
    const name = (formData.get("name") as string || "").trim();
    const email = (formData.get("email") as string || "").trim();
    const role = (formData.get("role") as string || "").trim();
    const company = (formData.get("company") as string || "").trim();
    const industry = (formData.get("industry") as string || "").trim();

    if (!name) newErrors.name = "Full name is required";
    if (!email) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = "Please enter a valid email";
    if (!role) newErrors.role = "Job title is required";
    if (!company) newErrors.company = "Company is required";
    if (!industry) newErrors.industry = "Please select an industry";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const triggerDownload = () => {
    const link = document.createElement("a");
    link.href = guide.pdfFile;
    link.download = guide.pdfFile.split("/").pop() || "guide.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);

    if (!validateForm(formData)) return;

    setIsSubmitting(true);
    setErrors({});

    const data = {
      name: (formData.get("name") as string).trim(),
      email: (formData.get("email") as string).trim(),
      role: (formData.get("role") as string).trim(),
      company: (formData.get("company") as string).trim(),
      industry: (formData.get("industry") as string).trim(),
      guideSlug: slug,
    };

    try {
      const response = await fetch("/api/guide-downloads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Failed to submit");

      setIsSuccess(true);
      triggerDownload();
    } catch {
      setErrors({ form: "Something went wrong. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />

      <main className="pt-32 pb-24">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">

            <section className="mb-20">
              <div className="grid lg:grid-cols-2 gap-12 items-start">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="inline-block px-4 py-1.5 border border-primary/30 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6" data-testid="badge-free-guide">
                    Free Guide
                  </div>
                  <h1 className="text-3xl md:text-5xl font-bold mb-6 font-display leading-tight" data-testid="text-guide-title">
                    {guide.title}
                  </h1>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-8" data-testid="text-guide-description">
                    {guide.description}
                  </p>
                  <div className="space-y-4">
                    <p className="text-xs uppercase tracking-widest font-bold text-primary/80 mb-2">What You'll Learn</p>
                    {guide.bullets.map((bullet, i) => (
                      <div key={i} className="flex items-start gap-3" data-testid={`text-bullet-${i}`}>
                        <CheckCircle size={18} className="text-primary mt-0.5 shrink-0" />
                        <span className="text-sm text-muted-foreground">{bullet}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="flex justify-center lg:justify-end"
                >
                  <div className="relative w-full max-w-sm">
                    <div className="aspect-[3/4] bg-white/5 border border-white/10 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
                      <div className="text-center p-8 relative z-10">
                        <FileText size={48} className="text-primary mx-auto mb-4 opacity-60" />
                        <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold mb-2">Clickeon Guide</p>
                        <p className="text-sm font-display font-bold leading-tight">{guide.title}</p>
                      </div>
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-full h-full border border-primary/20 -z-10" />
                  </div>
                </motion.div>
              </div>
            </section>

            <section className="mb-20">
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="max-w-2xl mx-auto"
                  >
                    <div className="border border-white/10 bg-white/[0.03] p-8 md:p-12">
                      <h2 className="text-2xl font-bold font-display mb-2">Get Your Free Copy</h2>
                      <p className="text-sm text-muted-foreground mb-8">Fill in your details below and the guide will download instantly.</p>

                      {errors.form && (
                        <div className="mb-6 p-4 border border-red-500/30 bg-red-500/10 text-red-400 text-sm" data-testid="text-form-error">
                          {errors.form}
                        </div>
                      )}

                      <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid md:grid-cols-2 gap-5">
                          <div className="space-y-2">
                            <Label htmlFor="guide-name" className="text-xs uppercase tracking-widest font-bold">Full Name</Label>
                            <Input id="guide-name" name="name" placeholder="Jane Smith" className="bg-white/5 border-white/10 rounded-none h-12 focus:border-primary/50" data-testid="input-guide-name" />
                            {errors.name && <p className="text-red-400 text-xs" data-testid="error-name">{errors.name}</p>}
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="guide-email" className="text-xs uppercase tracking-widest font-bold">Work Email</Label>
                            <Input id="guide-email" name="email" type="email" placeholder="jane@company.com" className="bg-white/5 border-white/10 rounded-none h-12 focus:border-primary/50" data-testid="input-guide-email" />
                            {errors.email && <p className="text-red-400 text-xs" data-testid="error-email">{errors.email}</p>}
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-5">
                          <div className="space-y-2">
                            <Label htmlFor="guide-role" className="text-xs uppercase tracking-widest font-bold">Role / Job Title</Label>
                            <Input id="guide-role" name="role" placeholder="Head of Marketing" className="bg-white/5 border-white/10 rounded-none h-12 focus:border-primary/50" data-testid="input-guide-role" />
                            {errors.role && <p className="text-red-400 text-xs" data-testid="error-role">{errors.role}</p>}
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="guide-company" className="text-xs uppercase tracking-widest font-bold">Company</Label>
                            <Input id="guide-company" name="company" placeholder="Fintech Corp" className="bg-white/5 border-white/10 rounded-none h-12 focus:border-primary/50" data-testid="input-guide-company" />
                            {errors.company && <p className="text-red-400 text-xs" data-testid="error-company">{errors.company}</p>}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="guide-industry" className="text-xs uppercase tracking-widest font-bold">Industry</Label>
                          <select
                            id="guide-industry"
                            name="industry"
                            defaultValue=""
                            className="w-full bg-white/5 border border-white/10 p-3 h-12 text-sm focus:border-primary/50 outline-none transition-colors"
                            data-testid="select-guide-industry"
                          >
                            <option value="" disabled className="bg-background">Select your industry</option>
                            {INDUSTRY_OPTIONS.map((opt) => (
                              <option key={opt} value={opt} className="bg-background">{opt}</option>
                            ))}
                          </select>
                          {errors.industry && <p className="text-red-400 text-xs" data-testid="error-industry">{errors.industry}</p>}
                        </div>

                        <Button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-none font-bold uppercase tracking-widest text-xs h-14 mt-2"
                          data-testid="button-download-guide"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 size={16} className="animate-spin mr-2" />
                              Processing...
                            </>
                          ) : (
                            <>
                              Download the Guide <ArrowRight size={16} className="ml-2" />
                            </>
                          )}
                        </Button>
                      </form>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-2xl mx-auto text-center"
                  >
                    <div className="border border-primary/30 bg-primary/5 p-12 md:p-16">
                      <div className="w-16 h-16 bg-primary/20 flex items-center justify-center mx-auto mb-6">
                        <CheckCircle size={32} className="text-primary" />
                      </div>
                      <h2 className="text-3xl font-bold font-display mb-4" data-testid="text-success-title">Your guide is ready.</h2>
                      <p className="text-muted-foreground mb-8">Your download should start automatically. If it doesn't, click the button below.</p>

                      <Button
                        onClick={triggerDownload}
                        className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none font-bold uppercase tracking-widest text-xs h-14 px-12 mb-8"
                        data-testid="button-manual-download"
                      >
                        <Download size={16} className="mr-2" />
                        Download PDF
                      </Button>

                      <div className="border-t border-white/10 pt-8 mt-8">
                        <p className="text-sm text-muted-foreground mb-4">Want to discuss how to implement this for your brand?</p>
                        <Link href="/contact">
                          <Button
                            variant="outline"
                            className="border-primary/20 hover:border-primary/50 text-primary rounded-none h-12 px-8 uppercase tracking-widest text-xs font-bold"
                            data-testid="button-get-in-touch"
                          >
                            Get in Touch <ArrowRight size={14} className="ml-2" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </section>

            <section className="border-t border-white/5 pt-16">
              <h3 className="text-center text-xs uppercase tracking-widest font-bold text-primary/80 mb-10">Why Fintech Brands Trust Clickeon</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {STATS.map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="text-primary font-display text-2xl md:text-3xl font-bold mb-1">{stat.label}</div>
                    <div className="text-xs uppercase tracking-widest font-bold">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.sub}</div>
                  </div>
                ))}
              </div>
            </section>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
