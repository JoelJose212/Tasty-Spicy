import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { UtensilsCrossed, CalendarDays, Phone } from "lucide-react";

const CTABanner = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-20 px-4 bg-secondary relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute -top-20 -left-20 w-60 h-60 rounded-full bg-saffron/5" />
      <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-primary/5" />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="text-saffron font-body tracking-[0.2em] uppercase text-sm mb-4">Ready to Dine?</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            How Would You Like to <span className="text-gradient-gold italic">Experience</span> Us?
          </h2>
          <p className="text-muted-foreground font-body max-w-lg mx-auto">
            Order your favourite dishes online, reserve a table for a special evening, or simply call us.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: UtensilsCrossed,
              title: "Order Online",
              desc: "Browse our full menu and get food delivered or pick it up.",
              link: "/menu",
              accent: true,
            },
            {
              icon: CalendarDays,
              title: "Book a Table",
              desc: "Reserve your spot for a memorable dining experience.",
              link: "/reservations",
              accent: false,
            },
            {
              icon: Phone,
              title: "Call Us",
              desc: "Speak to us directly for large parties or special events.",
              link: "tel:+919876543210",
              accent: false,
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
            >
              {item.link.startsWith("tel") ? (
                <a href={item.link} className="block">
                  <CTACard {...item} />
                </a>
              ) : (
                <Link to={item.link}>
                  <CTACard {...item} />
                </Link>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTACard = ({ icon: Icon, title, desc, accent }: { icon: any; title: string; desc: string; accent: boolean }) => (
  <motion.div
    whileHover={{ y: -6, boxShadow: "0 12px 40px -12px hsl(160 50% 22% / 0.25)" }}
    className={`p-8 rounded-xl text-center border transition-all duration-300 cursor-pointer ${
      accent
        ? "bg-primary text-primary-foreground border-primary shadow-warm"
        : "bg-card border-border/50 hover:border-saffron/40"
    }`}
  >
    <div className={`w-14 h-14 mx-auto mb-5 rounded-full flex items-center justify-center ${
      accent ? "bg-primary-foreground/20" : "bg-saffron/10"
    }`}>
      <Icon className={`w-6 h-6 ${accent ? "text-primary-foreground" : "text-saffron"}`} />
    </div>
    <h3 className={`font-display text-xl font-semibold mb-2 ${accent ? "" : "text-foreground"}`}>{title}</h3>
    <p className={`font-body text-sm ${accent ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{desc}</p>
  </motion.div>
);

export default CTABanner;
