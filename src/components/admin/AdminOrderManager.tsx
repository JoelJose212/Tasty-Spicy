import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  RefreshCw, Trash2, ChevronDown, Package, Clock,
  CheckCircle2, XCircle, ChefHat, UserCheck, Inbox,
} from "lucide-react";

type Chef = { id: string; name: string; role: string };
type Order = {
  id: string; customer_name: string; customer_email: string; customer_phone: string;
  items: { name: string; quantity: number; price: number }[];
  total_amount: number; status: string; special_instructions: string | null;
  created_at: string; assigned_chef_id: string | null;
};

const statusConfig: Record<string, { label: string; icon: typeof Package; color: string; bg: string }> = {
  pending: { label: "Pending", icon: Clock, color: "text-yellow-700", bg: "bg-yellow-500/10 border-yellow-200" },
  confirmed: { label: "Confirmed", icon: Package, color: "text-blue-700", bg: "bg-blue-500/10 border-blue-200" },
  preparing: { label: "Preparing", icon: ChefHat, color: "text-orange-700", bg: "bg-orange-500/10 border-orange-200" },
  completed: { label: "Completed", icon: CheckCircle2, color: "text-green-700", bg: "bg-green-500/10 border-green-200" },
  cancelled: { label: "Cancelled", icon: XCircle, color: "text-red-600", bg: "bg-red-500/10 border-red-200" },
};
const allStatuses = ["pending", "confirmed", "preparing", "completed", "cancelled"];

