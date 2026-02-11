import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const serviceLinks = [
  { label: "Fintech SEO", href: "/services#fintech-seo" },
  { label: "Media Buying", href: "/services#media-buying" },
  { label: "Martech", href: "/services#martech" },
  { label: "PR Management", href: "/services#pr-management" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/">
          <div className="text-2xl font-bold font-display tracking-tighter cursor-pointer">
            CLICKEON<span className="text-primary">.</span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="/">
            <span className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors cursor-pointer">Home</span>
          </Link>

          <div className="relative" ref={dropdownRef} onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
            <Link href="/services">
              <span className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors cursor-pointer inline-flex items-center gap-1">
                Services
                <ChevronDown size={14} className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`} />
              </span>
            </Link>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-0 mt-2 w-56 bg-background/95 backdrop-blur-md border border-white/10 shadow-xl"
                >
                  {serviceLinks.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="block px-5 py-3 text-sm text-muted-foreground hover:text-primary hover:bg-white/5 transition-colors"
                      onClick={() => setServicesOpen(false)}
                    >
                      {item.label}
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link href="/about">
            <span className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors cursor-pointer">About</span>
          </Link>
          <Link href="/case-studies">
            <span className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors cursor-pointer">Case Studies</span>
          </Link>
          <Link href="/join-team">
            <span className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors cursor-pointer">Careers</span>
          </Link>
          <Link href="/contact">
            <span className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors cursor-pointer">Contact</span>
          </Link>
          <Link href="/contact">
            <Button variant="outline" className="border-primary/20 hover:border-primary/50 text-primary hover:text-primary hover:bg-primary/10 rounded-none">
              Book Consultation
            </Button>
          </Link>
        </div>

        <button className="md:hidden text-foreground" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              <Link href="/">
                <span className="text-lg font-medium cursor-pointer" onClick={() => setIsOpen(false)}>Home</span>
              </Link>

              <div>
                <button
                  className="text-lg font-medium cursor-pointer inline-flex items-center gap-1 w-full text-left"
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                >
                  Services
                  <ChevronDown size={16} className={`transition-transform duration-200 ${mobileServicesOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="pl-4 pt-2 flex flex-col gap-2">
                        <Link href="/services">
                          <span className="text-sm text-primary font-medium cursor-pointer" onClick={() => { setIsOpen(false); setMobileServicesOpen(false); }}>All Services</span>
                        </Link>
                        {serviceLinks.map((item) => (
                          <a
                            key={item.href}
                            href={item.href}
                            className="text-sm text-muted-foreground hover:text-primary transition-colors"
                            onClick={() => { setIsOpen(false); setMobileServicesOpen(false); }}
                          >
                            {item.label}
                          </a>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link href="/about">
                <span className="text-lg font-medium cursor-pointer" onClick={() => setIsOpen(false)}>About</span>
              </Link>
              <Link href="/case-studies">
                <span className="text-lg font-medium cursor-pointer" onClick={() => setIsOpen(false)}>Case Studies</span>
              </Link>
              <Link href="/join-team">
                <span className="text-lg font-medium cursor-pointer" onClick={() => setIsOpen(false)}>Careers</span>
              </Link>
              <Link href="/contact">
                <span className="text-lg font-medium cursor-pointer" onClick={() => setIsOpen(false)}>Contact</span>
              </Link>
              <Link href="/contact">
                <Button className="w-full bg-primary text-primary-foreground rounded-none hover:bg-primary/90" onClick={() => setIsOpen(false)}>
                  Book Consultation
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
