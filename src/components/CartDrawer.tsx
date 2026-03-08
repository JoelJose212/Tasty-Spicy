import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { toast } from "@/hooks/use-toast";

const CartDrawer = () => {
  const { items, isCartOpen, setIsCartOpen, updateQuantity, removeItem, clearCart, totalItems, totalPrice } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-foreground/40 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-card z-50 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-saffron" />
                <h2 className="font-display text-xl font-bold text-foreground">Your Order</h2>
                {totalItems > 0 && (
                  <span className="bg-saffron text-warm-brown text-xs font-bold px-2 py-0.5 rounded-full">
                    {totalItems}
                  </span>
                )}
              </div>
              <button onClick={() => setIsCartOpen(false)} className="text-muted-foreground hover:text-foreground transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="text-center py-16">
                  <ShoppingBag className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                  <p className="text-muted-foreground font-body text-lg">Your cart is empty</p>
                  <p className="text-muted-foreground/60 font-body text-sm mt-1">Add items from the menu to get started</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <motion.div
                      key={item.name}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 50 }}
                      className="flex gap-3 p-3 rounded-lg bg-background border border-border/50"
                    >
                      <img src={item.image} alt={item.name} className="w-16 h-16 rounded-md object-cover flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            {item.isVeg !== undefined && (
                              <span className={`w-3.5 h-3.5 rounded-sm border-2 flex items-center justify-center flex-shrink-0 ${item.isVeg ? "border-green-600" : "border-spice-red"}`}>
                                <span className={`w-1.5 h-1.5 rounded-full ${item.isVeg ? "bg-green-600" : "bg-spice-red"}`} />
                              </span>
                            )}
                            <h4 className="font-display text-sm font-semibold text-foreground truncate">{item.name}</h4>
                          </div>
                          <button onClick={() => removeItem(item.name)} className="text-muted-foreground hover:text-spice-red transition-colors flex-shrink-0">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2 bg-muted rounded-full">
                            <button
                              onClick={() => updateQuantity(item.name, item.quantity - 1)}
                              className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-saffron/20 transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="font-body text-sm font-semibold w-5 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.name, item.quantity + 1)}
                              className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-saffron/20 transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="font-display text-sm font-bold text-saffron">₹{item.price * item.quantity}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-border p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <button onClick={clearCart} className="text-sm text-muted-foreground hover:text-spice-red font-body transition-colors">
                    Clear Cart
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body text-muted-foreground">Subtotal</span>
                  <span className="font-display text-lg font-bold text-foreground">₹{totalPrice}</span>
                </div>
                <p className="text-xs text-muted-foreground font-body">Taxes and delivery charges calculated at checkout</p>
                <button
                  onClick={() => {
                    toast({ title: "Order Placed! 🎉", description: `Your order of ₹${totalPrice} has been placed successfully.` });
                    clearCart();
                    setIsCartOpen(false);
                  }}
                  className="w-full bg-saffron text-warm-brown hover:bg-gold font-display font-semibold text-lg py-4 rounded-lg shadow-gold transition-all duration-300"
                >
                  Place Order · ₹{totalPrice}
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
