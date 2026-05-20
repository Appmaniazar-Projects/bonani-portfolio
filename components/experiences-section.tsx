"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Images } from "lucide-react";
import {
  ExperienceGalleryDialog,
  type GalleryImage,
} from "@/components/experience-gallery-dialog";

const soloistGallery: GalleryImage[] = [
  {
    src: "/images/Image 1-soloist.jpg",
    alt: "The Soloist — intimate performance setting",
    caption: "Private residence",
  },
  {
    src: "/images/image 2-soloist.jpg",
    alt: "The Soloist — corporate salon performance",
    caption: "Corporate salon",
  },
  {
    src: "/images/image 3-soloist.jpg",
    alt: "The Soloist — elegant reception setting",
    caption: "Sophisticated reception",
  },
];

const ensembleGallery: GalleryImage[] = [
  {
    src: "/images/image 1-ensamble.jpg",
    alt: "The Ensemble — duet configuration",
    caption: "Duet",
  },
  {
    src: "/images/image 2-ensemble.jpg",
    alt: "The Ensemble — trio configuration",
    caption: "Trio",
  },
  {
    src: "/images/image 3-ensemble.jpg",
    alt: "The Ensemble — quartet configuration",
    caption: "Quartet",
  },
];

/** Placeholder until dedicated Signature Collection assets are added */
const signatureCollectionGallery: GalleryImage[] = [
  {
    src: soloistGallery[0].src,
    alt: "The Signature Collection — intimate curated evening",
    caption: "Soloist setting",
  },
  {
    src: soloistGallery[1].src,
    alt: "The Signature Collection — corporate landmark event",
    caption: "Corporate salon",
  },
  {
    src: ensembleGallery[0].src,
    alt: "The Signature Collection — duet with guest artist",
    caption: "Duet configuration",
  },
  {
    src: ensembleGallery[1].src,
    alt: "The Signature Collection — trio celebration",
    caption: "Trio configuration",
  },
];

const experiences = [
  {
    id: "soloist",
    number: "01",
    title: "The Soloist",
    subtitle: "Intimate Excellence",
    description:
      "The pure, powerful intimacy of a grand piano and master pianist. Ideal for sophisticated receptions and intimate dinners.",
    features: ["Solo piano performance", "Tailored repertoire", "Up to 3 hours"],
    gallery: soloistGallery,
    galleryDescription:
      "Explore the settings and atmospheres available for a solo piano experience.",
  },
  {
    id: "ensemble",
    number: "02",
    title: "The Ensemble",
    subtitle: "Signature Offering",
    description:
      "The rich, interactive dialogue of a hand-picked trio or quartet. The signature offering for galas and milestone celebrations.",
    features: ["Curated ensemble", "Custom arrangements", "Full evening programs"],
    gallery: ensembleGallery,
    galleryDescription:
      "From duet to quartet — explore the ensemble configurations available for your occasion.",
  },
  {
    id: "signature-collection",
    number: "03",
    title: "The Signature Collection",
    subtitle: "Landmark Occasions",
    description:
      "An unparalleled event featuring a curated collaboration with a top-tier national or international guest artist.",
    features: ["Guest artist collaboration", "Exclusive performances", "Unforgettable moments"],
    gallery: signatureCollectionGallery,
    galleryDescription:
      "A preview of landmark occasions — curated from our Soloist and Ensemble experiences until dedicated Signature Collection imagery is added.",
  },
];

export function ExperiencesSection() {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [activeExperience, setActiveExperience] = useState<(typeof experiences)[0] | null>(
    null
  );

  const openGallery = (exp: (typeof experiences)[0]) => {
    if (!exp.gallery?.length) return;
    setActiveExperience(exp);
    setGalleryOpen(true);
  };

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
          {experiences.map((exp, index) => {
            const hasGallery = Boolean(exp.gallery?.length);

            return (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                role={hasGallery ? "button" : undefined}
                tabIndex={hasGallery ? 0 : undefined}
                onClick={hasGallery ? () => openGallery(exp) : undefined}
                onKeyDown={
                  hasGallery
                    ? (e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          openGallery(exp);
                        }
                      }
                    : undefined
                }
                className={`group relative border border-border/50 p-8 md:p-10 bg-card transition-colors duration-500 ${
                  hasGallery
                    ? "cursor-pointer hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                    : "hover:border-primary/50"
                }`}
              >
                <div className="text-primary/30 font-serif text-6xl md:text-7xl absolute top-4 right-4 group-hover:text-primary/50 transition-colors pointer-events-none">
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
                        <span className="w-1 h-1 bg-primary rounded-full shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {hasGallery && (
                    <p className="mt-6 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary group-hover:text-primary/90">
                      <Images className="h-3.5 w-3.5" strokeWidth={1.5} />
                      View gallery
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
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

      {activeExperience?.gallery && (
        <ExperienceGalleryDialog
          open={galleryOpen}
          onOpenChange={setGalleryOpen}
          title={activeExperience.title}
          subtitle={activeExperience.subtitle}
          description={activeExperience.galleryDescription}
          images={activeExperience.gallery}
        />
      )}
    </section>
  );
}
