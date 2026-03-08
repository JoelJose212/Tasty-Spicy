import { ShoppingBag } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { motion, AnimatePresence } from "framer-motion";

const CartFloatingButton = () => {
  const { totalItems, setIsCartOpen } = useCart();

  if (totalItems === 0) return null;

  return (
    <AnimatePresence>
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0, opacity: 0 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsCartOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-saffron text-warm-brown rounded-full p-4 shadow-gold flex items-center gap-2 font-display font-semibold"
      >
        <ShoppingBag className="w-5 h-5" />
        <span>{totalItems}</span>
      </motion.button>
    </AnimatePresence>
  );
};

export default CartFloatingButton;
