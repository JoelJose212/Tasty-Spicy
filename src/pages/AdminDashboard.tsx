import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  LogOut,
  RefreshCw,
  Trash2,
  ChevronDown,
  Package,
  Clock,
  CheckCircle2,
  XCircle,
  ChefHat,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

type Order = {
  id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  items: { name: string; quantity: number; price: number }[];
  total_amount: number;
  status: string;
  special_instructions: string | null;
  created_at: string;
};

const statusConfig: Record<string, { label: string; icon: typeof Package; color: string }> = {
  pending: { label: "Pending", icon: Clock, color: "bg-yellow-500/15 text-yellow-700 border-yellow-300" },
  confirmed: { label: "Confirmed", icon: Package, color: "bg-blue-500/15 text-blue-700 border-blue-300" },
  preparing: { label: "Preparing", icon: ChefHat, color: "bg-orange-500/15 text-orange-700 border-orange-300" },
  completed: { label: "Completed", icon: CheckCircle2, color: "bg-green-500/15 text-green-700 border-green-300" },
  cancelled: { label: "Cancelled", icon: XCircle, color: "bg-red-500/15 text-red-700 border-red-300" },
};

const allStatuses = ["pending", "confirmed", "preparing", "completed", "cancelled"];

const AdminDashboard = () => {
  const { user, isAdmin, loading: authLoading, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>("all");

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/login");
    }
  }, [authLoading, user, navigate]);

  useEffect(() => {
    if (!authLoading && user && !isAdmin) {
      toast({ title: "Access denied", description: "You don't have admin privileges.", variant: "destructive" });
      navigate("/");
    }
  }, [authLoading, user, isAdmin, navigate, toast]);

  const fetchOrders = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      setOrders((data as unknown as Order[]) || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (isAdmin) fetchOrders();
  }, [isAdmin]);

  const updateStatus = async (orderId: string, newStatus: string) => {
    const { error } = await supabase
      .from("orders")
      .update({ status: newStatus })
      .eq("id", orderId);
    if (error) {
      toast({ title: "Update failed", description: error.message, variant: "destructive" });
    } else {
      setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o)));
      toast({ title: "Status updated", description: `Order marked as ${newStatus}` });
    }
  };

  const deleteOrder = async (orderId: string) => {
    const { error } = await supabase.from("orders").delete().eq("id", orderId);
    if (error) {
      toast({ title: "Delete failed", description: error.message, variant: "destructive" });
    } else {
      setOrders((prev) => prev.filter((o) => o.id !== orderId));
      toast({ title: "Order deleted" });
    }
  };

  const filteredOrders = filterStatus === "all" ? orders : orders.filter((o) => o.status === filterStatus);

  if (authLoading || (!isAdmin && user)) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-saffron border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-warm-brown border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold text-cream">
              Spice <span className="text-gradient-gold italic">Garden</span>
            </h1>
            <p className="text-cream/50 font-body text-xs">Admin Dashboard</p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={fetchOrders}
              className="border-cream/20 text-cream hover:bg-cream/10"
            >
              <RefreshCw className="w-4 h-4 mr-1" /> Refresh
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={async () => { await signOut(); navigate("/login"); }}
              className="text-cream/70 hover:text-cream hover:bg-cream/10"
            >
              <LogOut className="w-4 h-4 mr-1" /> Sign Out
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {allStatuses.map((s) => {
            const cfg = statusConfig[s];
            const count = orders.filter((o) => o.status === s).length;
            return (
              <button
                key={s}
                onClick={() => setFilterStatus(filterStatus === s ? "all" : s)}
                className={`p-4 rounded-lg border transition-all ${
                  filterStatus === s ? "ring-2 ring-saffron shadow-warm" : ""
                } bg-card`}
              >
                <cfg.icon className="w-5 h-5 text-saffron mb-2" />
                <p className="font-display text-2xl font-bold text-foreground">{count}</p>
                <p className="text-muted-foreground font-body text-xs">{cfg.label}</p>
              </button>
            );
          })}
        </div>

        {/* Filter indicator */}
        {filterStatus !== "all" && (
          <div className="flex items-center gap-2 mb-4">
            <span className="text-muted-foreground font-body text-sm">
              Showing: <span className="text-foreground font-semibold capitalize">{filterStatus}</span>
            </span>
            <button onClick={() => setFilterStatus("all")} className="text-saffron hover:text-gold text-sm font-body">
              Clear filter
            </button>
          </div>
        )}

        {/* Orders */}
        {loading ? (
          <div className="text-center py-20">
            <div className="animate-spin w-8 h-8 border-4 border-saffron border-t-transparent rounded-full mx-auto" />
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="text-center py-20">
            <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="font-display text-xl text-muted-foreground">No orders found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => {
              const cfg = statusConfig[order.status] || statusConfig.pending;
              const StatusIcon = cfg.icon;
              return (
                <div
                  key={order.id}
                  className="bg-card rounded-lg border border-border/50 p-6 shadow-sm hover:shadow-warm transition-shadow"
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-3 flex-wrap">
                        <span className="font-mono text-xs text-muted-foreground">
                          #{order.id.slice(0, 8)}
                        </span>
                        <Badge variant="outline" className={`${cfg.color} border text-xs`}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {cfg.label}
                        </Badge>
                        <span className="text-muted-foreground font-body text-xs">
                          {new Date(order.created_at).toLocaleString()}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div>
                          <p className="text-xs text-muted-foreground font-body mb-1">Customer</p>
                          <p className="font-display font-semibold text-foreground text-sm">{order.customer_name}</p>
                          <p className="text-muted-foreground font-body text-xs">{order.customer_email}</p>
                          <p className="text-muted-foreground font-body text-xs">{order.customer_phone}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground font-body mb-1">Items</p>
                          <div className="space-y-0.5">
                            {order.items.map((item, i) => (
                              <p key={i} className="text-foreground font-body text-xs">
                                {item.quantity}× {item.name}{" "}
                                <span className="text-muted-foreground">₹{item.price * item.quantity}</span>
                              </p>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground font-body mb-1">Total</p>
                          <p className="font-display text-xl font-bold text-saffron">₹{order.total_amount}</p>
                          {order.special_instructions && (
                            <p className="text-muted-foreground font-body text-xs mt-2 italic">
                              "{order.special_instructions}"
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="outline" size="sm">
                            Status <ChevronDown className="w-3 h-3 ml-1" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          {allStatuses.map((s) => (
                            <DropdownMenuItem
                              key={s}
                              onClick={() => updateStatus(order.id, s)}
                              className="capitalize"
                              disabled={order.status === s}
                            >
                              {s}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>

                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete order?</AlertDialogTitle>
                            <AlertDialogDescription>
                              This will permanently delete order #{order.id.slice(0, 8)} from {order.customer_name}. This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => deleteOrder(order.id)} className="bg-destructive text-destructive-foreground">
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
