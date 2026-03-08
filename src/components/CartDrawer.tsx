import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, ShoppingBag, Trash2, CheckCircle2, UtensilsCrossed, PackageCheck, Clock, MapPin } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import CheckoutFormComponent from "@/components/CheckoutForm";

const CartDrawer = () => {
  const navigate = useNavigate();
  const { items, isCartOpen, setIsCartOpen, updateQuantity, removeItem, clearCart, totalItems, totalPrice, discountedTotal, orderType, setOrderType } = useCart();
  const [view, setView] = useState<"cart" | "checkout" | "success">("cart");
  const [orderId, setOrderId] = useState("");

  const handleClose = () => {
    setIsCartOpen(false);
    setTimeout(() => { setView("cart"); setOrderId(""); }, 300);
  };

  const handleOrderSuccess = (id: string) => {
    setOrderId(id);
    setView("success");
  };

  const discount = totalPrice - discountedTotal;

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-foreground/40 backdrop-blur-sm z-50"
          />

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
                <h2 className="font-display text-xl font-bold text-foreground">
                  {view === "cart" ? "Your Order" : view === "checkout" ? "Checkout" : "Order Placed"}
                </h2>
                {view === "cart" && totalItems > 0 && (
                  <span className="bg-saffron text-warm-brown text-xs font-bold px-2 py-0.5 rounded-full">
                    {totalItems}
                  </span>
                )}
              </div>
              <button onClick={handleClose} className="text-muted-foreground hover:text-foreground transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto">
              {view === "success" ? (
                <div className="text-center py-16 px-6">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-saffron/10 flex items-center justify-center">
                    <CheckCircle2 className="w-10 h-10 text-saffron" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-foreground mb-2">Order Confirmed!</h3>
                  <p className="text-muted-foreground font-body mb-2">
                    Order #{orderId.slice(0, 8).toUpperCase()}
                  </p>
                  <p className="text-muted-foreground font-body text-sm mb-8">
                    You'll receive a confirmation email shortly. Thank you for ordering from Spice Garden!
                  </p>
                  <button
                    onClick={() => { handleClose(); navigate(`/track?id=${orderId}`); }}
                    className="bg-saffron text-warm-brown hover:bg-gold font-display font-semibold px-8 py-3 rounded-lg shadow-gold transition-all duration-300 flex items-center gap-2 mx-auto"
                  >
                    <MapPin className="w-4 h-4" /> Track Your Order
                  </button>
                  <button
                    onClick={handleClose}
                    className="text-muted-foreground hover:text-foreground font-body text-sm mt-4 transition-colors"
                  >
                    Continue Browsing
                  </button>
                </div>
              ) : view === "checkout" ? (
                <CheckoutFormComponent onSuccess={handleOrderSuccess} onBack={() => setView("cart")} />
              ) : (
                <>
                  {items.length === 0 ? (
                    <div className="text-center py-16 px-6">
                      <ShoppingBag className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                      <p className="text-muted-foreground font-body text-lg">Your cart is empty</p>
                      <p className="text-muted-foreground/60 font-body text-sm mt-1">Add items from the menu to get started</p>
                    </div>
                  ) : (
                    <div className="p-6 space-y-4">
                      {/* Order Type Selection */}
                      <div className="space-y-2">
                        <p className="font-display text-sm font-semibold text-foreground">How would you like your order?</p>
                        <div className="grid grid-cols-2 gap-3">
                          <button
                            onClick={() => setOrderType("dine-in")}
                            className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-300 ${
                              orderType === "dine-in"
                                ? "border-saffron bg-saffron/10 shadow-md"
                                : "border-border bg-background hover:border-saffron/40"
                            }`}
                          >
                            <UtensilsCrossed className={`w-6 h-6 ${orderType === "dine-in" ? "text-saffron" : "text-muted-foreground"}`} />
                            <span className={`font-display text-sm font-semibold ${orderType === "dine-in" ? "text-foreground" : "text-muted-foreground"}`}>
                              Dine In
                            </span>
                            <span className="text-xs text-muted-foreground font-body">Eat at restaurant</span>
                          </button>
                          <button
                            onClick={() => setOrderType("parcel")}
                            className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-300 relative overflow-hidden ${
                              orderType === "parcel"
                                ? "border-saffron bg-saffron/10 shadow-md"
                                : "border-border bg-background hover:border-saffron/40"
                            }`}
                          >
                            <span className="absolute top-1 right-1 bg-green-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                              10% OFF
                            </span>
                            <PackageCheck className={`w-6 h-6 ${orderType === "parcel" ? "text-saffron" : "text-muted-foreground"}`} />
                            <span className={`font-display text-sm font-semibold ${orderType === "parcel" ? "text-foreground" : "text-muted-foreground"}`}>
                              Parcel
                            </span>
                            <span className="text-xs text-muted-foreground font-body">Take home</span>
                          </button>
                        </div>
                      </div>

                      {/* Estimated Prep Time */}
                      <motion.div
                        key={orderType}
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-3 p-3 rounded-lg bg-saffron/5 border border-saffron/20"
                      >
                        <Clock className="w-5 h-5 text-saffron flex-shrink-0" />
                        <div>
                          <p className="font-display text-sm font-semibold text-foreground">
                            Est. {orderType === "dine-in" ? "25–35" : "15–20"} mins
                          </p>
                          <p className="text-xs text-muted-foreground font-body">
                            {orderType === "dine-in"
                              ? "Freshly prepared & served to your table"
                              : "Packed hot & ready for pickup"}
                          </p>
                        </div>
                      </motion.div>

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
                </>
              )}
            </div>

            {/* Footer - only show for cart view with items */}
            {view === "cart" && items.length > 0 && (
              <div className="border-t border-border p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <button onClick={clearCart} className="text-sm text-muted-foreground hover:text-spice-red font-body transition-colors">
                    Clear Cart
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body text-muted-foreground">Subtotal</span>
                  <span className={`font-display text-lg font-bold ${orderType === "parcel" ? "text-muted-foreground line-through" : "text-foreground"}`}>₹{totalPrice}</span>
                </div>
                {orderType === "parcel" && discount > 0 && (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="font-body text-green-600 text-sm">Parcel Discount (10%)</span>
                      <span className="font-display text-sm font-bold text-green-600">-₹{discount}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-body font-semibold text-foreground">You Pay</span>
                      <span className="font-display text-lg font-bold text-foreground">₹{discountedTotal}</span>
                    </div>
                  </>
                )}
                <p className="text-xs text-muted-foreground font-body">Taxes and delivery charges calculated at checkout</p>
                <button
                  onClick={() => setView("checkout")}
                  className="w-full bg-saffron text-warm-brown hover:bg-gold font-display font-semibold text-lg py-4 rounded-lg shadow-gold transition-all duration-300"
                >
                  Proceed to Checkout · ₹{discountedTotal}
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
