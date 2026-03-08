import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { motion } from "framer-motion";
import {
  Clock, ChefHat, CheckCircle2, Package, Flame,
  UtensilsCrossed, PackageCheck, ArrowLeft, PartyPopper,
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
  { key: "confirmed", label: "Order Confirmed", icon: Package, description: "Your order has been received" },
  { key: "preparing", label: "Being Prepared", icon: ChefHat, description: "Our chefs are cooking your meal" },
  { key: "completed", label: "Ready!", icon: CheckCircle2, description: "Your order is ready for pickup / serving" },
];

const statusIndex: Record<string, number> = { pending: 0, confirmed: 0, preparing: 1, completed: 2 };

const OrderTracking = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const orderId = searchParams.get("id") || "";
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!orderId) { setNotFound(true); setLoading(false); return; }

    const fetchOrder = async () => {
      const { data, error } = await supabase
        .from("orders")
        .select("id, customer_name, items, total_amount, status, order_type, created_at")
        .eq("id", orderId)
        .single();

      if (error || !data) {
        setNotFound(true);
      } else {
        setOrder(data as unknown as Order);
      }
      setLoading(false);
    };

    fetchOrder();
  }, [orderId]);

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
        }
      )
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [orderId]);

  const currentStepIdx = order ? (statusIndex[order.status] ?? 0) : 0;
  const isCompleted = order?.status === "completed";

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-10 h-10 border-4 border-saffron border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (notFound || !order) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 text-center">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
          <Package className="w-8 h-8 text-muted-foreground" />
        </div>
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
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-lg border-b border-border/50">
        <div className="max-w-2xl mx-auto flex items-center justify-between px-4 py-4">
          <button onClick={() => navigate("/menu")} className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground font-body text-sm transition-colors">
            <ArrowLeft className="w-4 h-4" /> Menu
          </button>
          <span className="font-mono text-xs text-muted-foreground">
            #{order.id.slice(0, 8).toUpperCase()}
          </span>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        {/* Status hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          {isCompleted ? (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
              className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4"
            >
              <PartyPopper className="w-10 h-10 text-green-500" />
            </motion.div>
          ) : (
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-20 h-20 rounded-full bg-saffron/10 flex items-center justify-center mx-auto mb-4"
            >
              <Flame className="w-10 h-10 text-saffron" />
            </motion.div>
          )}
          <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">
            {isCompleted ? "Your Order is Ready! 🎉" : "Preparing Your Order..."}
          </h1>
          <p className="text-muted-foreground font-body text-sm mt-2">
            Hi {order.customer_name}! {isCompleted
              ? "Please collect your order."
              : "We're working on your delicious meal."}
          </p>
        </motion.div>

        {/* Order type badge */}
        <div className="flex justify-center mb-8">
          <span className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-display text-xs font-bold tracking-wide ${
            order.order_type === "parcel"
              ? "bg-purple-500/10 text-purple-600 border border-purple-500/20"
              : "bg-cyan-500/10 text-cyan-600 border border-cyan-500/20"
          }`}>
            {order.order_type === "parcel" ? (
              <><PackageCheck className="w-4 h-4" /> Parcel Order</>
            ) : (
              <><UtensilsCrossed className="w-4 h-4" /> Dine-In</>
            )}
          </span>
        </div>

        {/* Progress Steps */}
        <div className="relative mb-10">
          {steps.map((step, i) => {
            const StepIcon = step.icon;
            const isActive = i <= currentStepIdx;
            const isCurrent = i === currentStepIdx;

            return (
              <motion.div
                key={step.key}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.15 }}
                className="flex items-start gap-4 relative"
              >
                {/* Vertical line */}
                {i < steps.length - 1 && (
                  <div className="absolute left-5 top-10 w-0.5 h-12 -ml-px">
                    <motion.div
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: isActive ? 1 : 0.3 }}
                      transition={{ delay: i * 0.15 + 0.3, duration: 0.4 }}
                      className={`w-full h-full origin-top ${isActive ? "bg-saffron" : "bg-border"}`}
                    />
                  </div>
                )}

                {/* Icon circle */}
                <motion.div
                  animate={isCurrent ? { scale: [1, 1.1, 1] } : {}}
                  transition={isCurrent ? { duration: 1.5, repeat: Infinity } : {}}
                  className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 border-2 transition-all ${
                    isActive
                      ? "bg-saffron/10 border-saffron text-saffron"
                      : "bg-muted border-border text-muted-foreground"
                  }`}
                >
                  <StepIcon className="w-5 h-5" />
                </motion.div>

                {/* Text */}
                <div className="pb-12">
                  <p className={`font-display text-sm font-bold ${isActive ? "text-foreground" : "text-muted-foreground"}`}>
                    {step.label}
                  </p>
                  <p className={`font-body text-xs ${isActive ? "text-muted-foreground" : "text-muted-foreground/50"}`}>
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Order Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-card rounded-2xl border border-border/50 p-5"
        >
          <h3 className="font-display text-sm font-bold text-foreground mb-4 flex items-center gap-2">
            <Clock className="w-4 h-4 text-saffron" /> Order Summary
          </h3>
          <div className="space-y-2 mb-4">
            {order.items.map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <span className="font-body text-sm text-foreground">
                  <span className="text-saffron font-semibold">{item.quantity}×</span> {item.name}
                </span>
                <span className="font-body text-sm text-muted-foreground">₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-border/50 pt-3 flex items-center justify-between">
            <span className="font-display text-sm font-bold text-foreground">Total</span>
            <span className="font-display text-lg font-bold text-saffron">₹{order.total_amount}</span>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default OrderTracking;
