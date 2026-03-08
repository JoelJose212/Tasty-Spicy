import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, SkipForward, CheckCircle2, ShoppingBag, Flame, Star, Plus, Minus } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useCustomToast } from "@/components/CustomToaster";
import { getFoodImage } from "@/lib/foodImages";
import FoodItemModal from "@/components/FoodItemModal";

type MenuItem = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  is_veg: boolean;
  is_spicy: boolean;
  is_bestseller: boolean;
  is_available: boolean;
  category_id: string;
};

type MenuCategory = {
  id: string;
  name: string;
  subtitle: string | null;
  items: MenuItem[];
};

interface GuidedOrderingModeProps {
  categories: MenuCategory[];
  allMenuItems: MenuItem[];
  onExitGuided: () => void;
}

const courseEmojis: Record<string, string> = {
  starters: "🥗",
  appetizers: "🥗",
  kebabs: "🍢",
  mains: "🍛",
  "main course": "🍛",
  curries: "🍛",
  breads: "🫓",
  rice: "🍚",
  biryani: "🍚",
  desserts: "🍮",
  dessert: "🍮",
  sweets: "🍮",
  drinks: "🥤",
  beverages: "🥤",
};

const getEmoji = (name: string) => {
  const lower = name.toLowerCase();
  for (const [key, emoji] of Object.entries(courseEmojis)) {
    if (lower.includes(key)) return emoji;
  }
  return "🍽️";
};

