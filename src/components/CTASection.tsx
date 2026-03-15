import { motion } from "framer-motion";

export const CTASection = () => (
  <section className="py-24 px-6 bg-surface/30 relative overflow-hidden">
    <div className="absolute top-0 left-1/3 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="max-w-3xl mx-auto text-center relative z-10"
    >
      <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
        Ready to Build Your <span className="text-primary">AI Trading System</span>?
      </h2>
      <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
        Let's transform your financial data into actionable intelligence. Projects start at $120.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <a
          href="https://www.fiverr.com/users/haroon_ch07/manage_gigs"
          target="_blank"
          rel="noopener noreferrer"
          className="px-8 py-4 bg-primary text-primary-foreground font-bold rounded-lg hover:shadow-glow transition-all w-full sm:w-auto text-center"
        >
          Hire AI Developer — From $120
        </a>
        <a
          href="/contact"
          className="px-8 py-4 bg-surface text-foreground font-medium rounded-lg shadow-depth hover:bg-surface-hover transition-all w-full sm:w-auto text-center"
        >
          Book Consultation
        </a>
      </div>
    </motion.div>
  </section>
);
