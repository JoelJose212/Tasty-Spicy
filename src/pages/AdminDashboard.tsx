import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import {
  LogOut, UtensilsCrossed, ShoppingBag, ChefHat, BarChart3,
  Menu, X, Home, Bell, Settings, Monitor,
} from "lucide-react";
import AdminMenuManager from "@/components/admin/AdminMenuManager";
import AdminOrderManager from "@/components/admin/AdminOrderManager";
import AdminChefManager from "@/components/admin/AdminChefManager";
import AdminAnalytics from "@/components/admin/AdminAnalytics";

const navItems = [
  { id: "orders", label: "Orders", icon: ShoppingBag, description: "Manage incoming orders" },
  { id: "menu", label: "Menu", icon: UtensilsCrossed, description: "Edit dishes & categories" },
  { id: "chefs", label: "Chefs", icon: ChefHat, description: "Team management" },
  { id: "analytics", label: "Analytics", icon: BarChart3, description: "Business insights" },
];

const getGreeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "Good Morning";
  if (h < 17) return "Good Afternoon";
  return "Good Evening";
};

const AdminDashboard = () => {
  const { user, isAdmin, loading: authLoading, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("orders");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [unreadOrders, setUnreadOrders] = useState(0);

  // Subscribe to new orders for bell notification
  useEffect(() => {
    const channel = supabase
      .channel("admin-bell-notifications")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "orders" },
        () => {
          if (activeTab !== "orders") {
            setUnreadOrders((prev) => prev + 1);
          }
        }
      )
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [activeTab]);

  const goToOrders = useCallback(() => {
    setActiveTab("orders");
    setUnreadOrders(0);
  }, []);

  useEffect(() => {
    if (!authLoading && !user) navigate("/login");
  }, [authLoading, user, navigate]);

  useEffect(() => {
    if (!authLoading && user && !isAdmin) {
      toast({ title: "Access denied", description: "You don't have admin privileges.", variant: "destructive" });
      navigate("/");
    }
  }, [authLoading, user, isAdmin, navigate, toast]);

  if (authLoading) {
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

  if (!user || !isAdmin) return null;

  const activeNav = navItems.find((n) => n.id === activeTab)!;

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-card border-r border-border/50 sticky top-0 h-screen">
        <div className="p-6 border-b border-border/50">
          <h1 className="font-display text-xl font-bold text-foreground">
            Spice <span className="text-gradient-gold italic">Garden</span>
          </h1>
          <p className="text-muted-foreground font-body text-[11px] mt-0.5">Admin Dashboard</p>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { setActiveTab(item.id); if (item.id === "orders") setUnreadOrders(0); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200 group relative overflow-hidden ${
                  isActive
                    ? "bg-saffron/10 text-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute left-0 top-0 bottom-0 w-1 bg-saffron rounded-r-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <item.icon className={`w-5 h-5 transition-colors ${isActive ? "text-saffron" : "group-hover:text-saffron"}`} />
                <div>
                  <p className="font-display text-sm font-semibold">{item.label}</p>
                  <p className="text-[10px] font-body opacity-60">{item.description}</p>
                </div>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border/50">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-saffron/20 flex items-center justify-center">
              <span className="text-saffron font-display font-bold text-sm">
                {user.email?.[0]?.toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-display font-semibold text-foreground truncate">{user.email}</p>
              <p className="text-[10px] font-body text-muted-foreground">Administrator</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={async () => { await signOut(); navigate("/login"); }}
            className="w-full justify-start text-muted-foreground hover:text-destructive hover:bg-destructive/5 text-xs"
          >
            <LogOut className="w-3.5 h-3.5 mr-2" /> Sign Out
          </Button>
        </div>
      </aside>

      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-foreground/30 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed inset-y-0 left-0 w-64 bg-card border-r border-border/50 z-50 lg:hidden flex flex-col"
            >
              <div className="p-6 border-b border-border/50 flex items-center justify-between">
                <div>
                  <h1 className="font-display text-xl font-bold text-foreground">
                    Spice <span className="text-gradient-gold italic">Garden</span>
                  </h1>
                  <p className="text-muted-foreground font-body text-[11px]">Admin Dashboard</p>
                </div>
                <button onClick={() => setSidebarOpen(false)} className="p-1.5 rounded-lg hover:bg-muted">
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
              <nav className="flex-1 p-3 space-y-1">
                {navItems.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${
                        isActive ? "bg-saffron/10 text-foreground" : "text-muted-foreground hover:bg-muted/60"
                      }`}
                    >
                      <item.icon className={`w-5 h-5 ${isActive ? "text-saffron" : ""}`} />
                      <span className="font-display text-sm font-semibold">{item.label}</span>
                    </button>
                  );
                })}
              </nav>
              <div className="p-4 border-t border-border/50">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={async () => { await signOut(); navigate("/login"); }}
                  className="w-full justify-start text-muted-foreground hover:text-destructive text-xs"
                >
                  <LogOut className="w-3.5 h-3.5 mr-2" /> Sign Out
                </Button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-lg border-b border-border/50">
          <div className="flex items-center justify-between px-4 lg:px-8 py-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-lg hover:bg-muted"
              >
                <Menu className="w-5 h-5 text-foreground" />
              </button>
              <div>
                <motion.h2
                  key={activeTab}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-display text-lg font-bold text-foreground flex items-center gap-2"
                >
                  <activeNav.icon className="w-5 h-5 text-saffron" />
                  {activeNav.label}
                </motion.h2>
                <p className="text-muted-foreground font-body text-xs hidden sm:block">
                  {getGreeting()}, Admin
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {/* Notification Bell */}
              <button
                onClick={goToOrders}
                className="relative p-2 rounded-lg hover:bg-muted transition-colors"
              >
                <Bell className={`w-5 h-5 ${unreadOrders > 0 ? "text-saffron" : "text-muted-foreground"}`} />
                <AnimatePresence>
                  {unreadOrders > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] flex items-center justify-center rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold font-body px-1"
                    >
                      {unreadOrders > 99 ? "99+" : unreadOrders}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/kitchen")}
                className="text-muted-foreground hover:text-foreground text-xs"
              >
                <Monitor className="w-4 h-4 mr-1" /> Kitchen
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/")}
                className="text-muted-foreground hover:text-foreground text-xs"
              >
                <Home className="w-4 h-4 mr-1" /> View Site
              </Button>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-4 lg:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === "orders" && <AdminOrderManager />}
              {activeTab === "menu" && <AdminMenuManager />}
              {activeTab === "chefs" && <AdminChefManager />}
              {activeTab === "analytics" && <AdminAnalytics />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