const GuidedOrderingMode = ({ categories, allMenuItems, onExitGuided }: GuidedOrderingModeProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const { items: cartItems, addItem, updateQuantity, totalItems, setIsCartOpen } = useCart();
  const customToast = useCustomToast();
  const [selectedItem, setSelectedItem] = useState<{ item: MenuItem; imgSrc: string } | null>(null);

  const totalSteps = categories.length;
  const category = categories[currentStep];
  const isLastStep = currentStep === totalSteps - 1;

  const getItemQuantity = (name: string) => cartItems.find((i) => i.name === name)?.quantity || 0;

  const handleAdd = (item: MenuItem, imgSrc: string) => {
    addItem({ name: item.name, price: item.price, image: imgSrc, isVeg: item.is_veg });
    customToast.show({ title: "Added! 🛒", message: `${item.name} — ₹${item.price}`, variant: "success" });
  };

  const goNext = () => {
    if (isLastStep) {
      setIsCartOpen(true);
      return;
    }
    setDirection(1);
    setCurrentStep((p) => p + 1);
  };

  const goPrev = () => {
    if (currentStep === 0) return;
    setDirection(-1);
    setCurrentStep((p) => p - 1);
  };

  const itemsInCourse = cartItems.filter((ci) =>
    category.items.some((mi) => mi.name === ci.name)
  ).reduce((sum, ci) => sum + ci.quantity, 0);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-saffron font-body text-xs tracking-widest uppercase">Guided Ordering</p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mt-1">
            Step {currentStep + 1} of {totalSteps}
          </h2>
        </div>
        <button
          onClick={onExitGuided}
          className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-saffron/40 font-body text-sm transition-all"
        >
          <SkipForward className="w-3.5 h-3.5" /> Browse All
        </button>
      </div>

      {/* Progress bar */}
      <div className="flex gap-2 mb-8">
        {categories.map((cat, i) => (
          <button
            key={cat.id}
            onClick={() => { setDirection(i > currentStep ? 1 : -1); setCurrentStep(i); }}
            className="flex-1 group"
          >
            <div className={`h-1.5 rounded-full transition-all duration-500 ${i <= currentStep ? "bg-saffron" : "bg-border"}`} />
            <p className={`font-body text-[10px] md:text-xs mt-1.5 truncate transition-colors ${i === currentStep ? "text-saffron font-semibold" : "text-muted-foreground"}`}>
              {getEmoji(cat.name)} {cat.name}
            </p>
          </button>
        ))}
      </div>

      {/* Course content */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={category.id}
          custom={direction}
          initial={{ opacity: 0, x: direction * 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -direction * 60 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
        >
          {/* Course header */}
          <div className="text-center mb-8">
            <span className="text-5xl mb-3 block">{getEmoji(category.name)}</span>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground">{category.name}</h3>
            {category.subtitle && (
              <p className="text-muted-foreground font-body text-sm mt-1">{category.subtitle}</p>
            )}
            {itemsInCourse > 0 && (
              <p className="text-saffron font-body text-sm mt-2 font-medium">
                ✓ {itemsInCourse} item{itemsInCourse > 1 ? "s" : ""} selected
              </p>
            )}
          </div>

          {/* Items grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {category.items.map((item) => {
              const qty = getItemQuantity(item.name);
              const imgSrc = item.image_url || getFoodImage(item.name) || "";
              return (
                <motion.div
                  key={item.id}
                  whileHover={{ y: -3 }}
                  onClick={() => item.is_available && setSelectedItem({ item, imgSrc })}
                  className={`group flex gap-4 p-4 rounded-xl bg-card hover:shadow-warm transition-all duration-300 border cursor-pointer ${
                    qty > 0 ? "border-saffron/50 bg-saffron/5" : "border-border/30"
                  } ${!item.is_available ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  {imgSrc && (
                    <div className="w-24 h-24 md:w-28 md:h-28 flex-shrink-0 rounded-xl overflow-hidden relative">
                      <img src={imgSrc} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                      {item.is_bestseller && (
                        <div className="absolute top-1.5 left-1.5 bg-saffron/90 backdrop-blur-sm text-warm-brown text-[10px] font-display font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                          <Star className="w-2.5 h-2.5 fill-warm-brown" /> Best
                        </div>
                      )}
                      {qty > 0 && (
                        <div className="absolute top-1.5 right-1.5 bg-saffron text-warm-brown text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                          {qty}
                        </div>
                      )}
                    </div>
                  )}
                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <h4 className="font-display text-sm md:text-base font-semibold text-foreground">{item.name}</h4>
                        <span className={`w-3.5 h-3.5 rounded-sm border-2 flex items-center justify-center flex-shrink-0 ${item.is_veg ? "border-green-600" : "border-spice-red"}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${item.is_veg ? "bg-green-600" : "bg-spice-red"}`} />
                        </span>
                        {item.is_spicy && <Flame className="w-3 h-3 text-spice-red" />}
                      </div>
                      <p className="text-muted-foreground font-body text-xs leading-relaxed line-clamp-2">{item.description}</p>
                    </div>
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-border/30">
                      <span className="font-display text-base font-bold text-saffron">₹{item.price}</span>
                      {!item.is_available ? (
                        <span className="text-muted-foreground font-body text-xs">Sold Out</span>
                      ) : qty === 0 ? (
                        <button
                          onClick={(e) => { e.stopPropagation(); handleAdd(item, imgSrc); }}
                          className="flex items-center gap-1 bg-saffron/10 text-saffron hover:bg-saffron hover:text-warm-brown px-3 py-1.5 rounded-full font-display text-xs font-semibold transition-all"
                        >
                          <Plus className="w-3 h-3" /> ADD
                        </button>
                      ) : (
                        <div className="flex items-center gap-1 bg-saffron rounded-full" onClick={(e) => e.stopPropagation()}>
                          <button onClick={() => updateQuantity(item.name, qty - 1)} className="w-7 h-7 flex items-center justify-center rounded-full text-warm-brown hover:bg-gold/50">
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-display text-xs font-bold text-warm-brown w-4 text-center">{qty}</span>
                          <button onClick={() => updateQuantity(item.name, qty + 1)} className="w-7 h-7 flex items-center justify-center rounded-full text-warm-brown hover:bg-gold/50">
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-10 pt-6 border-t border-border/50">
        <button
          onClick={goPrev}
          disabled={currentStep === 0}
          className={`flex items-center gap-2 px-5 py-3 rounded-xl font-display text-sm font-semibold transition-all ${
            currentStep === 0 ? "opacity-30 cursor-not-allowed text-muted-foreground" : "text-foreground hover:bg-muted"
          }`}
        >
          <ArrowLeft className="w-4 h-4" /> Previous
        </button>

        {totalItems > 0 && (
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-saffron/10 text-saffron font-body text-sm font-medium hover:bg-saffron/20 transition-all"
          >
            <ShoppingBag className="w-4 h-4" />
            {totalItems} item{totalItems > 1 ? "s" : ""} in cart
          </button>
        )}

        <button
          onClick={goNext}
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-saffron text-warm-brown hover:bg-gold font-display text-sm font-semibold shadow-gold transition-all"
        >
          {isLastStep ? (
            <>
              <CheckCircle2 className="w-4 h-4" /> Review Cart
            </>
          ) : (
            <>
              Next Course <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>

      {/* Skip hint */}
      <p className="text-center text-muted-foreground font-body text-xs mt-4">
        You can skip any course — add only what you'd like!
      </p>

      <FoodItemModal
        item={selectedItem?.item || null}
        imgSrc={selectedItem?.imgSrc || ""}
        open={!!selectedItem}
        onOpenChange={(open) => !open && setSelectedItem(null)}
        allItems={allMenuItems}
      />
    </div>
  );
};

export default GuidedOrderingMode;
