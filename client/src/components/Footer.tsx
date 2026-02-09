import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-background border-t border-white/10 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="text-2xl font-bold font-display tracking-tighter block mb-6">
              CLICKEON<span className="text-primary">.</span>
            </div>
            <p className="text-muted-foreground max-w-md mb-8">
              We are a specialized marketing agency focused on Forex & Crypto brands. 
              Since 2022, we've been helping financial companies scale aggressively with data-driven precision.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-6">Services</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link href="/contact"><span className="hover:text-primary transition-colors cursor-pointer">SEO Solutions</span></Link></li>
              <li><Link href="/contact"><span className="hover:text-primary transition-colors cursor-pointer">Performance Marketing</span></Link></li>
              <li><Link href="/contact"><span className="hover:text-primary transition-colors cursor-pointer">Martech Integration</span></Link></li>
              <li><Link href="/contact"><span className="hover:text-primary transition-colors cursor-pointer">Brand Reputation</span></Link></li>
              <li><Link href="/contact"><span className="hover:text-primary transition-colors cursor-pointer">Market Expansion</span></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li>395 Sheikh Zayed Road, Dubai</li>
              <li>
                <a href="mailto:sales@clickeon.com" className="hover:text-primary transition-colors">sales@clickeon.com</a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link href="/about"><span className="hover:text-primary transition-colors cursor-pointer">About Us</span></Link></li>
              <li><Link href="/join-team"><span className="hover:text-primary transition-colors cursor-pointer">Join Our Team</span></Link></li>
              <li><Link href="/privacy"><span className="hover:text-primary transition-colors cursor-pointer">Privacy Policy</span></Link></li>
              <li><Link href="/terms"><span className="hover:text-primary transition-colors cursor-pointer">Terms of Service</span></Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Clickeon. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
