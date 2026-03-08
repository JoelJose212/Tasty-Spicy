import { motion, AnimatePresence, useInView } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import { ArrowLeft, ArrowRight, Star, Quote } from "lucide-react";

import butterChicken from "@/assets/food/butter-chicken.jpg";
import lambRoganJosh from "@/assets/food/lamb-rogan-josh.jpg";
import chickenBiryani from "@/assets/food/chicken-biryani.jpg";
import paneerTikka from "@/assets/food/paneer-tikka.jpg";
import gulabJamun from "@/assets/food/gulab-jamun.jpg";
import muttonSeekhKebab from "@/assets/food/mutton-seekh-kebab.jpg";

import customer1 from "@/assets/customers/customer-1.jpg";
import customer2 from "@/assets/customers/customer-2.jpg";
import customer3 from "@/assets/customers/customer-3.jpg";
import customer4 from "@/assets/customers/customer-4.jpg";
import customer5 from "@/assets/customers/customer-5.jpg";
import customer6 from "@/assets/customers/customer-6.jpg";

const testimonials = [
  {
    name: "Ananya Mehta",
    designation: "Food Critic, Mumbai",
    rating: 5,
    date: "2 weeks ago",
    dishOrdered: "Butter Chicken",
    quote:
      "The butter chicken here is absolutely divine — rich, creamy, and bursting with flavour. It's become our family's go-to weekend dinner spot. The ambiance is warm and the staff treats you like family.",
    foodSrc: butterChicken,
    avatar: customer1,
  },
  {
    name: "Rajesh Iyer",
    designation: "Regular Guest, Bangalore",
    rating: 5,
    date: "1 month ago",
    dishOrdered: "Lamb Rogan Josh",
    quote:
      "I've eaten at Indian restaurants across the world, and Spice Garden stands among the very best. The lamb rogan josh had depth of flavour I haven't tasted anywhere else. Truly a gem.",
    foodSrc: lambRoganJosh,
    avatar: customer2,
  },
  {
    name: "Sonia Kapoor",
    designation: "Travel Blogger, Delhi",
    rating: 5,
    date: "3 weeks ago",
    dishOrdered: "Chicken Biryani",
    quote:
      "From the moment you walk in, you know this place is special. The aroma, the décor, the music — everything transports you. And the biryani? Layers of perfection in every spoonful.",
    foodSrc: chickenBiryani,
    avatar: customer3,
  },
  {
    name: "David Thompson",
    designation: "Business Traveler, London",
    rating: 5,
    date: "1 week ago",
    dishOrdered: "Paneer Tikka",
    quote:
      "Visited Mumbai for business and a colleague brought me here. The paneer tikka was smoky and perfectly charred, and the dal makhani was comfort food at its finest. Can't wait to return!",
    foodSrc: paneerTikka,
    avatar: customer4,
  },
  {
    name: "Meera Joshi",
    designation: "Dessert Enthusiast, Pune",
    rating: 5,
    date: "2 months ago",
    dishOrdered: "Gulab Jamun",
    quote:
      "The desserts alone are worth the trip. The gulab jamun melts in your mouth and the kulfi falooda is refreshingly authentic. Chef Rohan is a genius with sweets!",
    foodSrc: gulabJamun,
    avatar: customer5,
  },
  {
    name: "Arif Khan",
    designation: "Food Connoisseur, Hyderabad",
    rating: 4,
    date: "3 months ago",
    dishOrdered: "Mutton Seekh Kebab",
    quote:
      "As someone from a city known for its food, I had high expectations — and Spice Garden exceeded them. The mutton seekh kebab was juicy and perfectly spiced. Highly recommended.",
    foodSrc: muttonSeekhKebab,
    avatar: customer6,
  },
];

