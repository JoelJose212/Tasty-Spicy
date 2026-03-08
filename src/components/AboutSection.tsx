import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Clock, Utensils, Star, Award, Leaf, Heart, MapPin, Phone, Mail, Globe, ChefHat, Flame, GemIcon } from "lucide-react";

import butterChicken from "@/assets/food/butter-chicken.jpg";
import paneerTikka from "@/assets/food/paneer-tikka.jpg";
import chickenBiryani from "@/assets/food/chicken-biryani.jpg";

const hours = [
  { day: "Monday – Friday", time: "11:00 AM – 10:30 PM" },
  { day: "Saturday", time: "10:00 AM – 11:00 PM" },
  { day: "Sunday", time: "10:00 AM – 9:00 PM" },
];

const highlights = [
  { icon: Utensils, label: "50+ Authentic Dishes", desc: "From classic curries to royal biryanis", color: "text-saffron", bg: "bg-saffron/10" },
  { icon: Award, label: "Award Winning", desc: "Best Indian Restaurant 2025", color: "text-gold", bg: "bg-gold/10" },
  { icon: Clock, label: "25 Years of Legacy", desc: "Serving love since 1999", color: "text-primary", bg: "bg-primary/10" },
];

const stats = [
  { value: "50+", label: "Dishes" },
  { value: "25", label: "Years" },
  { value: "10K+", label: "Happy Guests" },
  { value: "4.9", label: "Rating" },
];

const galleryImages = [butterChicken, paneerTikka, chickenBiryani];

const values = [
  { icon: Leaf, title: "Farm to Table", desc: "We source the freshest ingredients daily from local farms and trusted suppliers, ensuring every dish bursts with natural flavour." },
  { icon: Flame, title: "Tandoor & Tradition", desc: "Our clay tandoor ovens and traditional cooking methods bring out smoky, authentic flavours that modern kitchens simply can't replicate." },
  { icon: Heart, title: "Made with Love", desc: "Every dish is hand-crafted by our master chefs who pour passion and decades of experience into each plate served." },
  { icon: GemIcon, title: "Premium Spices", desc: "We import whole spices directly from Kerala, Kashmir, and Rajasthan — freshly ground in-house for unmatched aroma and depth." },
];

const milestones = [
  { year: "1999", event: "Spice Garden opens its doors with just 8 tables and a dream" },
  { year: "2005", event: "Expanded to a full 120-seat fine dining experience" },
  { year: "2012", event: "Featured in India's Top 50 Restaurants by Food & Travel Magazine" },
  { year: "2018", event: "Launched our signature Dum Biryani festival, now an annual tradition" },
  { year: "2023", event: "Awarded 'Best Indian Restaurant' by Culinary Excellence Awards" },
  { year: "2025", event: "Introduced online ordering & celebrated 10K+ happy guests" },
];

