import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { motion, AnimatePresence } from "framer-motion";
import {
  Clock, ChefHat, CheckCircle2, Package, Flame,
  UtensilsCrossed, PackageCheck, ArrowLeft, PartyPopper,
  Timer, Phone, MapPin, Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";

type OrderItem = { name: string; quantity: number; price: number };
type Order = {
  id: string;
  customer_name: string;
  items: OrderItem[];
  total_amount: number;
  status: string;
  order_type: string;
  created_at: string;
};

const steps = [
  { key: "confirmed", label: "Order Confirmed", icon: Package, description: "Your order has been received by the kitchen", emoji: "📋" },
  { key: "preparing", label: "Being Prepared", icon: ChefHat, description: "Our chefs are crafting your delicious meal", emoji: "👨‍🍳" },
  { key: "completed", label: "Ready!", icon: CheckCircle2, description: "Your order is ready for pickup / serving", emoji: "✅" },
];

const statusIndex: Record<string, number> = { pending: 0, confirmed: 0, preparing: 1, completed: 2 };

const funFacts = [
  "Did you know? Saffron is the world's most expensive spice by weight! 🌸",
  "Fun fact: India produces over 70% of the world's spices! 🌶️",
  "Turmeric has been used in cooking for over 4,000 years! 🟡",
  "Cardamom is known as the 'Queen of Spices' 👑",
  "A single vanilla bean takes 3 years to produce! 🌿",
  "Cinnamon was once more valuable than gold! ✨",
];

const getElapsedMinutes = (createdAt: string) =>
  Math.floor((Date.now() - new Date(createdAt).getTime()) / 60000);

const OrderTracking = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const orderId = searchParams.get("id") || "";
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [now, setNow] = useState(Date.now());
  const [factIdx, setFactIdx] = useState(0);
  const [statusChanged, setStatusChanged] = useState(false);

  useEffect(() => {
    if (!orderId) { setNotFound(true); setLoading(false); return; }
    const fetchOrder = async () => {
      const { data, error } = await supabase
        .from("orders")
        .select("id, customer_name, items, total_amount, status, order_type, created_at")
        .eq("id", orderId)
        .single();
      if (error || !data) setNotFound(true);
      else setOrder(data as unknown as Order);
      setLoading(false);
    };
    fetchOrder();
  }, [orderId]);

  // Timer update
  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(interval);
  }, []);

  // Rotate fun facts
  useEffect(() => {
    const interval = setInterval(() => setFactIdx((p) => (p + 1) % funFacts.length), 8000);
    return () => clearInterval(interval);
  }, []);

  // Realtime subscription
  useEffect(() => {
    if (!orderId) return;
    const channel = supabase
      .channel(`order-tracking-${orderId}`)
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "orders", filter: `id=eq.${orderId}` },
        (payload) => {
          const updated = payload.new as unknown as Order;
          setOrder(updated);
          setStatusChanged(true);
          setTimeout(() => setStatusChanged(false), 2000);
        }
      )
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [orderId]);

  const currentStepIdx = order ? (statusIndex[order.status] ?? 0) : 0;
  const isCompleted = order?.status === "completed";
  const elapsed = order ? getElapsedMinutes(order.created_at) : 0;

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-saffron border-t-transparent rounded-full"
        />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-muted-foreground font-body text-sm"
        >
          Finding your order...
        </motion.p>
      </div>
    );
  }

  if (notFound || !order) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-4 mx-auto">
            <Package className="w-10 h-10 text-muted-foreground" />
          </div>
        </motion.div>
        <h1 className="font-display text-2xl font-bold text-foreground mb-2">Order Not Found</h1>
        <p className="text-muted-foreground font-body text-sm mb-6">
          We couldn't find that order. Please check the link and try again.
        </p>
        <Button onClick={() => navigate("/menu")} className="bg-saffron text-warm-brown hover:bg-gold font-display">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Menu
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Floating background particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-saffron/10"
            initial={{ x: Math.random() * 400, y: -20 }}
            animate={{
              y: ["-5vh", "105vh"],
              x: [Math.random() * 300, Math.random() * 300 + 50],
              rotate: [0, 360],
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              delay: i * 2.5,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Header */}
      <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-lg border-b border-border/50">
        <div className="max-w-2xl mx-auto flex items-center justify-between px-4 py-4">
          <button
            onClick={() => navigate("/menu")}
            className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground font-body text-sm transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Menu
          </button>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] text-muted-foreground bg-muted px-2.5 py-1 rounded-md">
              #{order.id.slice(0, 8).toUpperCase()}
            </span>
            <motion.div
              className="flex items-center gap-1 text-muted-foreground"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-[10px] font-body">Live</span>
            </motion.div>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8 relative z-10">
        {/* Status change flash */}
        <AnimatePresence>
          {statusChanged && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-6 bg-saffron/10 border border-saffron/30 rounded-xl px-4 py-3 flex items-center gap-3"
            >
              <Sparkles className="w-5 h-5 text-saffron flex-shrink-0" />
              <p className="font-display text-sm font-semibold text-foreground">
                Order status just updated! 🎉
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Status hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          {isCompleted ? (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
              className="relative w-24 h-24 mx-auto mb-5"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 rounded-full bg-green-500/10"
              />
              <div className="absolute inset-0 rounded-full bg-green-500/5 flex items-center justify-center">
                <PartyPopper className="w-12 h-12 text-green-500" />
              </div>
              {/* Confetti burst */}
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1.5 h-1.5 rounded-full"
                  style={{
                    background: ["hsl(var(--saffron))", "hsl(var(--gold))", "hsl(var(--spice-red))", "#22c55e"][i % 4],
                    top: "50%",
                    left: "50%",
                  }}
                  initial={{ x: 0, y: 0, opacity: 1 }}
                  animate={{
                    x: Math.cos((i * Math.PI * 2) / 8) * 50,
                    y: Math.sin((i * Math.PI * 2) / 8) * 50,
                    opacity: [1, 0],
                    scale: [1, 0],
                  }}
                  transition={{ duration: 1.5, delay: 0.3, repeat: Infinity, repeatDelay: 3 }}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div className="relative w-24 h-24 mx-auto mb-5">
              {/* Rotating ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-2 border-dashed border-saffron/20"
              />
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-2 rounded-full bg-saffron/10 flex items-center justify-center"
              >
                <Flame className="w-10 h-10 text-saffron" />
              </motion.div>
            </motion.div>
          )}

          <motion.h1
            key={order.status}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-2xl md:text-3xl font-bold text-foreground"
          >
            {isCompleted ? "Your Order is Ready! 🎉" : "Preparing Your Order..."}
          </motion.h1>
          <p className="text-muted-foreground font-body text-sm mt-2">
            Hi <span className="text-foreground font-semibold">{order.customer_name}</span>! {isCompleted
              ? "Please collect your order."
              : "We're working on your delicious meal."}
          </p>
        </motion.div>

        {/* Elapsed time + Order type row */}
        <div className="flex items-center justify-center gap-3 mb-8 flex-wrap">
          <motion.span
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-muted font-body text-xs font-medium text-muted-foreground border border-border/50"
          >
            <Timer className="w-3.5 h-3.5 text-saffron" />
            {elapsed < 1 ? "Just now" : `${elapsed} min${elapsed > 1 ? "s" : ""} ago`}
          </motion.span>
          <span className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-display text-xs font-bold tracking-wide ${
            order.order_type === "parcel"
              ? "bg-purple-500/10 text-purple-600 border border-purple-500/20"
              : "bg-cyan-500/10 text-cyan-600 border border-cyan-500/20"
          }`}>
            {order.order_type === "parcel" ? (
              <><PackageCheck className="w-3.5 h-3.5" /> Parcel</>
            ) : (
              <><UtensilsCrossed className="w-3.5 h-3.5" /> Dine-In</>
            )}
          </span>
        </div>

        {/* Progress Steps — visual timeline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-2xl border border-border/50 p-6 mb-6 relative overflow-hidden"
        >
          {/* Background glow for active step */}
          <motion.div
            animate={{
              top: `${currentStepIdx * 33}%`,
            }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="absolute left-0 w-1 h-1/3 bg-saffron rounded-r-full"
          />

          <div className="space-y-0">
            {steps.map((step, i) => {
              const StepIcon = step.icon;
              const isActive = i <= currentStepIdx;
              const isCurrent = i === currentStepIdx;

              return (
                <motion.div
                  key={step.key}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.15 + 0.3 }}
                  className="flex items-start gap-4 relative"
                >
                  {/* Vertical connector */}
                  {i < steps.length - 1 && (
                    <div className="absolute left-5 top-12 w-0.5 h-8 -ml-px">
                      <motion.div
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ delay: i * 0.15 + 0.5, duration: 0.5 }}
                        className={`w-full h-full origin-top transition-colors duration-500 ${isActive ? "bg-saffron" : "bg-border"}`}
                      />
                    </div>
                  )}

                  {/* Icon */}
                  <div className="relative">
                    <motion.div
                      animate={isCurrent ? { scale: [1, 1.15, 1], boxShadow: ["0 0 0 0 hsla(38,90%,55%,0)", "0 0 0 8px hsla(38,90%,55%,0.15)", "0 0 0 0 hsla(38,90%,55%,0)"] } : {}}
                      transition={isCurrent ? { duration: 2, repeat: Infinity } : {}}
                      className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 border-2 transition-all duration-500 ${
                        isActive
                          ? "bg-saffron/15 border-saffron text-saffron"
                          : "bg-muted border-border text-muted-foreground"
                      }`}
                    >
                      {isActive && i < currentStepIdx ? (
                        <CheckCircle2 className="w-5 h-5" />
                      ) : (
                        <StepIcon className="w-5 h-5" />
                      )}
                    </motion.div>
                  </div>

                  {/* Text */}
                  <div className="pb-8 flex-1">
                    <div className="flex items-center gap-2">
                      <p className={`font-display text-sm font-bold transition-colors duration-300 ${isActive ? "text-foreground" : "text-muted-foreground"}`}>
                        {step.label}
                      </p>
                      <span className="text-sm">{step.emoji}</span>
                      {isCurrent && (
                        <motion.span
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="px-2 py-0.5 rounded-full bg-saffron/10 text-saffron font-body text-[10px] font-bold"
                        >
                          Current
                        </motion.span>
                      )}
                    </div>
                    <p className={`font-body text-xs mt-0.5 transition-colors ${isActive ? "text-muted-foreground" : "text-muted-foreground/40"}`}>
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Fun fact ticker — only while preparing */}
        {!isCompleted && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-saffron/5 border border-saffron/10 rounded-xl px-5 py-4 mb-6 overflow-hidden"
          >
            <p className="text-[10px] font-body text-saffron/60 uppercase tracking-widest mb-1.5">While you wait...</p>
            <AnimatePresence mode="wait">
              <motion.p
                key={factIdx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="font-body text-sm text-foreground/80"
              >
                {funFacts[factIdx]}
              </motion.p>
            </AnimatePresence>
          </motion.div>
        )}

        {/* Order Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-card rounded-2xl border border-border/50 overflow-hidden mb-6"
        >
          <div className="px-5 py-4 border-b border-border/30 flex items-center justify-between">
            <h3 className="font-display text-sm font-bold text-foreground flex items-center gap-2">
              <Clock className="w-4 h-4 text-saffron" /> Order Summary
            </h3>
            <span className="font-body text-[10px] text-muted-foreground">
              {order.items.reduce((s, i) => s + i.quantity, 0)} items
            </span>
          </div>
          <div className="px-5 py-4 space-y-3">
            {order.items.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + i * 0.08 }}
                className="flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-lg bg-saffron/10 flex items-center justify-center text-saffron font-display text-xs font-bold">
                    {item.quantity}
                  </span>
                  <span className="font-body text-sm text-foreground group-hover:text-saffron transition-colors">
                    {item.name}
                  </span>
                </div>
                <span className="font-display text-sm font-semibold text-muted-foreground">
                  ₹{item.price * item.quantity}
                </span>
              </motion.div>
            ))}
          </div>
          <div className="px-5 py-4 bg-muted/30 border-t border-border/30 flex items-center justify-between">
            <span className="font-display text-sm font-bold text-foreground">Total</span>
            <motion.span
              key={order.total_amount}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              className="font-display text-xl font-bold text-saffron"
            >
              ₹{order.total_amount}
            </motion.span>
          </div>
        </motion.div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <Button
            onClick={() => navigate("/menu")}
            variant="outline"
            className="flex-1 border-border hover:border-saffron/40 hover:bg-saffron/5 font-display"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Menu
          </Button>
          <Button
            onClick={() => window.location.href = "tel:+919876543210"}
            variant="outline"
            className="flex-1 border-border hover:border-saffron/40 hover:bg-saffron/5 font-display"
          >
            <Phone className="w-4 h-4 mr-2" /> Call Restaurant
          </Button>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="text-center text-muted-foreground/50 font-body text-[11px] mt-8"
        >
          This page updates automatically in real-time ✨
        </motion.p>
      </main>
    </div>
  );
};

export default OrderTracking;
