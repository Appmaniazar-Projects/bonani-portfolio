"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    number: "01",
    title: "The Soloist",
    subtitle: "Intimate Excellence",
    description:
      "The pure, powerful intimacy of a grand piano and master pianist. Ideal for sophisticated receptions and intimate dinners.",
    features: ["Solo piano performance", "Tailored repertoire", "Up to 3 hours"],
  },
  {
    number: "02",
    title: "The Ensemble",
    subtitle: "Signature Offering",
    description:
      "The rich, interactive dialogue of a hand-picked trio or quartet. The signature offering for galas and milestone celebrations.",
    features: ["Curated ensemble", "Custom arrangements", "Full evening programs"],
  },
  {
    number: "03",
    title: "The Signature Collection",
    subtitle: "Landmark Occasions",
    description:
      "An unparalleled event featuring a curated collaboration with a top-tier national or international guest artist.",
    features: ["Guest artist collaboration", "Exclusive performances", "Unforgettable moments"],
  },
];

export function ExperiencesSection() {
  return (
    <section id="experiences" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary uppercase tracking-[0.3em] text-sm mb-4">
            The First Movement
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-foreground mb-3 text-balance">
            The Blue Note Atelier Experience
          </h2>
          <p className="text-muted-foreground text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.28em] mb-6 text-balance max-w-2xl mx-auto">
            Sonic Landscapes for Discerning Gatherings
          </p>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Transform your home, corporate event, or private club into a bespoke concert hall.
            We craft the soundtrack to your most important moments.
          </p>
          <p className="text-muted-foreground text-xs sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.28em] mt-8 max-w-2xl mx-auto text-balance">
            Our Service Tiers:
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative border border-border/50 p-8 md:p-10 bg-card hover:border-primary/50 transition-colors duration-500"
            >
              <div className="text-primary/30 font-serif text-6xl md:text-7xl absolute top-4 right-4 group-hover:text-primary/50 transition-colors">
                {exp.number}
              </div>

              <div className="relative z-10">
                <p className="text-primary uppercase tracking-[0.2em] text-xs mb-2">
                  {exp.subtitle}
                </p>
                <h3 className="font-serif text-2xl md:text-3xl text-foreground mb-4">
                  {exp.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {exp.description}
                </p>

                <ul className="space-y-2">
                  {exp.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 text-sm text-muted-foreground"
                    >
                      <span className="w-1 h-1 bg-primary rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center text-muted-foreground italic mt-12 max-w-2xl mx-auto"
        >
          &ldquo;From re-imagining your favourite classical piece to scoring the narrative of your
          corporate brand, no brief is too complex.&rdquo;
        </motion.p>
      </div>
    </section>
  );
}
