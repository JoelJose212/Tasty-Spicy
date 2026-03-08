import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Clock, Utensils, Star } from "lucide-react";

const hours = [
  { day: "Monday – Friday", time: "11:00 AM – 10:30 PM" },
  { day: "Saturday", time: "10:00 AM – 11:00 PM" },
  { day: "Sunday", time: "10:00 AM – 9:00 PM" },
];

const highlights = [
  { icon: Utensils, label: "50+ Authentic Dishes", desc: "From classic curries to royal biryanis" },
  { icon: Star, label: "Award Winning", desc: "Best Indian Restaurant 2025" },
  { icon: Clock, label: "25 Years of Legacy", desc: "Serving love since 1999" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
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

        {/* Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {highlights.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
              className="text-center p-8 bg-card rounded-lg shadow-warm border border-border/50"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-saffron/10 flex items-center justify-center">
                <item.icon className="w-6 h-6 text-saffron" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">{item.label}</h3>
              <p className="text-muted-foreground font-body text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Opening Hours */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-md mx-auto bg-warm-brown rounded-lg p-10 text-center shadow-warm"
        >
          <h3 className="font-display text-2xl font-semibold text-cream mb-6">Opening Hours</h3>
          <div className="w-12 h-0.5 bg-saffron mx-auto mb-6" />
          <div className="space-y-4">
            {hours.map((h) => (
              <div key={h.day} className="flex justify-between items-center text-cream/80 font-body text-sm">
                <span>{h.day}</span>
                <span className="text-saffron font-medium">{h.time}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
