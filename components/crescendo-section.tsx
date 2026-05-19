"use client";

import { motion } from "framer-motion";

const ecosystem = [
  {
    title: "The Atelier Sessions",
    description:
      "Experience leads to interest in The Master's Circle and purchase of The Legacy Collection.",
  },
  {
    title: "The Master's Circle",
    description:
      "Education creates advocates who book The Atelier Sessions and collect The Legacy Collection.",
  },
  {
    title: "The Legacy Collection",
    description:
      "Artifact establishes prestige that validates the value of The Atelier Sessions and The Master's Circle.",
  },
];

export function CrescendoSection() {
  return (
    <section id="crescendo" className="py-24 md:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary uppercase tracking-[0.3em] text-sm mb-4">
            The Crescendo
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-foreground mb-6 text-balance">
            Our Integrated World
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A Synergistic Ecosystem of Artistry
          </p>
        </motion.div>

        {/* Ecosystem Diagram */}
        <div className="relative mb-16">
          {/* Connection Lines - visible on larger screens */}
          <div className="hidden lg:block absolute inset-0 pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 1200 200" preserveAspectRatio="none">
              <defs>
                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
                  <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
                </linearGradient>
              </defs>
              {/* Connecting arcs */}
              <path
                d="M 200 100 Q 400 30 600 100"
                fill="none"
                stroke="url(#lineGradient)"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
              <path
                d="M 600 100 Q 800 30 1000 100"
                fill="none"
                stroke="url(#lineGradient)"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
              <path
                d="M 200 100 Q 600 200 1000 100"
                fill="none"
                stroke="url(#lineGradient)"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
            </svg>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 relative">
            {ecosystem.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative group"
              >
                <div className="p-8 border border-border/50 bg-background/50 hover:border-primary/50 transition-all duration-500 h-full">
                  {/* Decorative corner */}
                  <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary/30 group-hover:border-primary transition-colors" />
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary/30 group-hover:border-primary transition-colors" />
                  
                  <h3 className="font-serif text-xl text-foreground mb-4 text-center">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed text-center">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center text-muted-foreground italic max-w-3xl mx-auto"
        >
          &ldquo;Our offerings are not separate entities. They are a curated ecosystem, allowing our patrons to engage with artistry 
          at multiple levels, each enhancing the value of the others.&rdquo;
        </motion.p>
      </div>
    </section>
  );
}
