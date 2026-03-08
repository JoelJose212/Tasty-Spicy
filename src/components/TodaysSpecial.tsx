import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import specialImage from "@/assets/todays-special.jpg";
import { Flame, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { Link } from "react-router-dom";
import { useCustomToast } from "@/components/CustomToaster";

const TodaysSpecial = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { addItem } = useCart();
  const customToast = useCustomToast();

  const handleAddToCart = () => {
    addItem({
      name: "Royal Butter Chicken",
      price: 549,
      image: specialImage,
      isVeg: false,
    });
    customToast.show({
      title: "Added to Cart! 🛒",
      message: "Royal Butter Chicken has been added to your cart.",
      variant: "success",
      actions: { label: "View Cart", onClick: () => {} },
    });
  };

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
            className="relative group"
          >
            <div className="overflow-hidden rounded-lg shadow-warm">
              <img
                src={specialImage}
                alt="Today's special - Royal Butter Chicken"
                className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              {/* Hover overlay with quick add */}
              <div className="absolute inset-0 bg-warm-brown/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center rounded-lg">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleAddToCart}
                  className="flex items-center gap-2 px-6 py-3 bg-saffron text-warm-brown font-display font-semibold rounded-full shadow-gold"
                >
                  <ShoppingBag className="w-5 h-5" />
                  Quick Add to Cart
                </motion.button>
              </div>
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
                <motion.span
                  key={tag}
                  whileHover={{ scale: 1.08, y: -2 }}
                  className="px-4 py-1.5 bg-saffron/10 text-saffron font-body text-sm rounded-full border border-saffron/20 cursor-default"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
            <div className="flex items-center gap-6 mb-8">
              <span className="font-display text-4xl font-bold text-saffron">₹549</span>
              <span className="text-muted-foreground font-body text-sm line-through">₹699</span>
              <motion.span
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="bg-spice-red text-spice-red-foreground text-xs font-semibold px-3 py-1 rounded-sm"
              >
                22% OFF
              </motion.span>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleAddToCart}
                className="flex items-center gap-2 px-6 py-3 bg-saffron text-warm-brown font-display font-semibold rounded-full shadow-gold hover:bg-gold transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Cart
              </motion.button>
              <Link to="/menu">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-6 py-3 border-2 border-primary/30 text-foreground font-display font-semibold rounded-full hover:bg-primary/5 transition-colors"
                >
                  View Full Menu
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TodaysSpecial;
