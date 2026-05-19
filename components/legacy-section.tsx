"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const artifacts = [
  {
    title: "The Signature Edition Vinyl",
    description:
      "A strictly limited, numbered 180-gram vinyl collection of definitive recordings, housed in a bespoke box with commissioned art and liner notes.",
  },
  {
    title: "The Commissioned Composition",
    description:
      "The apex of musical patronage. We will compose, arrange, and record a unique piece of music for you or your brand. You become the sole owner of this original work.",
  },
  {
    title: "The Sonic Portrait",
    description:
      "A more accessible commission, creating a short, personalised musical piece for a specific person or occasion.",
  },
];

export function LegacySection() {
  return (
    <section id="legacy" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-square overflow-hidden"
          >
            <Image
              src="/images/vinyl-collection.jpg"
              alt="The Legacy Collection - Signature Edition Vinyl"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/30 to-transparent" />
          </motion.div>

          {/* Content */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-primary uppercase tracking-[0.3em] text-sm mb-4"
            >
              The Third Movement
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-3xl md:text-5xl font-light text-foreground mb-6 text-balance"
            >
              The Legacy Collection
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-muted-foreground mb-4"
            >
              Art You Can Hold. A Legacy You Can Own.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-muted-foreground leading-relaxed mb-8"
            >
              In a digital world, we create artifacts. The Legacy Collection is our 
              commitment to the tangible, the permanent, and the collectible.
            </motion.p>

            <div className="space-y-6">
              {artifacts.map((artifact, index) => (
                <motion.div
                  key={artifact.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="p-6 border border-border/50 bg-card/50"
                >
                  <h3 className="font-serif text-lg text-foreground mb-2">
                    {artifact.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {artifact.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
