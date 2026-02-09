import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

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
          <a href="/#services" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Services</a>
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

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-foreground" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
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
              <a href="/#services" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Services</a>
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
