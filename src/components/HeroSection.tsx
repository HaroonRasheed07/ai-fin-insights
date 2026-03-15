import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, Zap, BarChart3 } from "lucide-react";

export const HeroSection = () => (
  <section className="relative pt-32 pb-24 px-6 overflow-hidden bg-grid">
    {/* Gradient orbs */}
    <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

    <div className="max-w-6xl mx-auto text-center relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-mono mb-8 shadow-depth"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
        </span>
        AVAILABLE FOR Q3 PROJECTS
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-foreground mb-6 leading-[1.1]"
      >
        AI-Powered{" "}
        <span className="text-gradient-primary">Financial Analytics</span>
        <br />& Market Prediction
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="max-w-2xl mx-auto text-lg text-muted-foreground mb-10"
      >
        I build intelligent systems for stock market analysis, crypto forecasting,
        and automated financial dashboards. Transforming raw market data into executable alpha.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-4"
      >
        <a
          href="https://www.fiverr.com/users/haroon_ch07/manage_gigs"
          target="_blank"
          rel="noopener noreferrer"
          className="px-8 py-4 bg-primary text-primary-foreground font-bold rounded-lg hover:shadow-glow transition-all duration-200 w-full sm:w-auto text-center"
        >
          Hire on Fiverr — From $120
        </a>
        <a
          href="/portfolio"
          className="px-8 py-4 bg-surface text-foreground font-medium rounded-lg shadow-depth hover:bg-surface-hover transition-all w-full sm:w-auto text-center flex items-center justify-center gap-2"
        >
          View Projects <ArrowRight size={16} />
        </a>
      </motion.div>

      {/* Stats bar */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
      >
        {[
          { icon: TrendingUp, label: "Prediction Accuracy", value: "94%" },
          { icon: BarChart3, label: "Projects Delivered", value: "50+" },
          { icon: Zap, label: "On-Time Delivery", value: "99%" },
          { icon: TrendingUp, label: "Client Satisfaction", value: "5.0★" },
        ].map((stat, i) => (
          <div key={i} className="p-4 rounded-xl bg-surface shadow-depth text-center">
            <stat.icon className="w-5 h-5 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold font-mono text-foreground">{stat.value}</div>
            <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
          </div>
        ))}
      </motion.div>
    </div>
  </section>
);
