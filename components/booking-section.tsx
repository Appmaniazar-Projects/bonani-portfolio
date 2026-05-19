"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const experienceOptions = [
  "The Soloist",
  "The Ensemble",
  "The Signature Collection",
  "The Master's Circle",
  "Commissioned Composition",
  "Private Consultation",
];

export function BookingSection() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    experience: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Booking request:", formData);
    setIsSubmitted(true);
  };

  return (
    <section id="booking" className="py-24 md:py-32 bg-card">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary uppercase tracking-[0.3em] text-sm mb-4">
            The Invitation
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-foreground mb-6 text-balance">
            Begin the Conversation
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Your narrative, composed by a master. To inquire about availability, discuss a
            bespoke commission, or request a private consultation, please complete the form below.
          </p>
        </motion.div>

        {isSubmitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16 border border-primary/30 bg-background/50"
          >
            <div className="text-primary text-5xl mb-6">♪</div>
            <h3 className="font-serif text-2xl text-foreground mb-4">
              Thank You for Your Interest
            </h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              We have received your inquiry and will be in touch within 48 hours to begin
              composing your unique experience.
            </p>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="firstName"
                  className="block text-sm text-muted-foreground mb-2 uppercase tracking-wider"
                >
                  First Name
                </label>
                <Input
                  id="firstName"
                  type="text"
                  required
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className="bg-background border-border/50 focus:border-primary text-foreground h-12"
                  placeholder="First name"
                />
              </div>
              <div>
                <label
                  htmlFor="lastName"
                  className="block text-sm text-muted-foreground mb-2 uppercase tracking-wider"
                >
                  Last Name
                </label>
                <Input
                  id="lastName"
                  type="text"
                  required
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  className="bg-background border-border/50 focus:border-primary text-foreground h-12"
                  placeholder="Last name"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm text-muted-foreground mb-2 uppercase tracking-wider"
                >
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-background border-border/50 focus:border-primary text-foreground h-12"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm text-muted-foreground mb-2 uppercase tracking-wider"
                >
                  Phone Number
                </label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="bg-background border-border/50 focus:border-primary text-foreground h-12"
                  placeholder="+27 XX XXX XXXX"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="experience"
                className="block text-sm text-muted-foreground mb-2 uppercase tracking-wider"
              >
                Experience of Interest
              </label>
              <select
                id="experience"
                value={formData.experience}
                onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                className="w-full h-12 px-3 bg-background border border-border/50 focus:border-primary text-foreground rounded-sm appearance-none cursor-pointer"
              >
                <option value="">Select an experience</option>
                {experienceOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm text-muted-foreground mb-2 uppercase tracking-wider"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-3 py-3 bg-background border border-border/50 focus:border-primary focus:outline-none text-foreground rounded-sm resize-none"
                placeholder="Tell us about your occasion, your vision, or any specific requests..."
              />
            </div>

            <div className="text-center pt-4">
              <Button
                type="submit"
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-12 py-6 text-sm tracking-widest uppercase"
              >
                Submit Message
              </Button>
            </div>

            <div className="flex flex-wrap justify-center gap-x-10 gap-y-3 pt-6 text-sm text-muted-foreground">
              <a
                href="mailto:mambi@bluenote.africa?subject=Press%20inquiry"
                className="hover:text-primary transition-colors underline-offset-4 hover:underline"
              >
                Press Inquiries
              </a>
              <a
                href="mailto:mambi@bluenote.africa?subject=Join%20our%20team"
                className="hover:text-primary transition-colors underline-offset-4 hover:underline"
              >
                Join Our Team
              </a>
              <a
                href="mailto:mambi@bluenote.africa?subject=Support%20our%20mission"
                className="hover:text-primary transition-colors underline-offset-4 hover:underline"
              >
                Support Our Mission
              </a>
            </div>
          </motion.form>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 pt-16 border-t border-border/30"
        >
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-primary uppercase tracking-[0.2em] text-xs mb-2">Email</p>
              <a
                href="mailto:mambi@bluenote.africa"
                className="text-foreground hover:text-primary transition-colors"
              >
                mambi@bluenote.africa
              </a>
            </div>
            <div>
              <p className="text-primary uppercase tracking-[0.2em] text-xs mb-2">Mobile</p>
              <a
                href="tel:+27614672643"
                className="text-foreground hover:text-primary transition-colors"
              >
                +27 61 467 2643
              </a>
            </div>
            <div>
              <p className="text-primary uppercase tracking-[0.2em] text-xs mb-2">Location</p>
              <p className="text-foreground">Gauteng, South Africa</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
