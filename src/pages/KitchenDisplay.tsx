import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { motion, AnimatePresence } from "framer-motion";
import {
  Clock, ChefHat, CheckCircle2, Flame, Package,
  RefreshCw, Volume2, VolumeX, Maximize, Timer,
  UtensilsCrossed, PackageCheck, ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";

type OrderItem = { name: string; quantity: number; price: number };
type Order = {
  id: string;
  customer_name: string;
  items: OrderItem[];
  total_amount: number;
  status: string;
  special_instructions: string | null;
  created_at: string;
  assigned_chef_id: string | null;
  order_type: string;
};

const statusConfig: Record<string, { label: string; icon: typeof Clock; color: string; bg: string; border: string }> = {
  pending: { label: "NEW", icon: Clock, color: "text-yellow-300", bg: "bg-yellow-500/20", border: "border-yellow-500/50" },
  confirmed: { label: "CONFIRMED", icon: Package, color: "text-blue-300", bg: "bg-blue-500/20", border: "border-blue-500/50" },
  preparing: { label: "COOKING", icon: ChefHat, color: "text-orange-300", bg: "bg-orange-500/20", border: "border-orange-500/50" },
  completed: { label: "READY", icon: CheckCircle2, color: "text-green-300", bg: "bg-green-500/20", border: "border-green-500/50" },
};

const getElapsedMinutes = (createdAt: string) => {
  return Math.floor((Date.now() - new Date(createdAt).getTime()) / 60000);
};

const KitchenDisplay = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [now, setNow] = useState(Date.now());

  const playNotificationSound = () => {
    if (!soundEnabled) return;
    try {
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = 800;
      gain.gain.value = 0.3;
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
      setTimeout(() => {
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.frequency.value = 1000;
        gain2.gain.value = 0.3;
        osc2.start();
        osc2.stop(ctx.currentTime + 0.2);
      }, 180);
    } catch {}
  };

  const fetchOrders = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("orders")
      .select("*")
      .in("status", ["pending", "confirmed", "preparing", "completed"])
      .order("created_at", { ascending: true });
    setOrders((data as unknown as Order[]) || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Update timer every 30s
  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(interval);
  }, []);

  // Realtime subscription
  useEffect(() => {
    const channel = supabase
      .channel("kitchen-orders-realtime")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "orders" },
        (payload) => {
          const newOrder = payload.new as unknown as Order;
          setOrders((prev) => [...prev, newOrder]);
          playNotificationSound();
        }
      )
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "orders" },
        (payload) => {
          const updated = payload.new as unknown as Order;
          if (updated.status === "cancelled") {
            setOrders((prev) => prev.filter((o) => o.id !== updated.id));
          } else {
            setOrders((prev) => prev.map((o) => (o.id === updated.id ? updated : o)));
          }
        }
      )
      .on(
        "postgres_changes",
        { event: "DELETE", schema: "public", table: "orders" },
        (payload) => {
          const deletedId = (payload.old as { id: string }).id;
          setOrders((prev) => prev.filter((o) => o.id !== deletedId));
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [soundEnabled]);

  const updateStatus = async (id: string, status: string) => {
    await supabase.from("orders").update({ status }).eq("id", id);
    setOrders((prev) =>
      status === "cancelled"
        ? prev.filter((o) => o.id !== id)
        : prev.map((o) => (o.id === id ? { ...o, status } : o))
    );
  };

  const nextStatus: Record<string, string> = {
    pending: "confirmed",
    confirmed: "preparing",
    preparing: "completed",
  };

  const activeOrders = orders.filter((o) => o.status !== "completed");
  const completedOrders = orders.filter((o) => o.status === "completed");

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  return (
    <div className="min-h-screen bg-[hsl(220,15%,8%)] text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[hsl(220,15%,10%)]/95 backdrop-blur-lg border-b border-white/10 px-4 py-3">
        <div className="flex items-center justify-between max-w-[1920px] mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-saffron/20 flex items-center justify-center">
              <Flame className="w-5 h-5 text-saffron" />
            </div>
            <div>
              <h1 className="font-display text-lg font-bold text-white">
                Kitchen Display
              </h1>
              <p className="text-white/40 font-body text-[11px]">
                {activeOrders.length} active · {completedOrders.length} ready
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/admin")}
              className="text-white/60 hover:text-white hover:bg-white/10"
            >
              <ArrowLeft className="w-4 h-4 mr-1" /> Admin
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="text-white/60 hover:text-white hover:bg-white/10"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleFullscreen}
              className="text-white/60 hover:text-white hover:bg-white/10"
            >
              <Maximize className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={fetchOrders}
              className="text-white/60 hover:text-white hover:bg-white/10"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </Button>
          </div>
        </div>
      </header>

      {/* Orders Grid */}
      <main className="p-4 max-w-[1920px] mx-auto">
        {loading && orders.length === 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-48 rounded-2xl bg-white/5 animate-pulse" />
            ))}
          </div>
        ) : activeOrders.length === 0 && completedOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-4">
              <ChefHat className="w-10 h-10 text-white/20" />
            </div>
            <p className="text-white/30 font-display text-xl">No active orders</p>
            <p className="text-white/15 font-body text-sm mt-1">New orders will appear here in real-time</p>
          </div>
        ) : (
          <>
            {/* Active Orders */}
            {activeOrders.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 mb-8">
                <AnimatePresence mode="popLayout">
                  {activeOrders.map((order) => {
                    const cfg = statusConfig[order.status] || statusConfig.pending;
                    const StatusIcon = cfg.icon;
                    const elapsed = getElapsedMinutes(order.created_at);
                    const isUrgent = elapsed > 15 && order.status !== "completed";
                    const next = nextStatus[order.status];

                    return (
                      <motion.div
                        key={order.id}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8, y: -20 }}
                        className={`rounded-2xl border-2 overflow-hidden flex flex-col ${cfg.border} ${
                          isUrgent ? "ring-2 ring-red-500/50 animate-pulse" : ""
                        } ${order.status === "pending" ? "bg-yellow-500/5" : "bg-white/[0.03]"}`}
                      >
                        {/* Card Header */}
                        <div className={`px-4 py-3 flex items-center justify-between ${cfg.bg}`}>
                          <div className="flex items-center gap-2">
                            <StatusIcon className={`w-4 h-4 ${cfg.color}`} />
                            <span className={`font-display text-xs font-bold tracking-wider ${cfg.color}`}>
                              {cfg.label}
                            </span>
                            {/* Order Type Badge */}
                            <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold font-display tracking-wide ${
                              order.order_type === "parcel"
                                ? "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                                : "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30"
                            }`}>
                              {order.order_type === "parcel" ? (
                                <><PackageCheck className="w-3 h-3" /> PARCEL</>
                              ) : (
                                <><UtensilsCrossed className="w-3 h-3" /> DINE-IN</>
                              )}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Timer className={`w-3 h-3 ${isUrgent ? "text-red-400" : "text-white/40"}`} />
                            <span className={`font-mono text-xs font-bold ${isUrgent ? "text-red-400" : "text-white/50"}`}>
                              {elapsed}m
                            </span>
                          </div>
                        </div>

                        {/* Order Info */}
                        <div className="p-4 flex-1 flex flex-col">
                          <div className="flex items-center justify-between mb-3">
                            <span className="font-mono text-[11px] text-white/30">
                              #{order.id.slice(0, 6).toUpperCase()}
                            </span>
                            <span className="font-display text-sm font-bold text-white/80 truncate ml-2">
                              {order.customer_name}
                            </span>
                          </div>

                          {/* Items */}
                          <div className="flex-1 space-y-1.5 mb-3">
                            {order.items.map((item, i) => (
                              <div key={i} className="flex items-start gap-2">
                                <span className="font-mono text-saffron font-bold text-sm min-w-[24px]">
                                  {item.quantity}×
                                </span>
                                <span className="text-white/80 font-body text-sm leading-tight">
                                  {item.name}
                                </span>
                              </div>
                            ))}
                          </div>

                          {/* Special instructions */}
                          {order.special_instructions && (
                            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg px-3 py-2 mb-3">
                              <p className="text-yellow-300/80 font-body text-[11px] italic">
                                ⚠ {order.special_instructions}
                              </p>
                            </div>
                          )}

                          {/* Action button */}
                          {next && (
                            <button
                              onClick={() => updateStatus(order.id, next)}
                              className={`w-full py-3 rounded-xl font-display text-sm font-bold tracking-wide transition-all active:scale-95 ${
                                order.status === "pending"
                                  ? "bg-blue-500 hover:bg-blue-400 text-white"
                                  : order.status === "confirmed"
                                  ? "bg-orange-500 hover:bg-orange-400 text-white"
                                  : "bg-green-500 hover:bg-green-400 text-white"
                              }`}
                            >
                              {order.status === "pending" && "ACCEPT"}
                              {order.status === "confirmed" && "START COOKING"}
                              {order.status === "preparing" && "MARK READY"}
                            </button>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}

            {/* Completed / Ready for pickup */}
            {completedOrders.length > 0 && (
              <>
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-px flex-1 bg-green-500/20" />
                  <span className="text-green-400/60 font-display text-xs font-bold tracking-widest uppercase">
                    Ready for Pickup ({completedOrders.length})
                  </span>
                  <div className="h-px flex-1 bg-green-500/20" />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                  <AnimatePresence mode="popLayout">
                    {completedOrders.map((order) => (
                      <motion.div
                        key={order.id}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="bg-green-500/10 border border-green-500/30 rounded-xl p-3 text-center"
                      >
                        <CheckCircle2 className="w-5 h-5 text-green-400 mx-auto mb-1" />
                        <p className="font-display text-sm font-bold text-green-300 truncate">
                          {order.customer_name}
                        </p>
                        <p className="font-mono text-[10px] text-green-400/50">
                          #{order.id.slice(0, 6).toUpperCase()}
                        </p>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default KitchenDisplay;
