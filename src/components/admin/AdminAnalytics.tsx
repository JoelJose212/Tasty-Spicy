import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { motion } from "framer-motion";
import { TrendingUp, ShoppingBag, DollarSign, Utensils, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from "recharts";

type Order = {
  id: string; total_amount: number; status: string; created_at: string;
  items: { name: string; quantity: number; price: number }[];
};

const CHART_COLORS = [
  "hsl(38, 90%, 55%)", "hsl(25, 80%, 28%)", "hsl(42, 80%, 50%)",
  "hsl(45, 85%, 60%)", "hsl(5, 70%, 45%)", "hsl(20, 30%, 22%)",
];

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

  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-28 rounded-xl bg-muted animate-pulse" />
        ))}
      </div>
    );
  }

  const totalRevenue = orders.filter((o) => o.status !== "cancelled").reduce((s, o) => s + o.total_amount, 0);
  const totalOrders = orders.length;
  const completedOrders = orders.filter((o) => o.status === "completed").length;
  const cancelledOrders = orders.filter((o) => o.status === "cancelled").length;
  const activeOrders = orders.filter((o) => !["completed", "cancelled"].includes(o.status)).length;
  const nonCancelled = orders.filter((o) => o.status !== "cancelled");
  const avgOrderValue = nonCancelled.length > 0 ? totalRevenue / nonCancelled.length : 0;

  // Popular dishes
  const dishCount: Record<string, { count: number; revenue: number }> = {};
  nonCancelled.forEach((o) => {
    o.items.forEach((item) => {
      if (!dishCount[item.name]) dishCount[item.name] = { count: 0, revenue: 0 };
      dishCount[item.name].count += item.quantity;
      dishCount[item.name].revenue += item.price * item.quantity;
    });
  });
  const topDishes = Object.entries(dishCount).sort((a, b) => b[1].count - a[1].count).slice(0, 8);

  // Last 7 days data
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i));
    return d.toISOString().slice(0, 10);
  });

  const chartData = last7.map((date) => ({
    date,
    label: new Date(date).toLocaleDateString("en", { weekday: "short" }),
    orders: orders.filter((o) => o.created_at.slice(0, 10) === date).length,
    revenue: nonCancelled.filter((o) => o.created_at.slice(0, 10) === date).reduce((s, o) => s + o.total_amount, 0),
  }));

  // Status distribution for pie chart
  const statusData = [
    { name: "Completed", value: completedOrders, color: "hsl(142, 60%, 45%)" },
    { name: "Active", value: activeOrders, color: "hsl(38, 90%, 55%)" },
    { name: "Cancelled", value: cancelledOrders, color: "hsl(0, 70%, 55%)" },
  ].filter((d) => d.value > 0);

  const kpis = [
    { label: "Total Revenue", value: `₹${totalRevenue.toLocaleString()}`, icon: DollarSign, trend: "+12%", up: true, color: "bg-saffron/10 text-saffron" },
    { label: "Total Orders", value: totalOrders.toString(), icon: ShoppingBag, trend: `${activeOrders} active`, up: true, color: "bg-primary/10 text-primary" },
    { label: "Completed", value: completedOrders.toString(), icon: TrendingUp, trend: `${totalOrders > 0 ? Math.round((completedOrders / totalOrders) * 100) : 0}% rate`, up: true, color: "bg-green-500/10 text-green-600" },
    { label: "Avg Order", value: `₹${Math.round(avgOrderValue)}`, icon: Utensils, trend: "per order", up: true, color: "bg-turmeric/10 text-turmeric" },
  ];

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="p-5 rounded-xl border border-border/50 bg-card hover:shadow-warm transition-shadow duration-300 group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`p-2.5 rounded-lg ${kpi.color} transition-transform duration-200 group-hover:scale-110`}>
                <kpi.icon className="w-4 h-4" />
              </div>
              <span className="flex items-center gap-0.5 text-[11px] font-body text-muted-foreground">
                {kpi.trend}
              </span>
            </div>
            <p className="font-display text-2xl font-bold text-foreground">{kpi.value}</p>
            <p className="text-muted-foreground font-body text-xs mt-0.5">{kpi.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 bg-card rounded-xl border border-border/50 p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-display text-base font-semibold text-foreground">Revenue Trend</h3>
              <p className="text-muted-foreground font-body text-xs">Last 7 days</p>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(38, 90%, 55%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(38, 90%, 55%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(30, 20%, 85%)" />
                <XAxis dataKey="label" tick={{ fontSize: 11, fontFamily: "Lora" }} stroke="hsl(20, 10%, 45%)" />
                <YAxis tick={{ fontSize: 11, fontFamily: "Lora" }} stroke="hsl(20, 10%, 45%)" tickFormatter={(v) => `₹${v}`} />
                <Tooltip
                  contentStyle={{
                    background: "hsl(30, 30%, 98%)",
                    border: "1px solid hsl(30, 20%, 85%)",
                    borderRadius: 12,
                    fontFamily: "Lora",
                    fontSize: 12,
                  }}
                  formatter={(value: number) => [`₹${value.toLocaleString()}`, "Revenue"]}
                />
                <Area type="monotone" dataKey="revenue" stroke="hsl(38, 90%, 55%)" strokeWidth={2.5} fill="url(#revenueGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Order Status Pie */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-card rounded-xl border border-border/50 p-6"
        >
          <h3 className="font-display text-base font-semibold text-foreground mb-2">Order Status</h3>
          <p className="text-muted-foreground font-body text-xs mb-4">Distribution overview</p>
          {statusData.length > 0 ? (
            <>
              <div className="h-44 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={70}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {statusData.map((entry, i) => (
                        <Cell key={i} fill={entry.color} stroke="transparent" />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        background: "hsl(30, 30%, 98%)",
                        border: "1px solid hsl(30, 20%, 85%)",
                        borderRadius: 12,
                        fontFamily: "Lora",
                        fontSize: 12,
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2 mt-2">
                {statusData.map((s) => (
                  <div key={s.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />
                      <span className="font-body text-xs text-foreground">{s.name}</span>
                    </div>
                    <span className="font-display text-sm font-bold text-foreground">{s.value}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="text-muted-foreground font-body text-sm text-center py-8">No data yet</p>
          )}
        </motion.div>
      </div>

      {/* Orders Bar + Top Dishes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Orders per day bar chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-card rounded-xl border border-border/50 p-6"
        >
          <h3 className="font-display text-base font-semibold text-foreground mb-1">Daily Orders</h3>
          <p className="text-muted-foreground font-body text-xs mb-6">Orders placed per day</p>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(30, 20%, 85%)" />
                <XAxis dataKey="label" tick={{ fontSize: 11, fontFamily: "Lora" }} stroke="hsl(20, 10%, 45%)" />
                <YAxis tick={{ fontSize: 11, fontFamily: "Lora" }} stroke="hsl(20, 10%, 45%)" allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    background: "hsl(30, 30%, 98%)",
                    border: "1px solid hsl(30, 20%, 85%)",
                    borderRadius: 12,
                    fontFamily: "Lora",
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="orders" fill="hsl(25, 80%, 28%)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Top Dishes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-card rounded-xl border border-border/50 p-6"
        >
          <h3 className="font-display text-base font-semibold text-foreground mb-1">Top Dishes</h3>
          <p className="text-muted-foreground font-body text-xs mb-4">Most popular items</p>
          {topDishes.length === 0 ? (
            <p className="text-muted-foreground font-body text-sm text-center py-8">No order data yet</p>
          ) : (
            <div className="space-y-3">
              {topDishes.map(([name, data], i) => {
                const maxCount = topDishes[0][1].count;
                return (
                  <motion.div
                    key={name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + i * 0.05 }}
                    className="flex items-center gap-3 group"
                  >
                    <span className="w-6 h-6 rounded-full bg-saffron/10 flex items-center justify-center font-display font-bold text-saffron text-xs flex-shrink-0">
                      {i + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-body text-sm text-foreground truncate">{name}</span>
                        <span className="font-body text-[11px] text-muted-foreground flex-shrink-0 ml-2">
                          {data.count} sold · ₹{data.revenue.toLocaleString()}
                        </span>
                      </div>
                      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(data.count / maxCount) * 100}%` }}
                          transition={{ delay: 0.8 + i * 0.05, duration: 0.5 }}
                          className="h-full rounded-full"
                          style={{ background: CHART_COLORS[i % CHART_COLORS.length] }}
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default AdminAnalytics;
