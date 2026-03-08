import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { LogOut, UtensilsCrossed, ShoppingBag, ChefHat, BarChart3 } from "lucide-react";
import AdminMenuManager from "@/components/admin/AdminMenuManager";
import AdminOrderManager from "@/components/admin/AdminOrderManager";
import AdminChefManager from "@/components/admin/AdminChefManager";
import AdminAnalytics from "@/components/admin/AdminAnalytics";

const AdminDashboard = () => {
  const { user, isAdmin, loading: authLoading, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (!authLoading && !user) navigate("/login");
  }, [authLoading, user, navigate]);

  useEffect(() => {
    if (!authLoading && user && !isAdmin) {
      toast({ title: "Access denied", description: "You don't have admin privileges.", variant: "destructive" });
      navigate("/");
    }
  }, [authLoading, user, isAdmin, navigate, toast]);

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
            <span className="text-cream/50 font-body text-xs hidden sm:block">{user.email}</span>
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

      <div className="max-w-7xl mx-auto px-4 py-6">
        <Tabs defaultValue="orders" className="w-full">
          <TabsList className="w-full justify-start bg-muted/50 mb-6">
            <TabsTrigger value="orders" className="flex items-center gap-1.5">
              <ShoppingBag className="w-4 h-4" /> Orders
            </TabsTrigger>
            <TabsTrigger value="menu" className="flex items-center gap-1.5">
              <UtensilsCrossed className="w-4 h-4" /> Menu
            </TabsTrigger>
            <TabsTrigger value="chefs" className="flex items-center gap-1.5">
              <ChefHat className="w-4 h-4" /> Chefs
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center gap-1.5">
              <BarChart3 className="w-4 h-4" /> Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="orders">
            <AdminOrderManager />
          </TabsContent>
          <TabsContent value="menu">
            <AdminMenuManager />
          </TabsContent>
          <TabsContent value="chefs">
            <AdminChefManager />
          </TabsContent>
          <TabsContent value="analytics">
            <AdminAnalytics />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
