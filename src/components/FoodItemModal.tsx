import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Flame, Star, Minus, Plus, Users, Weight, UtensilsCrossed, ChefHat, Sparkles } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useCustomToast } from "@/components/CustomToaster";
import { getFoodImage } from "@/lib/foodImages";
import DishCustomization, { type CustomizationState } from "@/components/DishCustomization";
import FoodReviews from "@/components/FoodReviews";
import NutritionAllergenInfo from "@/components/NutritionAllergenInfo";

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

type ServingOption = {
  label: string;
  multiplier: number;
  icon: React.ReactNode;
  subtitle: string;
};

const servingOptions: ServingOption[] = [
  { label: "Half Plate", multiplier: 0.6, icon: <UtensilsCrossed className="w-4 h-4" />, subtitle: "Perfect for 1 person" },
  { label: "Full Plate", multiplier: 1, icon: <UtensilsCrossed className="w-5 h-5" />, subtitle: "Serves 2 people" },
  { label: "Family Pack", multiplier: 2, icon: <Users className="w-5 h-5" />, subtitle: "Serves 4 people" },
];

const portionInfo: Record<string, { weight: string; serves: string; prepTime: string }> = {
  "Half Plate": { weight: "~200g", serves: "1 person", prepTime: "15-20 min" },
  "Full Plate": { weight: "~400g", serves: "2 people", prepTime: "20-25 min" },
  "Family Pack": { weight: "~800g", serves: "4 people", prepTime: "25-35 min" },
};

const defaultCustomization: CustomizationState = {
  spiceLevel: 1,
  extras: [],
  specialRequest: "",
  extrasTotal: 0,
};

interface FoodItemModalProps {
  item: MenuItem | null;
  imgSrc: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  allItems?: MenuItem[];
}

