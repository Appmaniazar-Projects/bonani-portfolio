"use client";

import { motion } from "framer-motion";

const circles = [
  {
    title: "The Atelier Sessions",
    description:
      "Experience leads to interest in The Master's Circle and purchase of The Legacy Collection.",
    offsetClass: "md:translate-y-8",
  },
  {
    title: "The Master's Circle",
    description:
      "Education creates advocates who book The Atelier Sessions and collect The Legacy Collection.",
    offsetClass: "md:-translate-y-4 z-10",
  },
  {
    title: "The Legacy Collection",
    description:
      "Artifact establishes prestige that validates the value of The Atelier Sessions and The Master's Circle.",
    offsetClass: "md:translate-y-8",
  },
];

export function IntegratedWorldSection() {
  return (
    <section id="integrated-world" className="py-24 md:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-24 max-w-3xl mx-auto"
        >
          <p className="text-primary uppercase tracking-[0.3em] text-sm mb-4">
            The Crescendo
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-foreground mb-3 text-balance">
            Our Integrated World
          </h2>
          <p className="text-muted-foreground text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.28em] mb-6 text-balance">
            A Synergistic Ecosystem of Artistry
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Three domains — one philosophy. Each thread reinforces the others: what we perform, what we
            teach, and what we leave behind as legacy.
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row flex-wrap md:flex-nowrap justify-center items-center gap-10 md:gap-0 md:max-w-5xl md:mx-auto">
          {circles.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className={`relative shrink-0 w-[min(100%,280px)] aspect-square rounded-full border border-primary/35 bg-background/40 backdrop-blur-sm flex flex-col items-center justify-center text-center px-8 py-10 ${item.offsetClass} md:-mx-6`}
            >
              <h3 className="font-serif text-xl md:text-2xl text-foreground mb-3">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-muted-foreground italic mt-16 md:mt-20 max-w-3xl mx-auto leading-relaxed text-balance"
        >
          &ldquo;Our offerings are not separate entities. They are a curated ecosystem, allowing our
          patrons to engage with artistry at multiple levels, each enhancing the value of the
          others.&rdquo;
        </motion.p>
      </div>
    </section>
  );
}
