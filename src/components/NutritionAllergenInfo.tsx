import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, Wheat, Milk, Egg, Fish, TreePine, Bean, ShellIcon, Flame, Droplets, Dumbbell, Cookie } from "lucide-react";

type AllergenInfo = {
  label: string;
  icon: React.ReactNode;
};

type NutritionFacts = {
  calories: string;
  protein: string;
  carbs: string;
  fat: string;
  fiber: string;
};

type DishInfo = {
  allergens: string[];
  nutrition: NutritionFacts;
};

const allergenIcons: Record<string, AllergenInfo> = {
  dairy: { label: "Dairy", icon: <Milk className="w-3.5 h-3.5" /> },
  gluten: { label: "Gluten", icon: <Wheat className="w-3.5 h-3.5" /> },
  eggs: { label: "Eggs", icon: <Egg className="w-3.5 h-3.5" /> },
  fish: { label: "Fish", icon: <Fish className="w-3.5 h-3.5" /> },
  nuts: { label: "Tree Nuts", icon: <TreePine className="w-3.5 h-3.5" /> },
  soy: { label: "Soy", icon: <Bean className="w-3.5 h-3.5" /> },
  shellfish: { label: "Shellfish", icon: <ShellIcon className="w-3.5 h-3.5" /> },
};

const dishData: Record<string, DishInfo> = {
  "Butter Chicken": { allergens: ["dairy", "nuts"], nutrition: { calories: "490 kcal", protein: "32g", carbs: "18g", fat: "34g", fiber: "3g" } },
  "Chicken Biryani": { allergens: ["dairy", "nuts", "gluten"], nutrition: { calories: "550 kcal", protein: "28g", carbs: "62g", fat: "20g", fiber: "4g" } },
  "Paneer Tikka": { allergens: ["dairy"], nutrition: { calories: "320 kcal", protein: "22g", carbs: "12g", fat: "22g", fiber: "2g" } },
  "Dal Makhani": { allergens: ["dairy"], nutrition: { calories: "380 kcal", protein: "18g", carbs: "42g", fat: "16g", fiber: "12g" } },
  "Palak Paneer": { allergens: ["dairy"], nutrition: { calories: "340 kcal", protein: "20g", carbs: "14g", fat: "24g", fiber: "5g" } },
  "Paneer Lababdar": { allergens: ["dairy", "nuts"], nutrition: { calories: "410 kcal", protein: "22g", carbs: "16g", fat: "30g", fiber: "3g" } },
  "Lamb Rogan Josh": { allergens: ["dairy"], nutrition: { calories: "520 kcal", protein: "36g", carbs: "10g", fat: "38g", fiber: "2g" } },
  "Mutton Korma": { allergens: ["dairy", "nuts"], nutrition: { calories: "560 kcal", protein: "34g", carbs: "14g", fat: "42g", fiber: "2g" } },
  "Mutton Seekh Kebab": { allergens: ["gluten", "eggs"], nutrition: { calories: "380 kcal", protein: "30g", carbs: "8g", fat: "26g", fiber: "1g" } },
  "Chicken Malai Kebab": { allergens: ["dairy", "nuts"], nutrition: { calories: "340 kcal", protein: "28g", carbs: "6g", fat: "24g", fiber: "1g" } },
  "Hara Bhara Kebab": { allergens: ["dairy", "gluten"], nutrition: { calories: "220 kcal", protein: "10g", carbs: "24g", fat: "10g", fiber: "6g" } },
  "Egg Curry": { allergens: ["eggs", "dairy"], nutrition: { calories: "350 kcal", protein: "20g", carbs: "12g", fat: "26g", fiber: "2g" } },
  "Fish Amritsari": { allergens: ["fish", "gluten"], nutrition: { calories: "380 kcal", protein: "26g", carbs: "22g", fat: "22g", fiber: "1g" } },
  "Fish Curry Goan": { allergens: ["fish", "dairy"], nutrition: { calories: "360 kcal", protein: "28g", carbs: "10g", fat: "24g", fiber: "2g" } },
  "Prawn Koliwada": { allergens: ["shellfish", "gluten"], nutrition: { calories: "340 kcal", protein: "24g", carbs: "20g", fat: "18g", fiber: "1g" } },
  "Chole Bhature": { allergens: ["gluten"], nutrition: { calories: "480 kcal", protein: "16g", carbs: "58g", fat: "22g", fiber: "10g" } },
  "Samosa": { allergens: ["gluten"], nutrition: { calories: "260 kcal", protein: "6g", carbs: "30g", fat: "14g", fiber: "3g" } },
  "Dahi Ke Sholay": { allergens: ["dairy", "gluten"], nutrition: { calories: "280 kcal", protein: "10g", carbs: "28g", fat: "16g", fiber: "2g" } },
  "Butter Naan": { allergens: ["dairy", "gluten"], nutrition: { calories: "310 kcal", protein: "8g", carbs: "48g", fat: "10g", fiber: "2g" } },
  "Garlic Naan": { allergens: ["dairy", "gluten"], nutrition: { calories: "320 kcal", protein: "8g", carbs: "50g", fat: "10g", fiber: "2g" } },
  "Cheese Naan": { allergens: ["dairy", "gluten"], nutrition: { calories: "380 kcal", protein: "14g", carbs: "46g", fat: "16g", fiber: "2g" } },
  "Tandoori Roti": { allergens: ["gluten"], nutrition: { calories: "120 kcal", protein: "4g", carbs: "24g", fat: "1g", fiber: "3g" } },
  "Lachha Paratha": { allergens: ["gluten", "dairy"], nutrition: { calories: "280 kcal", protein: "6g", carbs: "36g", fat: "14g", fiber: "2g" } },
  "Missi Roti": { allergens: ["gluten"], nutrition: { calories: "160 kcal", protein: "6g", carbs: "28g", fat: "3g", fiber: "4g" } },
  "Mango Lassi": { allergens: ["dairy"], nutrition: { calories: "220 kcal", protein: "6g", carbs: "38g", fat: "6g", fiber: "1g" } },
  "Sweet Lassi": { allergens: ["dairy"], nutrition: { calories: "180 kcal", protein: "6g", carbs: "28g", fat: "5g", fiber: "0g" } },
  "Masala Chai": { allergens: ["dairy"], nutrition: { calories: "80 kcal", protein: "3g", carbs: "12g", fat: "2g", fiber: "0g" } },
  "Filter Coffee": { allergens: ["dairy"], nutrition: { calories: "90 kcal", protein: "3g", carbs: "10g", fat: "4g", fiber: "0g" } },
  "Fresh Lime Soda": { allergens: [], nutrition: { calories: "60 kcal", protein: "0g", carbs: "16g", fat: "0g", fiber: "0g" } },
  "Thandai": { allergens: ["dairy", "nuts"], nutrition: { calories: "240 kcal", protein: "8g", carbs: "30g", fat: "10g", fiber: "1g" } },
  "Gulab Jamun": { allergens: ["dairy", "gluten"], nutrition: { calories: "320 kcal", protein: "6g", carbs: "52g", fat: "12g", fiber: "0g" } },
  "Rasmalai": { allergens: ["dairy", "nuts"], nutrition: { calories: "290 kcal", protein: "10g", carbs: "36g", fat: "14g", fiber: "0g" } },
  "Kulfi Falooda": { allergens: ["dairy", "nuts", "gluten"], nutrition: { calories: "340 kcal", protein: "8g", carbs: "44g", fat: "16g", fiber: "1g" } },
  "Gajar Ka Halwa": { allergens: ["dairy", "nuts"], nutrition: { calories: "310 kcal", protein: "6g", carbs: "42g", fat: "14g", fiber: "3g" } },
  "Jalebi with Rabri": { allergens: ["dairy", "gluten"], nutrition: { calories: "420 kcal", protein: "8g", carbs: "64g", fat: "16g", fiber: "0g" } },
  "Phirni": { allergens: ["dairy", "nuts"], nutrition: { calories: "240 kcal", protein: "6g", carbs: "34g", fat: "10g", fiber: "0g" } },
};

