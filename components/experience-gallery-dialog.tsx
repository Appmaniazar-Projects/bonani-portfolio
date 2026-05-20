"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export type GalleryImage = {
  src: string;
  alt: string;
  caption?: string;
};

type ExperienceGalleryDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  subtitle: string;
  description?: string;
  images: GalleryImage[];
};

export function ExperienceGalleryDialog({
  open,
  onOpenChange,
  title,
  subtitle,
  description,
  images,
}: ExperienceGalleryDialogProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedImage = selectedIndex !== null ? images[selectedIndex] : null;

  useEffect(() => {
    if (!open) setSelectedIndex(null);
  }, [open]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((i) =>
          i === null ? null : (i - 1 + images.length) % images.length
        );
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((i) => (i === null ? null : (i + 1) % images.length));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, images.length]);

  const goToPrevious = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + images.length) % images.length);
  };

  const goToNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % images.length);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-4xl max-h-[90vh] overflow-y-auto border-border/50 bg-card p-6 sm:p-8"
        onEscapeKeyDown={(e) => {
          if (selectedIndex !== null) {
            e.preventDefault();
            setSelectedIndex(null);
          }
        }}
      >
        <DialogHeader>
          <p className="text-primary uppercase tracking-[0.2em] text-xs">{subtitle}</p>
          <DialogTitle className="font-serif text-2xl md:text-3xl font-light text-foreground">
            {title}
          </DialogTitle>
          {description && (
            <DialogDescription className="text-muted-foreground text-left leading-relaxed">
              {description}
            </DialogDescription>
          )}
        </DialogHeader>

        <p className="text-xs text-muted-foreground -mt-1 mb-1">
          Click an image to view full size
        </p>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-2">
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className="group relative aspect-[4/3] overflow-hidden border border-border/50 bg-background text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
              aria-label={`View full size: ${image.alt}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <span className="absolute inset-0 bg-background/0 group-hover:bg-background/20 transition-colors" />
              <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-background/80 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="h-4 w-4" strokeWidth={1.5} />
              </span>
              {image.caption && (
                <span className="absolute bottom-0 left-0 right-0 bg-background/80 px-3 py-2 text-xs text-muted-foreground">
                  {image.caption}
                </span>
              )}
            </button>
          ))}
        </div>

        {selectedImage && selectedIndex !== null && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-background/95 backdrop-blur-sm p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`Full size: ${selectedImage.alt}`}
            onClick={() => setSelectedIndex(null)}
          >
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 z-[101] text-foreground hover:bg-primary/10"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close full size view"
            >
              <X className="h-5 w-5" />
            </Button>

            {images.length > 1 && (
              <>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-[101] h-10 w-10 text-foreground hover:bg-primary/10"
                  onClick={(e) => {
                    e.stopPropagation();
                    goToPrevious();
                  }}
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-6 w-6" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-[101] h-10 w-10 text-foreground hover:bg-primary/10"
                  onClick={(e) => {
                    e.stopPropagation();
                    goToNext();
                  }}
                  aria-label="Next image"
                >
                  <ChevronRight className="h-6 w-6" />
                </Button>
              </>
            )}

            <figure
              className="relative flex max-h-[85vh] max-w-[min(100%,56rem)] w-full flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full h-[min(75vh,720px)]">
                <Image
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  fill
                  className="object-contain"
                  sizes="100vw"
                  priority
                />
              </div>
              {(selectedImage.caption || images.length > 1) && (
                <figcaption className="mt-4 text-center text-sm text-muted-foreground">
                  {selectedImage.caption && (
                    <span className="block text-foreground/90 mb-1">
                      {selectedImage.caption}
                    </span>
                  )}
                  {images.length > 1 && (
                    <span>
                      {selectedIndex + 1} of {images.length}
                    </span>
                  )}
                </figcaption>
              )}
            </figure>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
