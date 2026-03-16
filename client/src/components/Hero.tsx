import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart3, Globe, Target } from "lucide-react";
import heroBg from "@/assets/hero-bg.png";
import { Link } from "wouter";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Abstract Fintech Background" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background"></div>
        
        {/* Animated Trading Graph Background */}
        <div className="absolute inset-0 z-0 opacity-30 pointer-events-none overflow-hidden">
          <svg className="w-full h-full" viewBox="0 0 1000 500" preserveAspectRatio="none">
            <defs>
              <linearGradient id="graphGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.3" />
                <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <motion.path
              d="M0,450 L50,440 L100,445 L150,420 L200,430 L250,390 L300,400 L350,350 L400,370 L450,320 L500,330 L550,280 L600,290 L650,220 L700,240 L750,180 L800,200 L850,120 L900,140 L950,50 L1000,70"
              fill="none"
              stroke="var(--color-primary)"
              strokeWidth="2"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 4, ease: "easeInOut", repeat: Infinity, repeatDelay: 1 }}
            />
            <motion.path
              d="M0,450 L50,440 L100,445 L150,420 L200,430 L250,390 L300,400 L350,350 L400,370 L450,320 L500,330 L550,280 L600,290 L650,220 L700,240 L750,180 L800,200 L850,120 L900,140 L950,50 L1000,70 L1000,500 L0,500 Z"
              fill="url(#graphGradient)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ duration: 2, delay: 2 }}
            />

            {/* Floating Positive Metrics */}
            <motion.g
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: [0, 1, 1, 0], scale: [0.5, 1.2, 1, 1], y: [0, -20] }}
              transition={{ duration: 2, delay: 2.5, repeat: Infinity, repeatDelay: 3 }}
            >
              <rect x="440" y="280" width="80" height="30" rx="4" fill="var(--color-primary)" fillOpacity="0.2" stroke="var(--color-primary)" strokeWidth="1" />
              <text x="480" y="300" textAnchor="middle" fill="var(--color-primary)" fontSize="14" fontWeight="bold" fontFamily="var(--font-display)">+24.8%</text>
            </motion.g>

            <motion.g
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: [0, 1, 1, 0], scale: [0.5, 1.2, 1, 1], y: [0, -20] }}
              transition={{ duration: 2, delay: 4.5, repeat: Infinity, repeatDelay: 3 }}
            >
              <rect x="840" y="80" width="80" height="30" rx="4" fill="var(--color-primary)" fillOpacity="0.2" stroke="var(--color-primary)" strokeWidth="1" />
              <text x="880" y="100" textAnchor="middle" fill="var(--color-primary)" fontSize="14" fontWeight="bold" fontFamily="var(--font-display)">+112.4%</text>
            </motion.g>
          </svg>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-medium mb-6 uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Fintech Marketing Specialists
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] mb-6">
            Data-Driven Growth for <span className="text-gradient-primary">Fintech</span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
            We scale Forex, Crypto, and Fintech brands with aggressive, ROI-focused marketing strategies.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/services#performance-engine">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none h-12 px-8 text-base" data-testid="button-hero-engine">
                Start Your Performance Engine
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="/services#performance-engine">
              <Button size="lg" variant="outline" className="border-white/20 hover:bg-white/5 rounded-none h-12 px-8 text-base" data-testid="button-hero-engine-outline">
                Your Performance Engine
              </Button>
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-8 border-t border-white/10 pt-8">
            <div>
              <h3 className="text-3xl font-bold font-display">15+</h3>
              <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Years Exp</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold font-display">$20M+</h3>
              <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Ad Spend Managed</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold font-display">Global</h3>
              <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">Reach</p>
            </div>
          </div>
        </motion.div>

        {/* Abstract Floating UI Elements (Decorative) */}
        <motion.div 
          className="hidden lg:block relative h-[600px]"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Card 1: Analytics */}
          <div className="absolute top-10 right-10 w-72 glass-panel p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/20 rounded text-primary"><BarChart3 size={18} /></div>
                <span className="font-medium text-sm">ROI Tracking</span>
              </div>
              <span className="text-primary font-bold">+124%</span>
            </div>
            <div className="h-24 flex items-end gap-1">
              {[40, 60, 45, 70, 65, 85, 80].map((h, i) => (
                <div key={i} className="flex-1 bg-gradient-to-t from-primary/20 to-primary/60" style={{ height: `${h}%` }}></div>
              ))}
            </div>
          </div>

          {/* Card 2: Strategy */}
          <div className="absolute bottom-20 left-10 w-64 glass-panel p-6 z-20">
             <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-primary/20 rounded text-primary"><Target size={18} /></div>
                <span className="font-medium text-sm">Aggressive Scaling</span>
              </div>
              <p className="text-xs text-muted-foreground">Maximizing market share with high-velocity campaigns.</p>
          </div>

           {/* Card 3: Global */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 glass-panel p-6 -z-10 blur-sm opacity-50">
             <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-purple-500/20 rounded text-purple-500"><Globe size={18} /></div>
                <span className="font-medium text-sm">Global Reach</span>
              </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