const TestimonialCard = ({
  testimonial,
  isActive,
}: {
  testimonial: (typeof testimonials)[0];
  isActive: boolean;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -30 }}
    transition={{ duration: 0.4, ease: "easeInOut" }}
    className="w-full"
  >
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
      {/* Food Image with overlay */}
      <div className="relative group">
        <div className="relative overflow-hidden rounded-2xl aspect-[4/3]">
          <img
            src={testimonial.foodSrc}
            alt={testimonial.dishOrdered}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-warm-brown/80 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <span className="inline-block bg-saffron/90 text-warm-brown px-3 py-1 rounded-full text-xs font-bold font-body uppercase tracking-wider">
              {testimonial.dishOrdered}
            </span>
          </div>
        </div>
      </div>

      {/* Review content */}
      <div className="flex flex-col gap-5">
        {/* Quote icon */}
        <Quote className="w-10 h-10 text-saffron/40 -mb-2" />

        {/* Quote text with word animation */}
        <motion.p className="text-cream/85 font-body text-base md:text-lg leading-relaxed italic">
          "{testimonial.quote.split(" ").map((word, i) => (
            <motion.span
              key={i}
              initial={{ filter: "blur(8px)", opacity: 0, y: 5 }}
              animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
              transition={{
                duration: 0.25,
                ease: "easeInOut",
                delay: 0.015 * i,
              }}
              className="inline-block mr-1"
            >
              {word}
            </motion.span>
          ))}"
        </motion.p>

        {/* Stars */}
        <div className="flex items-center gap-1">
          {Array.from({ length: testimonial.rating }).map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-saffron text-saffron" />
          ))}
          {Array.from({ length: 5 - testimonial.rating }).map((_, i) => (
            <Star key={`e-${i}`} className="w-4 h-4 text-saffron/30" />
          ))}
          <span className="text-cream/40 text-xs font-body ml-2">
            {testimonial.date}
          </span>
        </div>

        {/* Reviewer info */}
        <div className="flex items-center gap-4 mt-2">
          <div className="relative">
            <img
              src={testimonial.avatar}
              alt={testimonial.name}
              className="w-14 h-14 rounded-full object-cover border-2 border-saffron/40 shadow-lg"
            />
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-warm-brown flex items-center justify-center">
              <svg
                className="w-3 h-3 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          </div>
          <div>
            <h4 className="font-display text-lg font-bold text-cream">
              {testimonial.name}
            </h4>
            <p className="text-saffron/80 font-body text-sm">
              {testimonial.designation}
            </p>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);

const AvatarStrip = ({
  active,
  onSelect,
}: {
  active: number;
  onSelect: (i: number) => void;
}) => (
  <div className="flex items-center justify-center gap-3 mt-10">
    {testimonials.map((t, i) => (
      <motion.button
        key={i}
        onClick={() => onSelect(i)}
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.95 }}
        className="relative"
      >
        <img
          src={t.avatar}
          alt={t.name}
          className={`w-10 h-10 md:w-12 md:h-12 rounded-full object-cover transition-all duration-300 ${
            i === active
              ? "ring-2 ring-saffron ring-offset-2 ring-offset-warm-brown scale-110 opacity-100"
              : "opacity-40 hover:opacity-70 grayscale hover:grayscale-0"
          }`}
        />
        {i === active && (
          <motion.div
            layoutId="activeIndicator"
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-saffron"
          />
        )}
      </motion.button>
    ))}
  </div>
);

const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [active, setActive] = useState(0);

  const handleNext = useCallback(() => {
    setActive((prev) => (prev + 1) % testimonials.length);
  }, []);

  const handlePrev = () => {
    setActive(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  useEffect(() => {
    const interval = setInterval(handleNext, 6000);
    return () => clearInterval(interval);
  }, [handleNext]);

  return (
    <section
      ref={ref}
      className="py-24 px-4 bg-warm-brown relative overflow-hidden"
    >
      {/* Subtle pattern background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, hsl(var(--cream)) 1px, transparent 0)",
            backgroundSize: "2rem 2rem",
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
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
            Guest{" "}
            <span className="text-gradient-gold italic">Reviews</span>
          </h2>
          <p className="text-cream/70 font-body max-w-xl mx-auto text-lg">
            Don't just take our word for it — hear from those who've
            experienced the magic of Spice Garden.
          </p>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative"
        >
          {/* Navigation arrows */}
          <div className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 z-20">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handlePrev}
              className="w-12 h-12 rounded-full bg-cream/10 border border-cream/20 flex items-center justify-center text-cream hover:bg-saffron/20 hover:border-saffron/40 transition-colors backdrop-blur-sm"
            >
              <ArrowLeft className="w-5 h-5" />
            </motion.button>
          </div>
          <div className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-20">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleNext}
              className="w-12 h-12 rounded-full bg-cream/10 border border-cream/20 flex items-center justify-center text-cream hover:bg-saffron/20 hover:border-saffron/40 transition-colors backdrop-blur-sm"
            >
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Card */}
          <div className="px-0 md:px-12">
            <AnimatePresence mode="wait">
              <TestimonialCard
                key={active}
                testimonial={testimonials[active]}
                isActive={true}
              />
            </AnimatePresence>
          </div>

          {/* Mobile arrows */}
          <div className="flex md:hidden items-center justify-center gap-4 mt-6">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handlePrev}
              className="w-10 h-10 rounded-full bg-cream/10 border border-cream/20 flex items-center justify-center text-cream"
            >
              <ArrowLeft className="w-4 h-4" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleNext}
              className="w-10 h-10 rounded-full bg-cream/10 border border-cream/20 flex items-center justify-center text-cream"
            >
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>

          {/* Avatar strip navigation */}
          <AvatarStrip active={active} onSelect={setActive} />
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
