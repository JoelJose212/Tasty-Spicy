import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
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
  LogOut, RefreshCw, Trash2, ChevronDown, Package, Clock,
  CheckCircle2, XCircle, ChefHat, UserCheck,
} from "lucide-react";

type Chef = { id: string; name: string; role: string };
type Order = {
  id: string; customer_name: string; customer_email: string; customer_phone: string;
  items: { name: string; quantity: number; price: number }[];
  total_amount: number; status: string; special_instructions: string | null;
  created_at: string; assigned_chef_id: string | null;
};

const statusConfig: Record<string, { label: string; icon: typeof Package; color: string }> = {
  pending: { label: "Pending", icon: Clock, color: "bg-yellow-500/15 text-yellow-700 border-yellow-300" },
  confirmed: { label: "Confirmed", icon: Package, color: "bg-blue-500/15 text-blue-700 border-blue-300" },
  preparing: { label: "Preparing", icon: ChefHat, color: "bg-orange-500/15 text-orange-700 border-orange-300" },
  completed: { label: "Completed", icon: CheckCircle2, color: "bg-green-500/15 text-green-700 border-green-300" },
  cancelled: { label: "Cancelled", icon: XCircle, color: "bg-red-500/15 text-red-700 border-red-300" },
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
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <h3 className="font-display text-lg font-semibold text-foreground">Orders</h3>
          <Button variant="outline" size="sm" onClick={fetchData}><RefreshCw className="w-3 h-3 mr-1" /> Refresh</Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
        {allStatuses.map((s) => {
          const cfg = statusConfig[s];
          const count = orders.filter((o) => o.status === s).length;
          return (
            <button key={s} onClick={() => setFilterStatus(filterStatus === s ? "all" : s)}
              className={`p-3 rounded-lg border bg-card transition-all ${filterStatus === s ? "ring-2 ring-saffron" : ""}`}>
              <cfg.icon className="w-4 h-4 text-saffron mb-1" />
              <p className="font-display text-xl font-bold text-foreground">{count}</p>
              <p className="text-muted-foreground font-body text-[10px]">{cfg.label}</p>
            </button>
          );
        })}
      </div>

      {filterStatus !== "all" && (
        <div className="flex items-center gap-2 mb-4">
          <span className="text-muted-foreground font-body text-sm">Showing: <span className="capitalize font-semibold text-foreground">{filterStatus}</span></span>
          <button onClick={() => setFilterStatus("all")} className="text-saffron text-sm font-body">Clear</button>
        </div>
      )}

      {loading ? (
        <div className="text-center py-10"><div className="animate-spin w-6 h-6 border-4 border-saffron border-t-transparent rounded-full mx-auto" /></div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-10"><Package className="w-10 h-10 text-muted-foreground mx-auto mb-2" /><p className="text-muted-foreground font-body">No orders</p></div>
      ) : (
        <div className="space-y-3">
          {filtered.map((order) => {
            const cfg = statusConfig[order.status] || statusConfig.pending;
            const StatusIcon = cfg.icon;
            const assignedChef = chefs.find((c) => c.id === order.assigned_chef_id);
            return (
              <div key={order.id} className="bg-card rounded-lg border border-border/50 p-5">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="font-mono text-xs text-muted-foreground">#{order.id.slice(0, 8)}</span>
                      <Badge variant="outline" className={`${cfg.color} border text-[10px]`}>
                        <StatusIcon className="w-3 h-3 mr-1" />{cfg.label}
                      </Badge>
                      {assignedChef && (
                        <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30 text-[10px]">
                          <UserCheck className="w-3 h-3 mr-1" />{assignedChef.name}
                        </Badge>
                      )}
                      <span className="text-muted-foreground font-body text-[10px]">{new Date(order.created_at).toLocaleString()}</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div>
                        <p className="text-[10px] text-muted-foreground font-body mb-0.5">Customer</p>
                        <p className="font-display font-semibold text-foreground text-sm">{order.customer_name}</p>
                        <p className="text-muted-foreground font-body text-[10px]">{order.customer_email}</p>
                        <p className="text-muted-foreground font-body text-[10px]">{order.customer_phone}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-muted-foreground font-body mb-0.5">Items</p>
                        {order.items.map((item, i) => (
                          <p key={i} className="text-foreground font-body text-[10px]">{item.quantity}× {item.name} <span className="text-muted-foreground">₹{item.price * item.quantity}</span></p>
                        ))}
                      </div>
                      <div>
                        <p className="text-[10px] text-muted-foreground font-body mb-0.5">Total</p>
                        <p className="font-display text-lg font-bold text-saffron">₹{order.total_amount}</p>
                        {order.special_instructions && <p className="text-muted-foreground font-body text-[10px] italic mt-1">"{order.special_instructions}"</p>}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {/* Assign Chef */}
                    <Select value={order.assigned_chef_id || ""} onValueChange={(v) => assignChef(order.id, v)}>
                      <SelectTrigger className="w-36 h-8 text-xs">
                        <SelectValue placeholder="Assign Chef" />
                      </SelectTrigger>
                      <SelectContent>
                        {chefs.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    {/* Status */}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm" className="h-8 text-xs">Status <ChevronDown className="w-3 h-3 ml-1" /></Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        {allStatuses.map((s) => (
                          <DropdownMenuItem key={s} onClick={() => updateStatus(order.id, s)} disabled={order.status === s} className="capitalize">{s}</DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                    {/* Delete */}
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10"><Trash2 className="w-4 h-4" /></Button>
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
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AdminOrderManager;