const AdminOrderManager = () => {
  const { toast } = useToast();
  const [orders, setOrders] = useState<Order[]>([]);
  const [chefs, setChefs] = useState<Chef[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const fetchData = async () => {
    setLoading(true);
    const [{ data: ordersData }, { data: chefsData }] = await Promise.all([
      supabase.from("orders").select("*").order("created_at", { ascending: false }),
      supabase.from("chefs").select("id, name, role").eq("is_active", true),
    ]);
    setOrders((ordersData as unknown as Order[]) || []);
    setChefs((chefsData as unknown as Chef[]) || []);
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, []);

  // Real-time subscription for new/updated/deleted orders
  useEffect(() => {
    const channel = supabase
      .channel("admin-orders-realtime")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "orders" },
        (payload) => {
          const newOrder = payload.new as unknown as Order;
          setOrders((prev) => [newOrder, ...prev]);
          toast({
            title: "🔔 New Order!",
            description: `${newOrder.customer_name} placed an order for ₹${newOrder.total_amount}`,
          });
          // Play notification sound
          try { new Audio("data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgir+8o3dOMj1qkLu3nWxGMDhejbizl2M+LDRXhq+xkl04KDBRf6msjE8yJSpMd6Snf0UkHyNFbJuYbTgWEw4OPFiIeTAQCgcKK0V1hIFsQx0YMUp+g4d0SB8acot+g4Z0Rx4YcIl6gIR0Rh0WbId2gIFySRkUa4NzfntzQRYTYH5vbnNBFhJefW1tcEEWEl59bW1wQQ==").play(); } catch {}
        }
      )
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "orders" },
        (payload) => {
          const updated = payload.new as unknown as Order;
          setOrders((prev) => prev.map((o) => o.id === updated.id ? updated : o));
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

    return () => { supabase.removeChannel(channel); };
  }, [toast]);

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase.from("orders").update({ status }).eq("id", id);
    if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
    setOrders((prev) => prev.map((o) => o.id === id ? { ...o, status } : o));
    toast({ title: `Order marked as ${status}` });
  };

  const assignChef = async (orderId: string, chefId: string) => {
    const { error } = await supabase.from("orders").update({ assigned_chef_id: chefId }).eq("id", orderId);
    if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
    setOrders((prev) => prev.map((o) => o.id === orderId ? { ...o, assigned_chef_id: chefId } : o));
    const chef = chefs.find((c) => c.id === chefId);
    toast({ title: `Assigned to ${chef?.name}` });
  };

  const deleteOrder = async (id: string) => {
    const { error } = await supabase.from("orders").delete().eq("id", id);
    if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
    setOrders((prev) => prev.filter((o) => o.id !== id));
    toast({ title: "Order deleted" });
  };

  const filtered = filterStatus === "all" ? orders : orders.filter((o) => o.status === filterStatus);

  return (
    <div>
      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-6">
        {allStatuses.map((s, i) => {
          const cfg = statusConfig[s];
          const count = orders.filter((o) => o.status === s).length;
          const isActive = filterStatus === s;
          return (
            <motion.button
              key={s}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setFilterStatus(isActive ? "all" : s)}
              className={`p-4 rounded-xl border transition-all duration-200 group ${
                isActive
                  ? `${cfg.bg} ring-2 ring-saffron shadow-sm`
                  : "bg-card border-border/50 hover:shadow-warm"
              }`}
            >
              <cfg.icon className={`w-4 h-4 mb-2 ${isActive ? cfg.color : "text-muted-foreground"} group-hover:scale-110 transition-transform`} />
              <p className="font-display text-xl font-bold text-foreground">{count}</p>
              <p className="text-muted-foreground font-body text-[10px]">{cfg.label}</p>
            </motion.button>
          );
        })}
      </div>

      {/* Active filter + refresh */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          {filterStatus !== "all" && (
            <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2">
              <Badge variant="outline" className="capitalize font-body">{filterStatus}</Badge>
              <button onClick={() => setFilterStatus("all")} className="text-saffron text-xs font-body hover:underline">Clear filter</button>
            </motion.div>
          )}
        </div>
        <Button variant="outline" size="sm" onClick={fetchData} className="text-xs">
          <RefreshCw className={`w-3 h-3 mr-1 ${loading ? "animate-spin" : ""}`} /> Refresh
        </Button>
      </div>

      {/* Orders List */}
      {loading ? (
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-32 rounded-xl bg-muted animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-3">
            <Inbox className="w-8 h-8 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground font-body text-sm">No orders found</p>
        </motion.div>
      ) : (
        <AnimatePresence mode="popLayout">
          <div className="space-y-3">
            {filtered.map((order, i) => {
              const cfg = statusConfig[order.status] || statusConfig.pending;
              const StatusIcon = cfg.icon;
              const assignedChef = chefs.find((c) => c.id === order.assigned_chef_id);
              return (
                <motion.div
                  key={order.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.03 }}
                  className="bg-card rounded-xl border border-border/50 p-5 hover:shadow-warm transition-shadow duration-300 group"
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-3 flex-wrap">
                        <span className="font-mono text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-md">#{order.id.slice(0, 8)}</span>
                        <Badge variant="outline" className={`${cfg.bg} border ${cfg.color} text-[10px]`}>
                          <StatusIcon className="w-3 h-3 mr-1" />{cfg.label}
                        </Badge>
                        {assignedChef && (
                          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30 text-[10px]">
                            <UserCheck className="w-3 h-3 mr-1" />{assignedChef.name}
                          </Badge>
                        )}
                        <span className="text-muted-foreground font-body text-[10px] ml-auto">
                          {new Date(order.created_at).toLocaleString()}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <p className="text-[10px] text-muted-foreground font-body mb-1 uppercase tracking-wider">Customer</p>
                          <p className="font-display font-semibold text-foreground text-sm">{order.customer_name}</p>
                          <p className="text-muted-foreground font-body text-[11px]">{order.customer_email}</p>
                          <p className="text-muted-foreground font-body text-[11px]">{order.customer_phone}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-muted-foreground font-body mb-1 uppercase tracking-wider">Items</p>
                          {order.items.map((item, i) => (
                            <p key={i} className="text-foreground font-body text-[11px]">
                              <span className="text-saffron font-semibold">{item.quantity}×</span> {item.name}
                              <span className="text-muted-foreground ml-1">₹{item.price * item.quantity}</span>
                            </p>
                          ))}
                        </div>
                        <div>
                          <p className="text-[10px] text-muted-foreground font-body mb-1 uppercase tracking-wider">Total</p>
                          <p className="font-display text-xl font-bold text-saffron">₹{order.total_amount}</p>
                          {order.special_instructions && (
                            <p className="text-muted-foreground font-body text-[11px] italic mt-2 bg-muted/50 rounded-lg px-2 py-1.5">
                              "{order.special_instructions}"
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0 md:flex-col md:items-end">
                      <Select value={order.assigned_chef_id || ""} onValueChange={(v) => assignChef(order.id, v)}>
                        <SelectTrigger className="w-36 h-8 text-xs rounded-lg">
                          <SelectValue placeholder="Assign Chef" />
                        </SelectTrigger>
                        <SelectContent>
                          {chefs.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="outline" size="sm" className="h-8 text-xs rounded-lg">
                            Status <ChevronDown className="w-3 h-3 ml-1" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          {allStatuses.map((s) => (
                            <DropdownMenuItem key={s} onClick={() => updateStatus(order.id, s)} disabled={order.status === s} className="capitalize">{s}</DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10 rounded-lg">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete order?</AlertDialogTitle>
                            <AlertDialogDescription>This will permanently delete order #{order.id.slice(0, 8)}.</AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => deleteOrder(order.id)} className="bg-destructive text-destructive-foreground">Delete</AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </AnimatePresence>
      )}
    </div>
  );
};

export default AdminOrderManager;
