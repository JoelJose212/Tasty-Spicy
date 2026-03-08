import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-restaurant.jpg";
import { Clock, MapPin, Phone, UtensilsCrossed, CalendarDays, ChevronDown } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax background */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center scale-110"
        style={{ backgroundImage: `url(${heroImage})` }}
        initial={{ scale: 1.2 }}
        animate={{ scale: 1.05 }}
        transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
      />
      <div className="absolute inset-0 bg-gradient-hero" />
      
      {/* Animated spice particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-saffron/40"
            style={{ left: `${15 + i * 15}%`, top: `${20 + (i % 3) * 25}%` }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.8, ease: "easeInOut" }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-saffron font-body tracking-[0.3em] uppercase text-sm mb-6"
        >
          Authentic Indian Cuisine
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display text-6xl md:text-8xl font-bold text-cream mb-6 leading-tight"
        >
          Spice <span className="text-gradient-gold italic">Garden</span>
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="w-24 h-0.5 bg-saffron mx-auto mb-8"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-cream/80 font-body text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Where every dish tells a story of tradition, passion, and the finest spices
          from across the Indian subcontinent.
        </motion.p>

        {/* Dual CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
        >
          <Link to="/menu">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 8px 30px -8px hsl(160 55% 38% / 0.5)" }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2.5 px-8 py-4 bg-saffron text-warm-brown font-display font-semibold text-lg rounded-full shadow-gold transition-colors duration-300 hover:bg-gold"
            >
              <UtensilsCrossed className="w-5 h-5" />
              Order Online
            </motion.button>
          </Link>
          <Link to="/reservations">
            <motion.button
              whileHover={{ scale: 1.05, borderColor: "hsl(160 55% 38%)" }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2.5 px-8 py-4 border-2 border-cream/30 text-cream font-display font-semibold text-lg rounded-full backdrop-blur-sm hover:bg-cream/10 transition-all duration-300"
            >
              <CalendarDays className="w-5 h-5" />
              Book a Table
            </motion.button>
          </Link>
        </motion.div>

        {/* Info badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 text-cream/70 text-sm font-body"
        >
          {[
            { icon: Clock, text: "Open Today: 11 AM – 10:30 PM" },
            { icon: MapPin, text: "123 Curry Lane, Mumbai" },
            { icon: Phone, text: "+91 98765 43210" },
          ].map((item, i) => (
            <motion.div
              key={item.text}
              whileHover={{ scale: 1.05, color: "hsl(38 90% 55%)" }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-cream/5 backdrop-blur-sm border border-cream/10 cursor-default transition-colors"
            >
              <item.icon className="w-3.5 h-3.5 text-saffron" />
              <span>{item.text}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer group"
      >
        <span className="text-cream/40 font-body text-xs tracking-widest uppercase group-hover:text-saffron transition-colors">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown className="w-5 h-5 text-cream/40 group-hover:text-saffron transition-colors" />
        </motion.div>
      </motion.a>
    </section>
  );
};

export default HeroSection;