const defaultInfo: DishInfo = {
  allergens: ["dairy"],
  nutrition: { calories: "350 kcal", protein: "18g", carbs: "30g", fat: "18g", fiber: "3g" },
};

interface NutritionAllergenInfoProps {
  itemName: string;
  servingMultiplier?: number;
}

const NutritionAllergenInfo = ({ itemName, servingMultiplier = 1 }: NutritionAllergenInfoProps) => {
  const [expanded, setExpanded] = useState(false);
  const data = dishData[itemName] || defaultInfo;

  const scaleValue = (val: string) => {
    const num = parseInt(val);
    if (isNaN(num)) return val;
    const scaled = Math.round(num * servingMultiplier);
    return val.replace(String(num), String(scaled));
  };

  const nutritionItems = [
    { label: "Calories", value: scaleValue(data.nutrition.calories), icon: <Flame className="w-3.5 h-3.5" />, color: "text-spice-red" },
    { label: "Protein", value: scaleValue(data.nutrition.protein), icon: <Dumbbell className="w-3.5 h-3.5" />, color: "text-saffron" },
    { label: "Carbs", value: scaleValue(data.nutrition.carbs), icon: <Cookie className="w-3.5 h-3.5" />, color: "text-saffron" },
    { label: "Fat", value: scaleValue(data.nutrition.fat), icon: <Droplets className="w-3.5 h-3.5" />, color: "text-saffron" },
  ];

  return (
    <div>
      <button
        onClick={() => setExpanded(!expanded)}
        className="font-display text-sm font-semibold text-foreground flex items-center gap-2 w-full"
      >
        <AlertTriangle className="w-4 h-4 text-saffron" /> Allergens & Nutrition
        <span className={`ml-auto text-muted-foreground text-xs transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}>
          ▼
        </span>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="mt-3 space-y-3">
              {/* Allergens */}
              {data.allergens.length > 0 ? (
                <div>
                  <p className="text-[11px] text-muted-foreground font-body mb-2 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3 text-amber-500" /> Contains:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {data.allergens.map((a) => {
                      const info = allergenIcons[a];
                      if (!info) return null;
                      return (
                        <span
                          key={a}
                          className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400"
                        >
                          {info.icon}
                          <span className="text-[10px] font-display font-semibold">{info.label}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <p className="text-[11px] text-green-600 dark:text-green-400 font-body flex items-center gap-1">
                  ✓ No common allergens
                </p>
              )}

              {/* Nutrition Grid */}
              <div>
                <p className="text-[11px] text-muted-foreground font-body mb-2">
                  Nutritional info (per serving):
                </p>
                <div className="grid grid-cols-4 gap-1.5">
                  {nutritionItems.map((n) => (
                    <div
                      key={n.label}
                      className="text-center p-2 rounded-lg bg-muted/30 border border-border/30"
                    >
                      <div className={`flex justify-center mb-1 ${n.color}`}>{n.icon}</div>
                      <p className="text-xs font-display font-bold text-foreground">{n.value}</p>
                      <p className="text-[9px] text-muted-foreground font-body">{n.label}</p>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-2 px-1">
                  <span className="text-[10px] text-muted-foreground font-body">Fiber: {scaleValue(data.nutrition.fiber)}</span>
                  <span className="text-[9px] text-muted-foreground/60 font-body italic">*Approximate values</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NutritionAllergenInfo;