const FoodItemModal = ({ item, imgSrc, open, onOpenChange, allItems = [] }: FoodItemModalProps) => {
  const [selectedServing, setSelectedServing] = useState(1);
  const [quantity, setQuantity] = useState(1);
  const [customization, setCustomization] = useState<CustomizationState>(defaultCustomization);
  const { addItem } = useCart();
  const customToast = useCustomToast();

  if (!item) return null;

  const serving = servingOptions[selectedServing];
  const info = portionInfo[serving.label];
  const unitPrice = Math.round(item.price * serving.multiplier) + customization.extrasTotal;
  const totalPrice = unitPrice * quantity;

  const spiceLabels = ["Mild", "Medium", "Hot", "Extra Hot"];

  const handleAddToCart = () => {
    const extrasLabel = customization.extras.length > 0 ? ` + ${customization.extras.join(", ")}` : "";
    const spiceLabel = spiceLabels[customization.spiceLevel];
    for (let i = 0; i < quantity; i++) {
      addItem({
        name: `${item.name} (${serving.label})${extrasLabel}`,
        price: unitPrice,
        image: imgSrc,
        isVeg: item.is_veg,
      });
    }
    customToast.show({
      title: "Added to Cart! 🛒",
      message: `${quantity}x ${item.name} (${serving.label}, ${spiceLabel})${extrasLabel} — ₹${totalPrice}`,
      variant: "success",
    });
    onOpenChange(false);
    setQuantity(1);
    setSelectedServing(1);
    setCustomization(defaultCustomization);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[520px] p-0 overflow-hidden bg-card border-border/50 rounded-2xl max-h-[90vh] overflow-y-auto">
        {/* Hero image */}
        <div className="relative h-56 sm:h-64 overflow-hidden">
          <img src={imgSrc} alt={item.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />

          {/* Badges */}
          <div className="absolute top-4 left-4 flex gap-2">
            {item.is_veg ? (
              <span className="bg-green-600/90 backdrop-blur-sm text-white text-xs font-display font-semibold px-3 py-1 rounded-full flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-white" /> Veg
              </span>
            ) : (
              <span className="bg-spice-red/90 backdrop-blur-sm text-white text-xs font-display font-semibold px-3 py-1 rounded-full flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-white" /> Non-Veg
              </span>
            )}
            {item.is_spicy && (
              <span className="bg-spice-red/90 backdrop-blur-sm text-white text-xs font-display font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                <Flame className="w-3 h-3" /> Spicy
              </span>
            )}
          </div>
          {item.is_bestseller && (
            <div className="absolute top-4 right-4 bg-saffron/90 backdrop-blur-sm text-warm-brown text-xs font-display font-bold px-3 py-1 rounded-full flex items-center gap-1">
              <Star className="w-3 h-3 fill-warm-brown" /> Bestseller
            </div>
          )}

          {/* Name overlay */}
          <div className="absolute bottom-4 left-4 right-4">
            <DialogHeader>
              <DialogTitle className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                {item.name}
              </DialogTitle>
              {item.description && (
                <DialogDescription className="text-muted-foreground font-body text-sm mt-1 line-clamp-2">
                  {item.description}
                </DialogDescription>
              )}
            </DialogHeader>
          </div>
        </div>

        <div className="p-5 space-y-5">
          {/* Serving size selector */}
          <div>
            <h3 className="font-display text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <ChefHat className="w-4 h-4 text-saffron" /> Choose Serving Size
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {servingOptions.map((opt, idx) => (
                <motion.button
                  key={opt.label}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelectedServing(idx)}
                  className={`relative p-3 rounded-xl border-2 transition-all duration-300 text-center ${
                    selectedServing === idx
                      ? "border-saffron bg-saffron/10 shadow-warm"
                      : "border-border/50 hover:border-saffron/30 bg-muted/30"
                  }`}
                >
                  <div className={`flex justify-center mb-1.5 ${selectedServing === idx ? "text-saffron" : "text-muted-foreground"}`}>
                    {opt.icon}
                  </div>
                  <p className={`font-display text-xs font-semibold ${selectedServing === idx ? "text-saffron" : "text-foreground"}`}>
                    {opt.label}
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-0.5 font-body">{opt.subtitle}</p>
                  {selectedServing === idx && (
                    <motion.div
                      layoutId="serving-indicator"
                      className="absolute -top-1 -right-1 w-4 h-4 bg-saffron rounded-full flex items-center justify-center"
                    >
                      <span className="w-1.5 h-1.5 bg-warm-brown rounded-full" />
                    </motion.div>
                  )}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Portion details */}
          <AnimatePresence mode="wait">
            <motion.div
              key={serving.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-around bg-muted/40 rounded-xl p-3"
            >
              <div className="text-center">
                <Weight className="w-4 h-4 text-saffron mx-auto mb-1" />
                <p className="text-xs font-display font-semibold text-foreground">{info.weight}</p>
                <p className="text-[10px] text-muted-foreground font-body">Weight</p>
              </div>
              <div className="w-px h-8 bg-border/50" />
              <div className="text-center">
                <Users className="w-4 h-4 text-saffron mx-auto mb-1" />
                <p className="text-xs font-display font-semibold text-foreground">{info.serves}</p>
                <p className="text-[10px] text-muted-foreground font-body">Serves</p>
              </div>
              <div className="w-px h-8 bg-border/50" />
              <div className="text-center">
                <ChefHat className="w-4 h-4 text-saffron mx-auto mb-1" />
                <p className="text-xs font-display font-semibold text-foreground">{info.prepTime}</p>
                <p className="text-[10px] text-muted-foreground font-body">Prep Time</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Allergens & Nutrition */}
          <div className="border-t border-border/30 pt-4">
            <NutritionAllergenInfo itemName={item.name} servingMultiplier={serving.multiplier} />
          </div>

          {/* Customize your dish */}
          <div className="border-t border-border/30 pt-4">
            <DishCustomization state={customization} onChange={setCustomization} />
          </div>

          {/* Customer Reviews */}
          <div className="border-t border-border/30 pt-4">
            <FoodReviews itemName={item.name} menuItemId={item.id} />
          </div>

          {/* Recommended Pairings */}
          <RecommendedPairings currentItem={item} allItems={allItems} onSelect={(pairing) => {
            const pairingImg = pairing.image_url || getFoodImage(pairing.name) || "";
            addItem({ name: pairing.name, price: pairing.price, image: pairingImg, isVeg: pairing.is_veg });
            customToast.show({ title: "Pairing Added! 🍽️", message: `${pairing.name} — ₹${pairing.price}`, variant: "success" });
          }} />

          {/* Quantity + Price + Add */}
          <div className="flex items-center justify-between gap-4 pt-2 border-t border-border/30">
            <div className="flex items-center gap-1 bg-muted/50 rounded-full border border-border/50">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-9 h-9 flex items-center justify-center rounded-full text-foreground hover:bg-muted transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-display text-base font-bold text-foreground w-8 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-9 h-9 flex items-center justify-center rounded-full text-foreground hover:bg-muted transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleAddToCart}
              disabled={!item.is_available}
              className="flex-1 bg-saffron hover:bg-saffron/90 text-warm-brown font-display font-bold text-sm py-3 px-6 rounded-full transition-all duration-300 shadow-warm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <span>Add to Cart</span>
              <span className="bg-warm-brown/20 px-2.5 py-0.5 rounded-full text-xs">₹{totalPrice}</span>
            </motion.button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

// --- Recommended Pairings Sub-component ---
const pairingRules: Record<string, string[]> = {
  "Butter Chicken": ["Butter Naan", "Garlic Naan", "Mango Lassi", "Gulab Jamun"],
  "Dal Makhani": ["Lachha Paratha", "Butter Naan", "Sweet Lassi", "Rasmalai"],
  "Palak Paneer": ["Garlic Naan", "Missi Roti", "Fresh Lime Soda", "Gajar Ka Halwa"],
  "Paneer Lababdar": ["Cheese Naan", "Lachha Paratha", "Masala Chai", "Kulfi Falooda"],
  "Chicken Biryani": ["Mango Lassi", "Rasmalai", "Paneer Tikka"],
  "Lamb Rogan Josh": ["Tandoori Roti", "Garlic Naan", "Thandai", "Phirni"],
  "Mutton Korma": ["Butter Naan", "Lachha Paratha", "Sweet Lassi", "Jalebi with Rabri"],
  "Egg Curry": ["Tandoori Roti", "Lachha Paratha", "Masala Chai"],
  "Fish Curry Goan": ["Tandoori Roti", "Fresh Lime Soda", "Kulfi Falooda"],
  "Chole Bhature": ["Mango Lassi", "Sweet Lassi", "Gulab Jamun"],
  "Paneer Tikka": ["Garlic Naan", "Fresh Lime Soda", "Masala Chai"],
  "Chicken Malai Kebab": ["Cheese Naan", "Mango Lassi", "Rasmalai"],
  "Hara Bhara Kebab": ["Garlic Naan", "Fresh Lime Soda", "Masala Chai"],
  "Mutton Seekh Kebab": ["Butter Naan", "Thandai", "Gajar Ka Halwa"],
  "Fish Amritsari": ["Fresh Lime Soda", "Garlic Naan", "Kulfi Falooda"],
  "Prawn Koliwada": ["Garlic Naan", "Fresh Lime Soda", "Mango Lassi"],
  "Samosa": ["Masala Chai", "Fresh Lime Soda"],
  "Dahi Ke Sholay": ["Masala Chai", "Sweet Lassi"],
  "Butter Naan": ["Butter Chicken", "Dal Makhani", "Paneer Lababdar"],
  "Garlic Naan": ["Palak Paneer", "Lamb Rogan Josh", "Butter Chicken"],
  "Cheese Naan": ["Chicken Malai Kebab", "Paneer Lababdar", "Mutton Korma"],
  "Tandoori Roti": ["Lamb Rogan Josh", "Egg Curry", "Dal Makhani"],
  "Lachha Paratha": ["Mutton Korma", "Dal Makhani", "Palak Paneer"],
  "Missi Roti": ["Palak Paneer", "Dal Makhani", "Chole Bhature"],
  "Mango Lassi": ["Chicken Biryani", "Butter Chicken", "Samosa"],
  "Sweet Lassi": ["Chole Bhature", "Dal Makhani", "Paneer Tikka"],
  "Masala Chai": ["Samosa", "Paneer Tikka", "Dahi Ke Sholay"],
  "Filter Coffee": ["Samosa", "Gajar Ka Halwa", "Rasmalai"],
  "Fresh Lime Soda": ["Fish Amritsari", "Paneer Tikka", "Hara Bhara Kebab"],
  "Thandai": ["Lamb Rogan Josh", "Mutton Seekh Kebab", "Jalebi with Rabri"],
  "Gulab Jamun": ["Butter Chicken", "Chicken Biryani", "Masala Chai"],
  "Rasmalai": ["Chicken Malai Kebab", "Dal Makhani", "Filter Coffee"],
  "Kulfi Falooda": ["Fish Curry Goan", "Palak Paneer", "Masala Chai"],
  "Gajar Ka Halwa": ["Palak Paneer", "Mutton Seekh Kebab", "Masala Chai"],
  "Jalebi with Rabri": ["Mutton Korma", "Thandai", "Chole Bhature"],
  "Phirni": ["Lamb Rogan Josh", "Chicken Biryani", "Thandai"],
};

function RecommendedPairings({ currentItem, allItems, onSelect }: { currentItem: MenuItem; allItems: MenuItem[]; onSelect: (item: MenuItem) => void }) {
  const pairings = useMemo(() => {
    const ruleNames = pairingRules[currentItem.name] || [];
    const matched = ruleNames
      .map((name) => allItems.find((i) => i.name === name && i.is_available))
      .filter(Boolean) as MenuItem[];
    if (matched.length >= 2) return matched.slice(0, 3);
    const fallback = allItems
      .filter((i) => i.category_id !== currentItem.category_id && i.is_available && i.id !== currentItem.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    return [...matched, ...fallback].slice(0, 3);
  }, [currentItem, allItems]);

  if (pairings.length === 0) return null;

  return (
    <div>
      <h3 className="font-display text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-saffron" /> Recommended Pairings
      </h3>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {pairings.map((p) => {
          const pImg = p.image_url || getFoodImage(p.name) || "";
          return (
            <motion.button
              key={p.id}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelect(p)}
              className="flex-shrink-0 w-[140px] rounded-xl border border-border/50 bg-muted/30 hover:border-saffron/50 hover:bg-saffron/5 transition-all duration-300 overflow-hidden text-left"
            >
              {pImg && (
                <div className="h-20 w-full overflow-hidden">
                  <img src={pImg} alt={p.name} className="w-full h-full object-cover" loading="lazy" />
                </div>
              )}
              <div className="p-2">
                <div className="flex items-center gap-1 mb-0.5">
                  {p.is_veg ? (
                    <span className="w-3 h-3 rounded-sm border border-green-600 flex items-center justify-center flex-shrink-0">
                      <span className="w-1 h-1 rounded-full bg-green-600" />
                    </span>
                  ) : (
                    <span className="w-3 h-3 rounded-sm border border-spice-red flex items-center justify-center flex-shrink-0">
                      <span className="w-1 h-1 rounded-full bg-spice-red" />
                    </span>
                  )}
                  <p className="font-display text-[11px] font-semibold text-foreground truncate">{p.name}</p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs font-bold text-saffron">₹{p.price}</span>
                  <span className="text-[10px] text-saffron font-display font-semibold flex items-center gap-0.5">
                    <Plus className="w-2.5 h-2.5" /> Add
                  </span>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

export default FoodItemModal;
