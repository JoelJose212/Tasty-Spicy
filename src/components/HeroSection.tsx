import { motion } from "framer-motion";
import heroImage from "@/assets/hero-restaurant.jpg";
import { Clock, MapPin, Phone } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-hero" />
      
      {/* Decorative pattern overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `radial-gradient(circle at 25% 25%, hsl(38 90% 55%) 1px, transparent 1px)`,
        backgroundSize: '40px 40px',
      }} />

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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 text-cream/70 text-sm font-body"
        >
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-saffron" />
            <span>Open Today: 11:00 AM – 10:30 PM</span>
          </div>
          <div className="hidden sm:block w-1 h-1 rounded-full bg-saffron" />
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-saffron" />
            <span>123 Curry Lane, Mumbai</span>
          </div>
          <div className="hidden sm:block w-1 h-1 rounded-full bg-saffron" />
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-saffron" />
            <span>+91 98765 43210</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="mt-12"
        >
          <a
            href="#todays-special"
            className="inline-block px-10 py-4 bg-saffron text-warm-brown font-display font-semibold text-lg rounded-sm tracking-wide hover:bg-gold transition-colors duration-300 shadow-gold"
          >
            View Today's Special
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-6 h-10 border-2 border-cream/30 rounded-full flex justify-center pt-2"
        >
          <div className="w-1.5 h-1.5 bg-saffron rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
