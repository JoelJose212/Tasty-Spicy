import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import specialImage from "@/assets/todays-special.jpg";
import { Flame } from "lucide-react";

const TodaysSpecial = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="todays-special" ref={ref} className="py-24 px-4 bg-secondary">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-saffron font-body tracking-[0.2em] uppercase text-sm mb-4">Don't Miss</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Today's <span className="text-gradient-gold italic">Special</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-lg shadow-warm">
              <img
                src={specialImage}
                alt="Today's special - Butter Chicken with Naan"
                className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute -top-4 -right-4 bg-spice-red text-spice-red-foreground px-4 py-2 rounded-sm font-display font-semibold flex items-center gap-2 shadow-lg">
              <Flame className="w-4 h-4" />
              Chef's Pick
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Royal Butter Chicken
            </h3>
            <div className="w-16 h-0.5 bg-saffron mb-6" />
            <p className="text-muted-foreground font-body text-lg leading-relaxed mb-6">
              Tender pieces of tandoori chicken simmered in a rich, creamy tomato-based sauce,
              infused with aromatic spices, butter, and a touch of honey. Served with freshly
              baked garlic naan from our clay oven.
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              {["Creamy", "Mild Spice", "Gluten-Free Option", "Signature Dish"].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-1.5 bg-saffron/10 text-saffron font-body text-sm rounded-full border border-saffron/20"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-6">
              <span className="font-display text-4xl font-bold text-saffron">₹549</span>
              <span className="text-muted-foreground font-body text-sm line-through">₹699</span>
              <span className="bg-spice-red text-spice-red-foreground text-xs font-semibold px-3 py-1 rounded-sm">
                22% OFF
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TodaysSpecial;
