"use client";

import { motion } from "framer-motion";

const principles = [
  {
    title: "Bespoke Curation",
    description:
      "No two experiences are alike. Every note, every program, every session is tailored to the narrative of the client.",
  },
  {
    title: "Uncompromising Excellence",
    description:
      "With a Bachelor's degree and 35 years of leading ensembles, we represent the pinnacle of musical craft.",
  },
  {
    title: "Discreet Exclusivity",
    description:
      "We are the best-kept secret of Gauteng's elite. Our work is experienced by invitation only.",
  },
];

export function PhilosophySection() {
  return (
    <section id="philosophy" className="py-24 md:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <p className="text-primary uppercase tracking-[0.12em] sm:tracking-[0.2em] md:tracking-[0.28em] text-sm mb-4 text-balance">
            The Art of Curation, The Power of Legacy
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-foreground mb-3 text-balance">
            The Philosophy
          </h2>
          <p className="text-muted-foreground text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.28em] mb-6 text-balance">
            Our Symphony of Principles
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Three commitments govern every engagement — from the first inquiry to the final bow.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {principles.map((principle, index) => (
            <motion.div
              key={principle.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="p-8 md:p-10 border border-border/50 bg-background/50"
            >
              <div className="text-primary text-sm uppercase tracking-[0.2em] mb-4">
                0{index + 1}
              </div>
              <h3 className="font-serif text-xl md:text-2xl text-foreground mb-4">
                {principle.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">{principle.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
