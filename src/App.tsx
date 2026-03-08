import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "@/contexts/CartContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { PopupProvider } from "@/components/PopupNotification";
import { CustomToasterProvider } from "@/components/CustomToaster";
import CartDrawer from "@/components/CartDrawer";
import CartFloatingButton from "@/components/CartFloatingButton";
import WelcomePopup from "@/components/WelcomePopup";
import Index from "./pages/Index";
import MenuPage from "./pages/MenuPage";
import ReservationPage from "./pages/ReservationPage";
import LoginPage from "./pages/LoginPage";
import AdminDashboard from "./pages/AdminDashboard";
import KitchenDisplay from "./pages/KitchenDisplay";
import OrderTracking from "./pages/OrderTracking";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <CartProvider>
        <PopupProvider>
          <CustomToasterProvider>
             <TooltipProvider>
              <Toaster />
              <BrowserRouter>
                <CartDrawer />
                <CartFloatingButton />
                <WelcomePopup />
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/menu" element={<MenuPage />} />
                  <Route path="/reservations" element={<ReservationPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/admin" element={<AdminDashboard />} />
                  <Route path="/kitchen" element={<KitchenDisplay />} />
                  <Route path="/track" element={<OrderTracking />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </BrowserRouter>
            </TooltipProvider>
          </CustomToasterProvider>
        </PopupProvider>
      </CartProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
