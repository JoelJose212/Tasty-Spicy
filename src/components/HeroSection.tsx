import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-restaurant.jpg";
import { Clock, MapPin, Phone, UtensilsCrossed, CalendarDays, ChevronDown } from "lucide-react";
import { MovingBorderButton } from "@/components/ui/moving-border";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Rich layered background */}
      <div className="absolute inset-0 bg-gradient-to-br from-warm-brown/80 via-[hsl(165_30%_8%/0.6)] to-[hsl(160_40%_6%/0.7)]" />
      {/* Restaurant image layer on top of gradient */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-80"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-warm-brown/40" />
      
      {/* Radial glow accents */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-saffron/8 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-gold/6 blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-saffron/4 blur-[150px]" />
      </div>

      {/* Decorative ornamental rings */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] md:w-[700px] md:h-[700px] rounded-full border border-saffron/10"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] md:w-[550px] md:h-[550px] rounded-full border border-cream/5"
        animate={{ rotate: -360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
      />

      {/* Subtle grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(hsl(150 25% 96% / 0.3) 1px, transparent 1px), linear-gradient(90deg, hsl(150 25% 96% / 0.3) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full ${i % 3 === 0 ? 'bg-saffron/30 w-1.5 h-1.5' : i % 3 === 1 ? 'bg-gold/20 w-1 h-1' : 'bg-cream/15 w-2 h-2'}`}
            style={{ left: `${8 + i * 7.5}%`, top: `${15 + (i % 4) * 20}%` }}
            animate={{
              y: [0, -40, 0],
              x: [0, i % 2 === 0 ? 15 : -15, 0],
              opacity: [0.2, 0.7, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{ duration: 4 + i * 0.4, repeat: Infinity, delay: i * 0.6, ease: "easeInOut" }}
          />
        ))}
      </div>

      {/* Corner ornaments */}
      <div className="absolute top-8 left-8 w-20 h-20 border-t-2 border-l-2 border-saffron/15 rounded-tl-xl" />
      <div className="absolute top-8 right-8 w-20 h-20 border-t-2 border-r-2 border-saffron/15 rounded-tr-xl" />
      <div className="absolute bottom-8 left-8 w-20 h-20 border-b-2 border-l-2 border-saffron/15 rounded-bl-xl" />
      <div className="absolute bottom-8 right-8 w-20 h-20 border-b-2 border-r-2 border-saffron/15 rounded-br-xl" />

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
            <MovingBorderButton
              borderRadius="2rem"
              duration={3000}
              containerClassName="h-14"
              borderClassName="bg-[radial-gradient(hsl(var(--saffron))_40%,transparent_60%)]"
              className="px-8 py-4 bg-saffron/90 text-warm-brown font-display font-semibold text-lg gap-2.5 backdrop-blur-none border-saffron/30"
            >
              <UtensilsCrossed className="w-5 h-5" />
              Order Online
            </MovingBorderButton>
          </Link>
          <Link to="/reservations">
            <MovingBorderButton
              borderRadius="2rem"
              duration={4000}
              containerClassName="h-14"
              borderClassName="bg-[radial-gradient(hsl(var(--cream)/0.6)_40%,transparent_60%)]"
              className="px-8 py-4 bg-warm-brown/60 text-cream font-display font-semibold text-lg gap-2.5 border-cream/20"
            >
              <CalendarDays className="w-5 h-5" />
              Book a Table
            </MovingBorderButton>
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
          ].map((item) => (
            <motion.div
              key={item.text}
              whileHover={{ scale: 1.05 }}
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
