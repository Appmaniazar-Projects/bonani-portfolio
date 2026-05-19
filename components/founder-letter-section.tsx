"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function FounderLetterSection() {
  return (
    <section id="founder" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-stretch gap-10 lg:gap-0">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[4/5] max-h-[min(85vh,720px)] overflow-hidden mx-auto w-full max-w-md shrink-0 lg:mx-0 lg:max-w-none lg:flex-[0_0_42%] lg:max-w-[min(42vw,480px)]"
          >
            <Image
              src="/images/bonani-portrait.jpg"
              alt="Bonani Mambi — founder of Blue Note Atelier"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          </motion.div>

          <div
            className="hidden lg:block w-px shrink-0 self-stretch bg-border/50 mx-8 xl:mx-10"
            aria-hidden
          />

          <div className="lg:pt-4 lg:flex-1 lg:min-w-0 lg:pl-2">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-primary uppercase tracking-[0.3em] text-sm mb-4"
            >
              The Maestro&apos;s Prelude
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="font-serif text-3xl md:text-5xl font-light text-foreground mb-8 text-balance"
            >
              A Letter from the Founder
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="text-muted-foreground text-lg leading-relaxed"
            >
              <blockquote className="space-y-6 border-0 m-0 p-0 font-[inherit]">
                <p>
                  &ldquo;For over thirty-five years, my life has been a conversation with the piano.
                  From the smoky jazz clubs of my youth to the concert halls of the world, I have
                  pursued one truth: that music is not merely sound, but the most profound language of
                  human emotion.
                </p>
                <p>
                  Today, that conversation evolves. I am moving beyond the public stage to create
                  something more intimate, more personal, and ultimately, more meaningful.
                </p>
                <p>
                  This portfolio is an invitation&mdash;not to a concert, but to a collaboration. It is
                  for those who understand that the ultimate luxury is not ownership, but experience;
                  not just hearing, but understanding.
                </p>
                <p>
                  I invite you to explore a world where artistry and exclusivity converge.&rdquo;
                </p>
              </blockquote>

              <div className="mt-10 space-y-1">
                <p className="text-muted-foreground">Sincerely,</p>
                <p className="font-serif text-2xl md:text-3xl text-foreground">Bonani Mambi</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
