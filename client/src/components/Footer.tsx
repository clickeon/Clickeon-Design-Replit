import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-background border-t border-white/10 py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-start">
          <div className="col-span-2 md:col-span-1">
            <div className="text-xl font-bold font-display tracking-tighter block mb-4">
              CLICKEON<span className="text-primary">.</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Institutional precision for global fintech brands.
            </p>
          </div>
          
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-4 text-primary">Services</h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li><a href="/services#fintech-seo" className="hover:text-primary transition-colors cursor-pointer">Fintech SEO</a></li>
              <li><a href="/services#media-buying" className="hover:text-primary transition-colors cursor-pointer">Media Buying</a></li>
              <li><a href="/services#martech" className="hover:text-primary transition-colors cursor-pointer">Martech</a></li>
              <li><a href="/services#pr-management" className="hover:text-primary transition-colors cursor-pointer">PR Management</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-4 text-primary">Markets</h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li><Link href="/contact"><span className="hover:text-primary transition-colors cursor-pointer">Forex</span></Link></li>
              <li><Link href="/contact"><span className="hover:text-primary transition-colors cursor-pointer">Crypto</span></Link></li>
              <li><Link href="/contact"><span className="hover:text-primary transition-colors cursor-pointer">Expansion</span></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-4 text-primary">Company</h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li><Link href="/about"><span className="hover:text-primary transition-colors cursor-pointer">About</span></Link></li>
              <li><Link href="/join-team"><span className="hover:text-primary transition-colors cursor-pointer">Careers</span></Link></li>
              <li><Link href="/privacy"><span className="hover:text-primary transition-colors cursor-pointer">Privacy</span></Link></li>
              <li><Link href="/terms"><span className="hover:text-primary transition-colors cursor-pointer">Terms</span></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-4 text-primary">Contact</h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li className="truncate">The One Tower - Sheikh Zayed Rd - Al Thanyah First - Barsha Heights - Dubai</li>
              <li>
                <a href="mailto:sales@clickeon.com" className="hover:text-primary transition-colors">sales@clickeon.com</a>
              </li>
              <li>
                <a href="https://www.linkedin.com/company/clickeon" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">LinkedIn</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-[10px] text-muted-foreground uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} Clickeon. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
