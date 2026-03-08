import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { User, Mail, Phone, MessageSquare } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { supabase } from "@/integrations/supabase/client";
import { useCustomToast } from "@/components/CustomToaster";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const checkoutSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().email("Please enter a valid email"),
  phone: z.string().trim().min(10, "Please enter a valid phone number").max(15),
  specialInstructions: z.string().max(500).optional(),
});

type CheckoutForm = z.infer<typeof checkoutSchema>;

interface CheckoutFormProps {
  onSuccess: (orderId: string) => void;
  onBack: () => void;
}

const CheckoutFormComponent = ({ onSuccess, onBack }: CheckoutFormProps) => {
  const { items, totalPrice, discountedTotal, orderType, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const customToast = useCustomToast();

  const form = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { name: "", email: "", phone: "", specialInstructions: "" },
  });

  const onSubmit = async (data: CheckoutForm) => {
    setIsSubmitting(true);
    try {
      const orderItems = items.map((item) => ({
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        isVeg: item.isVeg,
      }));

      const { data: result, error } = await supabase.functions.invoke("place-order", {
        body: {
          customerName: data.name,
          customerEmail: data.email,
          customerPhone: data.phone,
          items: orderItems,
          totalAmount: discountedTotal,
          orderType,
          specialInstructions: data.specialInstructions || "",
        },
      });

      if (error) throw error;

      clearCart();
      onSuccess(result.orderId);
      customToast.show({
        title: "Order Confirmed! 🎉",
        message: result.message,
        variant: "success",
      });
    } catch (err) {
      console.error("Order error:", err);
      customToast.show({
        title: "Order Failed",
        message: "Something went wrong. Please try again.",
        variant: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <button onClick={onBack} className="text-saffron font-body text-sm hover:underline mb-4 block">
          ← Back to cart
        </button>
        <h3 className="font-display text-xl font-bold text-foreground">Delivery Details</h3>
        <p className="text-muted-foreground font-body text-sm mt-1">Enter your details to place the order</p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-display text-foreground flex items-center gap-2 text-sm">
                  <User className="w-3.5 h-3.5 text-saffron" /> Full Name
                </FormLabel>
                <FormControl>
                  <Input placeholder="Your name" className="font-body text-sm" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-display text-foreground flex items-center gap-2 text-sm">
                  <Mail className="w-3.5 h-3.5 text-saffron" /> Email
                </FormLabel>
                <FormControl>
                  <Input placeholder="your@email.com" type="email" className="font-body text-sm" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-display text-foreground flex items-center gap-2 text-sm">
                  <Phone className="w-3.5 h-3.5 text-saffron" /> Phone
                </FormLabel>
                <FormControl>
                  <Input placeholder="+91 98765 43210" className="font-body text-sm" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="specialInstructions"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-display text-foreground flex items-center gap-2 text-sm">
                  <MessageSquare className="w-3.5 h-3.5 text-saffron" /> Special Instructions
                </FormLabel>
                <FormControl>
                  <Textarea placeholder="Any special requests..." className="font-body text-sm min-h-[70px] resize-none" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Order summary */}
          <div className="bg-muted rounded-lg p-4 space-y-2">
            <h4 className="font-display text-sm font-semibold text-foreground">Order Summary</h4>
            <div className="flex justify-between text-xs font-body text-muted-foreground">
              <span>Order Type</span>
              <span className="font-semibold text-foreground capitalize">{orderType === "dine-in" ? "🍽️ Dine In" : "📦 Parcel"}</span>
            </div>
            {items.map((item) => (
              <div key={item.name} className="flex justify-between text-xs font-body text-muted-foreground">
                <span>{item.name} × {item.quantity}</span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}
            {orderType === "parcel" && (
              <div className="flex justify-between text-xs font-body text-green-600">
                <span>Parcel Discount (10%)</span>
                <span>-₹{totalPrice - discountedTotal}</span>
              </div>
            )}
            <div className="border-t border-border pt-2 flex justify-between font-display font-bold text-foreground">
              <span>Total</span>
              <span className="text-saffron">₹{discountedTotal}</span>
            </div>
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-saffron text-warm-brown hover:bg-gold font-display font-semibold text-lg py-6 shadow-gold transition-all duration-300"
          >
            {isSubmitting ? "Placing Order..." : `Place Order · ₹${discountedTotal}`}
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default CheckoutFormComponent;
