import { motion, AnimatePresence, useInView } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

import butterChicken from "@/assets/food/butter-chicken.jpg";
import lambRoganJosh from "@/assets/food/lamb-rogan-josh.jpg";
import chickenBiryani from "@/assets/food/chicken-biryani.jpg";
import paneerTikka from "@/assets/food/paneer-tikka.jpg";
import gulabJamun from "@/assets/food/gulab-jamun.jpg";
import muttonSeekhKebab from "@/assets/food/mutton-seekh-kebab.jpg";

const testimonials = [
  {
    name: "Ananya Mehta",
    designation: "Food Critic, Mumbai",
    rating: 5,
    quote:
      "The butter chicken here is absolutely divine — rich, creamy, and bursting with flavour. It's become our family's go-to weekend dinner spot. The ambiance is warm and the staff treats you like family.",
    src: butterChicken,
  },
  {
    name: "Rajesh Iyer",
    designation: "Regular Guest, Bangalore",
    rating: 5,
    quote:
      "I've eaten at Indian restaurants across the world, and Spice Garden stands among the very best. The lamb rogan josh had depth of flavour I haven't tasted anywhere else. Truly a gem.",
    src: lambRoganJosh,
  },
  {
    name: "Sonia Kapoor",
    designation: "Travel Blogger, Delhi",
    rating: 5,
    quote:
      "From the moment you walk in, you know this place is special. The aroma, the décor, the music — everything transports you. And the biryani? Layers of perfection in every spoonful.",
    src: chickenBiryani,
  },
  {
    name: "David Thompson",
    designation: "Business Traveler, London",
    rating: 5,
    quote:
      "Visited Mumbai for business and a colleague brought me here. The paneer tikka was smoky and perfectly charred, and the dal makhani was comfort food at its finest. Can't wait to return!",
    src: paneerTikka,
  },
  {
    name: "Meera Joshi",
    designation: "Dessert Enthusiast, Pune",
    rating: 5,
    quote:
      "The desserts alone are worth the trip. The gulab jamun melts in your mouth and the kulfi falooda is refreshingly authentic. Chef Rohan is a genius with sweets!",
    src: gulabJamun,
  },
  {
    name: "Arif Khan",
    designation: "Food Connoisseur, Hyderabad",
    rating: 4,
    quote:
      "As someone from a city known for its food, I had high expectations — and Spice Garden exceeded them. The mutton seekh kebab was juicy and perfectly spiced. Highly recommended.",
    src: muttonSeekhKebab,
  },
];

const AnimatedTestimonials = () => {
  const [active, setActive] = useState(0);

  const handleNext = useCallback(() => {
    setActive((prev) => (prev + 1) % testimonials.length);
  }, []);

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(handleNext, 5000);
    return () => clearInterval(interval);
  }, [handleNext]);

  const randomRotate = () => `${Math.floor(Math.random() * 16) - 8}deg`;

  return (
    <div className="max-w-5xl mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Image Stack */}
        <div className="relative h-80 md:h-[420px] w-full">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-full max-w-[320px] md:max-w-[380px] aspect-square">
              <AnimatePresence>
                {testimonials.map((t, index) => (
                  <motion.div
                    key={t.src}
                    initial={{
                      opacity: 0,
                      scale: 0.9,
                      z: -100,
                      rotate: randomRotate(),
                    }}
                    animate={{
                      opacity: index === active ? 1 : 0.7,
                      scale: index === active ? 1 : 0.95,
                      z: index === active ? 0 : -100,
                      rotate: index === active ? "0deg" : randomRotate(),
                      zIndex: index === active ? 40 : testimonials.length - Math.abs(index - active),
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.9,
                      z: 100,
                      rotate: randomRotate(),
                    }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="absolute inset-0 origin-bottom"
                  >
                    <img
                      src={t.src}
                      alt={t.name}
                      className="w-full h-full rounded-2xl object-cover shadow-warm border-2 border-saffron/20"
                      draggable={false}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Text & Controls */}
        <div className="flex flex-col justify-between">
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                <h3 className="font-display text-2xl font-bold text-cream">
                  {testimonials[active].name}
                </h3>
                <p className="text-saffron font-body text-sm mt-1">
                  {testimonials[active].designation}
                </p>

                {/* Stars */}
                <div className="flex items-center gap-1 mt-3 mb-5">
                  {Array.from({ length: testimonials[active].rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-saffron text-saffron" />
                  ))}
                  {Array.from({ length: 5 - testimonials[active].rating }).map((_, i) => (
                    <Star key={`e-${i}`} className="w-4 h-4 text-saffron/30" />
                  ))}
                </div>

                <motion.p className="text-cream/80 font-body text-base md:text-lg leading-relaxed italic">
                  "{testimonials[active].quote.split(" ").map((word, i) => (
                    <motion.span
                      key={i}
                      initial={{ filter: "blur(8px)", opacity: 0, y: 5 }}
                      animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut", delay: 0.015 * i }}
                      className="inline-block mr-1"
                    >
                      {word}
                    </motion.span>
                  ))}"
                </motion.p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-3 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handlePrev}
              className="w-10 h-10 rounded-full bg-cream/10 border border-cream/20 flex items-center justify-center text-cream hover:bg-saffron/20 hover:border-saffron/40 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleNext}
              className="w-10 h-10 rounded-full bg-cream/10 border border-cream/20 flex items-center justify-center text-cream hover:bg-saffron/20 hover:border-saffron/40 transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </motion.button>

            {/* Dots */}
            <div className="flex items-center gap-2 ml-4">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === active ? "bg-saffron w-6" : "bg-cream/30 hover:bg-cream/50"
                  }`}
                  aria-label={`View review ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 px-4 bg-warm-brown relative overflow-hidden">
      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none overflow-hidden">
        <div
          className="w-[200%] h-[200%]"
          style={{
            backgroundImage:
              "linear-gradient(to right, hsl(var(--cream)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--cream)) 1px, transparent 1px)",
            backgroundSize: "3rem 3rem",
            animation: "animate-grid 40s linear infinite alternate",
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-saffron font-body tracking-[0.2em] uppercase text-sm mb-4">
            What People Say
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-cream mb-6">
            Guest <span className="text-gradient-gold italic">Reviews</span>
          </h2>
          <p className="text-cream/70 font-body max-w-xl mx-auto text-lg">
            Don't just take our word for it — hear from those who've experienced the magic of Spice Garden.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <AnimatedTestimonials />
        </motion.div>
      </div>

      <style>{`
        @keyframes animate-grid {
          0% { background-position: 0% 50%; }
          100% { background-position: 100% 50%; }
        }
      `}</style>
    </section>
  );
};

export default TestimonialsSection;
