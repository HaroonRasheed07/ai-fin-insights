import { useState } from "react";
import { motion } from "framer-motion";
import { Download, Mail } from "lucide-react";

export const LeadMagnetSection = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <section className="py-24 px-6 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto text-center relative z-10"
      >
        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <Download className="w-8 h-8 text-primary" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          The Quant Kit
        </h2>
        <p className="text-muted-foreground mb-2">
          Download my <span className="text-primary font-semibold">"Market Volatility Predictor"</span> Python Script (Lite Version)
        </p>
        <p className="text-sm text-muted-foreground mb-8">
          Free resource for traders who want to start building AI-powered analysis tools.
        </p>

        {submitted ? (
          <div className="p-6 rounded-xl bg-primary/10 text-primary font-medium">
            ✓ Check your email! Redirecting to download...
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-surface text-foreground placeholder:text-muted-foreground shadow-depth focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-primary text-primary-foreground font-bold rounded-lg hover:shadow-glow transition-all text-sm whitespace-nowrap"
            >
              Get Free Access
            </button>
          </form>
        )}
      </motion.div>
    </section>
  );
};
