import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Mail, Github, ExternalLink, Send } from "lucide-react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name.trim() && form.email.trim() && form.message.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <>
      <Navbar />
      <main className="pt-16">
        <div className="py-16 px-6 text-center">
          <span className="text-xs font-mono text-primary tracking-widest uppercase">Contact</span>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">
            Let's Build Something
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Ready to transform your financial data into actionable intelligence? Get in touch.
          </p>
        </div>

        <section className="pb-24 px-6">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="p-6 rounded-xl bg-surface shadow-depth">
                <h3 className="font-semibold text-foreground mb-4">Direct Links</h3>
                <div className="space-y-4">
                  <a href="https://www.fiverr.com/users/haroon_ch07/manage_gigs" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center"><ExternalLink size={16} className="text-primary" /></div>
                    Hire on Fiverr — From $120
                  </a>
                  <a href="mailto:haroonchoudhary2322@gmail.com" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center"><Mail size={16} className="text-primary" /></div>
                    haroonchoudhary2322@gmail.com
                  </a>
                  <a href="https://github.com/HaroonRasheed07" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center"><Github size={16} className="text-primary" /></div>
                    GitHub — HaroonRasheed07
                  </a>
                </div>
              </div>

              <div className="p-6 rounded-xl bg-surface shadow-depth">
                <h3 className="font-semibold text-foreground mb-2">Response Time</h3>
                <p className="text-sm text-muted-foreground">Typically within 2-4 hours during business hours. Urgent projects accommodated.</p>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              {submitted ? (
                <div className="p-8 rounded-xl bg-surface shadow-depth text-center">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Message Sent!</h3>
                  <p className="text-sm text-muted-foreground">I'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="p-6 rounded-xl bg-surface shadow-depth space-y-4">
                  <div>
                    <label className="text-xs font-mono text-muted-foreground mb-1.5 block">Name</label>
                    <input
                      type="text"
                      required
                      maxLength={100}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-background text-foreground placeholder:text-muted-foreground shadow-depth focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-muted-foreground mb-1.5 block">Email</label>
                    <input
                      type="email"
                      required
                      maxLength={255}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-background text-foreground placeholder:text-muted-foreground shadow-depth focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-muted-foreground mb-1.5 block">Project Details</label>
                    <textarea
                      required
                      maxLength={1000}
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-background text-foreground placeholder:text-muted-foreground shadow-depth focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm resize-none"
                      placeholder="Describe your project..."
                    />
                  </div>
                  <button type="submit" className="w-full px-6 py-3 bg-primary text-primary-foreground font-bold rounded-lg hover:shadow-glow transition-all text-sm">
                    Send Message
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Contact;
