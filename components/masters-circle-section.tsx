"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const offerings = [
  {
    title: "The Connoisseur's Cohort",
    description:
      "Limited to 6 members. A 10-week journey into jazz harmony, history, and piano technique for the sophisticated amateur.",
  },
  {
    title: "Corporate Improvisation Labs",
    description:
      "We repurpose the principles of jazz—listening, adaptation, and innovation—into a powerful half-day workshop for executive leadership teams.",
  },
  {
    title: "Private Musical Stewardship",
    description:
      "One-on-one coaching for the individual who wishes to achieve a specific personal musical goal.",
  },
];

export function MastersCircleSection() {
  return (
    <section id="masters-circle" className="py-24 md:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-primary uppercase tracking-[0.3em] text-sm mb-4"
            >
              The Second Movement
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-3xl md:text-5xl font-light text-foreground mb-3 text-balance"
            >
              The Master&apos;s Circle
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.14 }}
              className="text-muted-foreground text-xs sm:text-sm uppercase tracking-[0.12em] sm:tracking-[0.2em] md:tracking-[0.28em] mb-8 text-balance"
            >
              The Art of Listening, The Joy of Mastery
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-muted-foreground text-lg leading-relaxed mb-8"
            >
              The ultimate luxury is self-improvement. The Master&apos;s Circle is an exclusive 
              society for those who wish to deepen their understanding of music, not as 
              passive listeners, but as active participants in its creation.
            </motion.p>

            <div className="space-y-6">
              {offerings.map((offering, index) => (
                <motion.div
                  key={offering.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  className="border-l-2 border-primary/30 pl-6"
                >
                  <h3 className="font-serif text-lg text-foreground mb-2">
                    {offering.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {offering.description}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-muted-foreground italic mt-8"
            >
              &ldquo;This is not a lesson. It is a dialogue with mastery, set within a community of peers.&rdquo;
            </motion.p>
          </div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[4/5] overflow-hidden order-first lg:order-last"
          >
            <Image
              src="/images/masterclass.jpg"
              alt="Master's Circle - Piano Masterclass"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
