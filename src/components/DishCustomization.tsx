import { useState } from "react";
import { motion } from "framer-motion";
import { Flame, Leaf, Plus, MessageSquare } from "lucide-react";

const spiceLevels = [
  { label: "Mild", emoji: "🌶️", color: "text-green-600 dark:text-green-400", bg: "bg-green-600/10", border: "border-green-600/50", intensity: 1 },
  { label: "Medium", emoji: "🌶️🌶️", color: "text-saffron", bg: "bg-saffron/10", border: "border-saffron/50", intensity: 2 },
  { label: "Hot", emoji: "🌶️🌶️🌶️", color: "text-spice-red", bg: "bg-spice-red/10", border: "border-spice-red/50", intensity: 3 },
  { label: "Extra Hot", emoji: "🔥", color: "text-spice-red", bg: "bg-spice-red/15", border: "border-spice-red/70", intensity: 4 },
];

type Extra = {
  name: string;
  price: number;
  icon: React.ReactNode;
  isVeg: boolean;
};

const availableExtras: Extra[] = [
  { name: "Extra Cheese", price: 40, icon: <span className="text-sm">🧀</span>, isVeg: true },
  { name: "Extra Gravy", price: 30, icon: <span className="text-sm">🍛</span>, isVeg: true },
  { name: "Extra Butter", price: 20, icon: <span className="text-sm">🧈</span>, isVeg: true },
  { name: "Raita", price: 35, icon: <span className="text-sm">🥛</span>, isVeg: true },
  { name: "Green Chutney", price: 15, icon: <Leaf className="w-3.5 h-3.5" />, isVeg: true },
  { name: "Onion Rings", price: 25, icon: <span className="text-sm">🧅</span>, isVeg: true },
];

export type CustomizationState = {
  spiceLevel: number;
  extras: string[];
  specialRequest: string;
  extrasTotal: number;
};

interface DishCustomizationProps {
  onChange: (state: CustomizationState) => void;
  state: CustomizationState;
}

const DishCustomization = ({ onChange, state }: DishCustomizationProps) => {
  const [isRequestOpen, setIsRequestOpen] = useState(false);

  const toggleExtra = (name: string, price: number) => {
    const isSelected = state.extras.includes(name);
    const newExtras = isSelected
      ? state.extras.filter((e) => e !== name)
      : [...state.extras, name];
    const newTotal = isSelected
      ? state.extrasTotal - price
      : state.extrasTotal + price;
    onChange({ ...state, extras: newExtras, extrasTotal: newTotal });
  };

  return (
    <div className="space-y-4">
      {/* Spice Level */}
      <div>
        <h3 className="font-display text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <Flame className="w-4 h-4 text-saffron" /> Spice Level
        </h3>
        <div className="grid grid-cols-4 gap-1.5">
          {spiceLevels.map((level, idx) => (
            <motion.button
              key={level.label}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onChange({ ...state, spiceLevel: idx })}
              className={`relative p-2 rounded-lg border-2 transition-all duration-300 text-center ${
                state.spiceLevel === idx
                  ? `${level.border} ${level.bg} shadow-sm`
                  : "border-border/40 bg-muted/20 hover:border-border"
              }`}
            >
              <div className="text-base mb-0.5">{level.emoji}</div>
              <p className={`font-display text-[10px] font-semibold ${state.spiceLevel === idx ? level.color : "text-muted-foreground"}`}>
                {level.label}
              </p>
              {state.spiceLevel === idx && (
                <motion.div
                  layoutId="spice-indicator"
                  className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-saffron rounded-full flex items-center justify-center"
                >
                  <span className="w-1.5 h-1.5 bg-warm-brown rounded-full" />
                </motion.div>
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Extras */}
      <div>
        <h3 className="font-display text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <Plus className="w-4 h-4 text-saffron" /> Add Extras
        </h3>
        <div className="grid grid-cols-2 gap-1.5">
          {availableExtras.map((extra) => {
            const isSelected = state.extras.includes(extra.name);
            return (
              <motion.button
                key={extra.name}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => toggleExtra(extra.name, extra.price)}
                className={`flex items-center gap-2 p-2.5 rounded-lg border transition-all duration-200 text-left ${
                  isSelected
                    ? "border-saffron/60 bg-saffron/10"
                    : "border-border/40 bg-muted/20 hover:border-border"
                }`}
              >
                <div className="flex-shrink-0">{extra.icon}</div>
                <div className="flex-1 min-w-0">
                  <p className={`font-display text-[11px] font-semibold truncate ${isSelected ? "text-saffron" : "text-foreground"}`}>
                    {extra.name}
                  </p>
                  <p className="text-[10px] text-muted-foreground font-body">+₹{extra.price}</p>
                </div>
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                  isSelected ? "border-saffron bg-saffron" : "border-border"
                }`}>
                  {isSelected && <span className="w-1.5 h-1.5 bg-warm-brown rounded-full" />}
                </div>
              </motion.button>
            );
          })}
        </div>
        {state.extrasTotal > 0 && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[11px] text-saffron font-display font-semibold mt-2 text-right"
          >
            Extras: +₹{state.extrasTotal}
          </motion.p>
        )}
      </div>

      {/* Special Requests */}
      <div>
        <button
          onClick={() => setIsRequestOpen(!isRequestOpen)}
          className="font-display text-sm font-semibold text-foreground flex items-center gap-2 w-full"
        >
          <MessageSquare className="w-4 h-4 text-saffron" /> Special Requests
          <span className={`ml-auto text-muted-foreground text-xs transition-transform duration-200 ${isRequestOpen ? "rotate-180" : ""}`}>
            ▼
          </span>
        </button>
        {isRequestOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-2"
          >
            <textarea
              value={state.specialRequest}
              onChange={(e) => onChange({ ...state, specialRequest: e.target.value })}
              placeholder="E.g. Less oil, no onions, extra spicy..."
              maxLength={200}
              className="w-full p-3 rounded-lg bg-muted/30 border border-border/40 text-foreground font-body text-xs placeholder:text-muted-foreground focus:outline-none focus:border-saffron/50 resize-none transition-colors"
              rows={2}
            />
            <p className="text-[10px] text-muted-foreground font-body text-right mt-1">
              {state.specialRequest.length}/200
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default DishCustomization;
