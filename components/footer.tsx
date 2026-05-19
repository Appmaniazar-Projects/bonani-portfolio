"use client";

import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer className="py-16 bg-background border-t border-border/30">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h3 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
            Blue Note Atelier
          </h3>
          <p className="text-primary uppercase tracking-[0.3em] text-sm mb-8">
            The Sound of Exclusivity
          </p>

          <div className="flex flex-wrap justify-center gap-8 mb-8 text-sm text-muted-foreground">
            <a
              href="https://www.bluenote.africa"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              www.bluenote.africa
            </a>
            <a
              href="mailto:mambi@bluenote.africa"
              className="hover:text-primary transition-colors"
            >
              mambi@bluenote.africa
            </a>
            <a
              href="tel:+27614672643"
              className="hover:text-primary transition-colors"
            >
              +27 61 467 2643
            </a>
          </div>

          <div className="pt-8 border-t border-border/30">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Blue Note Atelier. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Bonani Mambi, Gauteng, South Africa
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