const contactInfo = [
  { icon: MapPin, label: "42 Spice Lane, MG Road, Bengaluru, Karnataka 560001" },
  { icon: Phone, label: "+91 98765 43210" },
  { icon: Mail, label: "hello@spicegarden.in" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 px-4 bg-background overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-saffron font-body tracking-[0.2em] uppercase text-sm mb-4">Our Story</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            A Legacy of <span className="text-gradient-gold italic">Flavour</span>
          </h2>
          <p className="text-muted-foreground font-body max-w-2xl mx-auto leading-relaxed text-lg">
            Nestled in the heart of the city, Spice Garden has been a haven for those seeking
            the authentic taste of India. Our recipes, passed down through generations, celebrate
            the rich culinary heritage of every corner of the subcontinent.
          </p>
        </motion.div>

        {/* Stats Counter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              whileHover={{ y: -4, scale: 1.03 }}
              className="text-center py-6 px-4 bg-card rounded-xl border border-border/50 shadow-sm hover:shadow-warm transition-all duration-300"
            >
              <p className="font-display text-3xl md:text-4xl font-bold text-gradient-gold">{stat.value}</p>
              <p className="text-muted-foreground font-body text-sm mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {highlights.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
              whileHover={{ y: -6, boxShadow: "0 12px 40px -12px hsl(25 80% 28% / 0.2)" }}
              className="text-center p-8 bg-card rounded-xl shadow-sm border border-border/50 transition-all duration-300 cursor-default group"
            >
              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className={`w-16 h-16 mx-auto mb-5 rounded-2xl ${item.bg} flex items-center justify-center`}
              >
                <item.icon className={`w-7 h-7 ${item.color}`} />
              </motion.div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">{item.label}</h3>
              <p className="text-muted-foreground font-body text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Our Philosophy / Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-20"
        >
          <div className="text-center mb-10">
            <p className="text-saffron font-body tracking-[0.2em] uppercase text-xs mb-3">What We Stand For</p>
            <h3 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Our <span className="text-gradient-gold italic">Philosophy</span>
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                whileHover={{ y: -4 }}
                className="flex gap-4 p-6 bg-card rounded-xl border border-border/50 hover:shadow-warm transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-saffron/10 flex items-center justify-center flex-shrink-0 group-hover:bg-saffron/20 transition-colors">
                  <v.icon className="w-6 h-6 text-saffron" />
                </div>
                <div>
                  <h4 className="font-display text-base font-semibold text-foreground mb-1">{v.title}</h4>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed">{v.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Journey / Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-20"
        >
          <div className="text-center mb-10">
            <p className="text-saffron font-body tracking-[0.2em] uppercase text-xs mb-3">Our Journey</p>
            <h3 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              25 Years of <span className="text-gradient-gold italic">Excellence</span>
            </h3>
          </div>
          <div className="relative max-w-2xl mx-auto">
            {/* Timeline line */}
            <div className="absolute left-[22px] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-border/50" />
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                className={`relative flex items-start gap-4 mb-8 last:mb-0 md:items-center ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Dot */}
                <div className="absolute left-[15px] md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-saffron border-4 border-background z-10" />
                {/* Content */}
                <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${i % 2 === 0 ? "md:text-right md:pr-8" : "md:text-left md:pl-8"}`}>
                  <span className="font-display text-sm font-bold text-saffron">{m.year}</span>
                  <p className="text-muted-foreground font-body text-sm mt-1 leading-relaxed">{m.event}</p>
                </div>
                {/* Spacer for opposite side on desktop */}
                <div className="hidden md:block md:w-[calc(50%-2rem)]" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Mini Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid grid-cols-3 gap-3 mb-20 max-w-3xl mx-auto"
        >
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="rounded-xl overflow-hidden shadow-warm aspect-square"
            >
              <img src={img} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover" loading="lazy" />
            </motion.div>
          ))}
        </motion.div>

        {/* Opening Hours + Contact side by side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {/* Opening Hours */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="bg-warm-brown rounded-2xl p-8 text-center shadow-warm relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-saffron/5 rounded-bl-full" />
            <div className="absolute bottom-0 left-0 w-16 h-16 bg-saffron/5 rounded-tr-full" />
            <div className="relative z-10">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-saffron/10 flex items-center justify-center">
                <Clock className="w-6 h-6 text-saffron" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-cream mb-6">Opening Hours</h3>
              <div className="w-12 h-0.5 bg-saffron mx-auto mb-6" />
              <div className="space-y-4">
                {hours.map((h) => (
                  <motion.div
                    key={h.day}
                    whileHover={{ x: 4 }}
                    className="flex justify-between items-center text-cream/80 font-body text-sm px-2 py-1 rounded-lg hover:bg-cream/5 transition-colors cursor-default"
                  >
                    <span>{h.day}</span>
                    <span className="text-saffron font-medium">{h.time}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="bg-warm-brown rounded-2xl p-8 text-center shadow-warm relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-20 h-20 bg-saffron/5 rounded-br-full" />
            <div className="absolute bottom-0 right-0 w-14 h-14 bg-saffron/5 rounded-tl-full" />
            <div className="relative z-10">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-saffron/10 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-saffron" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-cream mb-6">Get In Touch</h3>
              <div className="w-12 h-0.5 bg-saffron mx-auto mb-6" />
              <div className="space-y-5">
                {contactInfo.map((c, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ x: 4 }}
                    className="flex items-start gap-3 text-cream/80 font-body text-sm px-2 py-1 rounded-lg hover:bg-cream/5 transition-colors cursor-default"
                  >
                    <c.icon className="w-4 h-4 text-saffron mt-0.5 flex-shrink-0" />
                    <span className="text-left">{c.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
