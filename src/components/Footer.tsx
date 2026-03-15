import { Github, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => (
  <footer className="py-16 px-6 bg-surface/50 border-t border-border/50">
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">H</span>
            </div>
            <span className="font-bold text-foreground text-lg">Haroon<span className="text-primary">.dev</span></span>
          </div>
          <p className="text-sm text-muted-foreground max-w-sm mb-6">
            AI-powered financial analytics & market prediction systems. Building intelligent tools for traders and funds.
          </p>
          <div className="flex gap-3">
            <a href="https://github.com/HaroonRasheed07" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center text-secondary-foreground hover:text-primary transition-colors">
              <Github size={16} />
            </a>
            <a href="mailto:haroonchoudhary2322@gmail.com" className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center text-secondary-foreground hover:text-primary transition-colors">
              <Mail size={16} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-foreground mb-4">Navigation</h4>
          <div className="space-y-2">
            {["Services", "Portfolio", "Case Studies", "Blog", "Contact"].map((item) => (
              <Link key={item} to={`/${item.toLowerCase().replace(" ", "-")}`} className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                {item}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-foreground mb-4">Services</h4>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>Stock Prediction</p>
            <p>Crypto Analytics</p>
            <p>AI Dashboards</p>
            <p>Data Automation</p>
            <p>Model Fine-Tuning</p>
          </div>
        </div>
      </div>

      <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-muted-foreground">© 2024 Haroon. All rights reserved.</p>
        <p className="text-xs text-muted-foreground font-mono">
          <a href="mailto:haroonchoudhary2322@gmail.com" className="hover:text-primary transition-colors">
            haroonchoudhary2322@gmail.com
          </a>
        </p>
      </div>
    </div>
  </footer>
);
