import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { TrendingUp, ShoppingBag, DollarSign, Utensils } from "lucide-react";

type Order = {
  id: string; total_amount: number; status: string; created_at: string;
  items: { name: string; quantity: number; price: number }[];
};

const AdminAnalytics = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase.from("orders").select("*").order("created_at", { ascending: false });
      setOrders((data as unknown as Order[]) || []);
      setLoading(false);
    };
    fetch();
  }, []);

  if (loading) return <div className="py-10 text-center text-muted-foreground">Loading analytics...</div>;

  const totalRevenue = orders.filter((o) => o.status !== "cancelled").reduce((s, o) => s + o.total_amount, 0);
  const totalOrders = orders.length;
  const completedOrders = orders.filter((o) => o.status === "completed").length;
  const avgOrderValue = totalOrders > 0 ? totalRevenue / orders.filter((o) => o.status !== "cancelled").length : 0;

  // Popular dishes
  const dishCount: Record<string, { count: number; revenue: number }> = {};
  orders.filter((o) => o.status !== "cancelled").forEach((o) => {
    o.items.forEach((item) => {
      if (!dishCount[item.name]) dishCount[item.name] = { count: 0, revenue: 0 };
      dishCount[item.name].count += item.quantity;
      dishCount[item.name].revenue += item.price * item.quantity;
    });
  });
  const topDishes = Object.entries(dishCount)
    .sort((a, b) => b[1].count - a[1].count)
    .slice(0, 10);

  // Recent orders by day (last 7 days)
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d.toISOString().slice(0, 10);
  }).reverse();

  const ordersByDay = last7.map((date) => ({
    date,
    count: orders.filter((o) => o.created_at.slice(0, 10) === date).length,
    revenue: orders.filter((o) => o.created_at.slice(0, 10) === date && o.status !== "cancelled")
      .reduce((s, o) => s + o.total_amount, 0),
  }));

  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Revenue", value: `₹${totalRevenue.toLocaleString()}`, icon: DollarSign },
          { label: "Total Orders", value: totalOrders.toString(), icon: ShoppingBag },
          { label: "Completed", value: completedOrders.toString(), icon: TrendingUp },
          { label: "Avg Order Value", value: `₹${Math.round(avgOrderValue)}`, icon: Utensils },
        ].map((kpi) => (
          <div key={kpi.label} className="p-5 rounded-lg border border-border/50 bg-card">
            <kpi.icon className="w-5 h-5 text-saffron mb-2" />
            <p className="font-display text-2xl font-bold text-foreground">{kpi.value}</p>
            <p className="text-muted-foreground font-body text-xs">{kpi.label}</p>
          </div>
        ))}
      </div>

      {/* Simple bar chart for last 7 days */}
      <div className="bg-card rounded-lg border border-border/50 p-6">
        <h3 className="font-display text-lg font-semibold text-foreground mb-4">Last 7 Days</h3>
        <div className="flex items-end gap-2 h-40">
          {ordersByDay.map((day) => {
            const maxRevenue = Math.max(...ordersByDay.map((d) => d.revenue), 1);
            const height = (day.revenue / maxRevenue) * 100;
            return (
              <div key={day.date} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[10px] font-body text-foreground font-semibold">{day.count}</span>
                <div className="w-full rounded-t bg-saffron/80 transition-all" style={{ height: `${Math.max(height, 4)}%` }} />
                <span className="text-[9px] font-body text-muted-foreground">
                  {new Date(day.date).toLocaleDateString("en", { weekday: "short" })}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Top Dishes */}
      <div className="bg-card rounded-lg border border-border/50 p-6">
        <h3 className="font-display text-lg font-semibold text-foreground mb-4">Top Dishes</h3>
        {topDishes.length === 0 ? (
          <p className="text-muted-foreground font-body text-sm">No order data yet</p>
        ) : (
          <div className="space-y-3">
            {topDishes.map(([name, data], i) => {
              const maxCount = topDishes[0][1].count;
              return (
                <div key={name} className="flex items-center gap-3">
                  <span className="w-6 text-right font-display font-bold text-muted-foreground text-sm">{i + 1}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-body text-sm text-foreground">{name}</span>
                      <span className="font-body text-xs text-muted-foreground">{data.count} sold · ₹{data.revenue.toLocaleString()}</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-saffron rounded-full" style={{ width: `${(data.count / maxCount) * 100}%` }} />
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

export default AdminAnalytics;
