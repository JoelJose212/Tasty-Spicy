import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ananya Mehta",
    location: "Mumbai",
    rating: 5,
    text: "The butter chicken here is absolutely divine — rich, creamy, and bursting with flavour. It's become our family's go-to weekend dinner spot. The ambiance is warm and the staff treats you like family.",
    dish: "Butter Chicken",
  },
  {
    name: "Rajesh Iyer",
    location: "Bangalore",
    rating: 5,
    text: "I've eaten at Indian restaurants across the world, and Spice Garden stands among the very best. The lamb rogan josh had depth of flavour I haven't tasted anywhere else. Truly a gem.",
    dish: "Lamb Rogan Josh",
  },
  {
    name: "Sonia Kapoor",
    location: "Delhi",
    rating: 5,
    text: "From the moment you walk in, you know this place is special. The aroma, the décor, the music — everything transports you. And the biryani? Layers of perfection in every spoonful.",
    dish: "Chicken Biryani",
  },
  {
    name: "David Thompson",
    location: "London",
    rating: 5,
    text: "Visited Mumbai for business and a colleague brought me here. The paneer tikka was smoky and perfectly charred, and the dal makhani was comfort food at its finest. Can't wait to return!",
    dish: "Paneer Tikka",
  },
  {
    name: "Meera Joshi",
    location: "Pune",
    rating: 5,
    text: "The desserts alone are worth the trip. The gulab jamun melts in your mouth and the kulfi falooda is refreshingly authentic. Chef Rohan is a genius with sweets!",
    dish: "Gulab Jamun",
  },
  {
    name: "Arif Khan",
    location: "Hyderabad",
    rating: 4,
    text: "As someone from a city known for its food, I had high expectations — and Spice Garden exceeded them. The mutton seekh kebab was juicy and perfectly spiced. Highly recommended.",
    dish: "Mutton Seekh Kebab",
  },
];

const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section ref={ref} className="py-24 px-4 bg-warm-brown">
      <div className="max-w-6xl mx-auto">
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

        {/* Featured review */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="max-w-3xl mx-auto mb-16"
        >
          <div className="relative bg-card/10 backdrop-blur-sm border border-saffron/20 rounded-lg p-10 text-center">
            <Quote className="w-10 h-10 text-saffron/30 mx-auto mb-6" />
            <motion.p
              key={activeIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-cream/90 font-body text-lg md:text-xl leading-relaxed italic mb-8"
            >
              "{testimonials[activeIndex].text}"
            </motion.p>
            <div className="flex items-center justify-center gap-1 mb-4">
              {Array.from({ length: testimonials[activeIndex].rating }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-saffron text-saffron" />
              ))}
              {Array.from({ length: 5 - testimonials[activeIndex].rating }).map((_, i) => (
                <Star key={i} className="w-4 h-4 text-saffron/30" />
              ))}
            </div>
            <motion.div
              key={`name-${activeIndex}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <p className="font-display text-lg font-semibold text-cream">
                {testimonials[activeIndex].name}
              </p>
              <p className="text-saffron font-body text-sm">
                {testimonials[activeIndex].location} · Loved the {testimonials[activeIndex].dish}
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Dots */}
        <div className="flex items-center justify-center gap-3">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                i === activeIndex ? "bg-saffron scale-125" : "bg-cream/30 hover:bg-cream/50"
              }`}
              aria-label={`View review ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
