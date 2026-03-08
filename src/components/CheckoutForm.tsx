import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { z } from "zod";
import { Mail, ArrowRight, ArrowLeft, User, Users, Baby, Armchair, MessageSquare, Phone, ShieldCheck, Loader2 } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { supabase } from "@/integrations/supabase/client";
import { useCustomToast } from "@/components/CustomToaster";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";

type Step = "email" | "otp" | "details" | "review";
type TablePref = "indoor" | "outdoor" | "window" | "no-preference";

interface CheckoutFormProps {
  onSuccess: (orderId: string) => void;
  onBack: () => void;
}

const CheckoutFormComponent = ({ onSuccess, onBack }: CheckoutFormProps) => {
  const { items, totalPrice, discountedTotal, orderType, clearCart } = useCart();
  const customToast = useCustomToast();

  const [step, setStep] = useState<Step>("email");
  const [isLoading, setIsLoading] = useState(false);

  // Step 1: Email
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  // Step 2: OTP
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");

  // Step 3: Guest details
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [tablePref, setTablePref] = useState<TablePref>("no-preference");
  const [specialInstructions, setSpecialInstructions] = useState("");

  const isDineIn = orderType === "dine-in";

  // --- Step handlers ---

  const handleSendOtp = async () => {
    const emailSchema = z.string().trim().email("Please enter a valid email");
    const result = emailSchema.safeParse(email);
    if (!result.success) {
      setEmailError(result.error.errors[0].message);
      return;
    }
    setEmailError("");
    setIsLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOtp({
        email: result.data,
        options: { shouldCreateUser: true },
      });
      if (error) throw error;

      // Check if auto-confirm signed us in directly (skips OTP step)
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        customToast.show({ title: "Verified! ✅", message: "Email confirmed", variant: "success" });
        setStep("details");
      } else {
        customToast.show({ title: "OTP Sent! 📧", message: `Check your inbox at ${result.data}`, variant: "success" });
        setStep("otp");
      }
    } catch (err: any) {
      setEmailError(err.message || "Failed to send OTP");
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (otp.length !== 6) {
      setOtpError("Please enter the 6-digit code");
      return;
    }
    setOtpError("");
    setIsLoading(true);
    try {
      const { error } = await supabase.auth.verifyOtp({
        email,
        token: otp,
        type: "email",
      });
      if (error) throw error;
      customToast.show({ title: "Verified! ✅", message: "Email confirmed successfully", variant: "success" });
      setStep("details");
    } catch (err: any) {
      setOtpError(err.message || "Invalid OTP. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDetailsNext = () => {
    if (!name.trim() || name.trim().length < 2) {
      customToast.show({ title: "Name Required", message: "Please enter your name", variant: "error" });
      return;
    }
    if (!phone.trim() || phone.trim().length < 10) {
      customToast.show({ title: "Phone Required", message: "Please enter a valid phone number", variant: "error" });
      return;
    }
    setStep("review");
  };

  const handlePlaceOrder = async () => {
    setIsLoading(true);
    try {
      const orderItems = items.map((item) => ({
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        isVeg: item.isVeg,
      }));

      const { data: result, error } = await supabase.functions.invoke("place-order", {
        body: {
          customerName: name.trim(),
          customerEmail: email.trim(),
          customerPhone: phone.trim(),
          items: orderItems,
          totalAmount: discountedTotal,
          orderType,
          specialInstructions: specialInstructions || "",
          ...(isDineIn && {
            partySize: adults,
            childrenCount: children,
            tablePreference: tablePref,
          }),
        },
      });

      if (error) throw error;

      clearCart();
      onSuccess(result.orderId);
      customToast.show({ title: "Order Confirmed! 🎉", message: result.message, variant: "success" });
    } catch (err) {
      console.error("Order error:", err);
      customToast.show({ title: "Order Failed", message: "Something went wrong. Please try again.", variant: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  const stepVariant = {
    initial: { opacity: 0, x: 30 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -30 },
  };

  const tablePrefs: { value: TablePref; label: string; icon: string }[] = [
    { value: "indoor", label: "Indoor", icon: "🏠" },
    { value: "outdoor", label: "Outdoor", icon: "🌿" },
    { value: "window", label: "Window", icon: "🪟" },
    { value: "no-preference", label: "Any", icon: "✨" },
  ];

  // --- Progress bar ---
  const steps: Step[] = ["email", "otp", "details", "review"];
  const currentIdx = steps.indexOf(step);

  return (
    <div className="p-6 space-y-5">
      {/* Back button */}
      <button onClick={step === "email" ? onBack : () => setStep(steps[currentIdx - 1] as Step)} className="text-saffron font-body text-sm hover:underline flex items-center gap-1">
        <ArrowLeft className="w-3.5 h-3.5" /> {step === "email" ? "Back to cart" : "Back"}
      </button>

      {/* Progress dots */}
      <div className="flex items-center justify-center gap-2">
        {steps.map((s, i) => (
          <div key={s} className={`h-1.5 rounded-full transition-all duration-300 ${i <= currentIdx ? "bg-saffron w-8" : "bg-border w-4"}`} />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* STEP 1: Email */}
        {step === "email" && (
          <motion.div key="email" {...stepVariant} className="space-y-5">
            <div className="text-center">
              <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-saffron/10 flex items-center justify-center">
                <Mail className="w-7 h-7 text-saffron" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground">Verify Your Email</h3>
              <p className="text-muted-foreground font-body text-sm mt-1">We'll send a 6-digit code to confirm</p>
            </div>
            <div className="space-y-2">
              <label className="font-display text-sm font-medium text-foreground">Email Address</label>
              <Input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setEmailError(""); }}
                className="font-body text-sm"
              />
              {emailError && <p className="text-destructive text-xs font-body">{emailError}</p>}
            </div>
            <Button onClick={handleSendOtp} disabled={isLoading || !email} className="w-full bg-saffron text-warm-brown hover:bg-gold font-display font-semibold py-6">
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <ArrowRight className="w-4 h-4 mr-2" />}
              {isLoading ? "Sending..." : "Send OTP"}
            </Button>
          </motion.div>
        )}

        {/* STEP 2: OTP Verification */}
        {step === "otp" && (
          <motion.div key="otp" {...stepVariant} className="space-y-5">
            <div className="text-center">
              <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-saffron/10 flex items-center justify-center">
                <ShieldCheck className="w-7 h-7 text-saffron" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground">Enter OTP</h3>
              <p className="text-muted-foreground font-body text-sm mt-1">
                Code sent to <span className="text-foreground font-semibold">{email}</span>
              </p>
            </div>
            <div className="flex justify-center">
              <InputOTP maxLength={6} value={otp} onChange={(v) => { setOtp(v); setOtpError(""); }}>
                <InputOTPGroup>
                  <InputOTPSlot index={0} />
                  <InputOTPSlot index={1} />
                  <InputOTPSlot index={2} />
                  <InputOTPSlot index={3} />
                  <InputOTPSlot index={4} />
                  <InputOTPSlot index={5} />
                </InputOTPGroup>
              </InputOTP>
            </div>
            {otpError && <p className="text-destructive text-xs font-body text-center">{otpError}</p>}
            <Button onClick={handleVerifyOtp} disabled={isLoading || otp.length !== 6} className="w-full bg-saffron text-warm-brown hover:bg-gold font-display font-semibold py-6">
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <ShieldCheck className="w-4 h-4 mr-2" />}
              {isLoading ? "Verifying..." : "Verify & Continue"}
            </Button>
            <button onClick={handleSendOtp} className="w-full text-center text-saffron font-body text-sm hover:underline">
              Resend OTP
            </button>
          </motion.div>
        )}

        {/* STEP 3: Guest Details */}
        {step === "details" && (
          <motion.div key="details" {...stepVariant} className="space-y-4">
            <div className="text-center">
              <h3 className="font-display text-xl font-bold text-foreground">
                {isDineIn ? "Dine-In Details" : "Your Details"}
              </h3>
              <p className="text-muted-foreground font-body text-sm mt-1">
                {isDineIn ? "Tell us about your party" : "Just a few details for your parcel"}
              </p>
            </div>

            {/* Name */}
            <div className="space-y-1.5">
              <label className="font-display text-sm font-medium text-foreground flex items-center gap-2">
                <User className="w-3.5 h-3.5 text-saffron" /> Full Name
              </label>
              <Input placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} className="font-body text-sm" />
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <label className="font-display text-sm font-medium text-foreground flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-saffron" /> Phone Number
              </label>
              <Input placeholder="+91 98765 43210" value={phone} onChange={(e) => setPhone(e.target.value)} className="font-body text-sm" />
            </div>

            {/* Dine-in specific fields */}
            {isDineIn && (
              <>
                {/* Party size */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-display text-sm font-medium text-foreground flex items-center gap-2">
                      <Users className="w-3.5 h-3.5 text-saffron" /> Adults
                    </label>
                    <div className="flex items-center gap-3 bg-muted rounded-lg p-2">
                      <button onClick={() => setAdults(Math.max(1, adults - 1))} className="w-8 h-8 rounded-full bg-background flex items-center justify-center hover:bg-saffron/10 transition-colors font-bold text-foreground">−</button>
                      <span className="font-display text-lg font-bold text-foreground w-6 text-center">{adults}</span>
                      <button onClick={() => setAdults(Math.min(20, adults + 1))} className="w-8 h-8 rounded-full bg-background flex items-center justify-center hover:bg-saffron/10 transition-colors font-bold text-foreground">+</button>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-display text-sm font-medium text-foreground flex items-center gap-2">
                      <Baby className="w-3.5 h-3.5 text-saffron" /> Children
                    </label>
                    <div className="flex items-center gap-3 bg-muted rounded-lg p-2">
                      <button onClick={() => setChildren(Math.max(0, children - 1))} className="w-8 h-8 rounded-full bg-background flex items-center justify-center hover:bg-saffron/10 transition-colors font-bold text-foreground">−</button>
                      <span className="font-display text-lg font-bold text-foreground w-6 text-center">{children}</span>
                      <button onClick={() => setChildren(Math.min(10, children + 1))} className="w-8 h-8 rounded-full bg-background flex items-center justify-center hover:bg-saffron/10 transition-colors font-bold text-foreground">+</button>
                    </div>
                  </div>
                </div>

                {/* Table preference */}
                <div className="space-y-1.5">
                  <label className="font-display text-sm font-medium text-foreground flex items-center gap-2">
                    <Armchair className="w-3.5 h-3.5 text-saffron" /> Table Preference
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {tablePrefs.map((pref) => (
                      <button
                        key={pref.value}
                        onClick={() => setTablePref(pref.value)}
                        className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all duration-200 ${
                          tablePref === pref.value
                            ? "border-saffron bg-saffron/10"
                            : "border-border bg-background hover:border-saffron/40"
                        }`}
                      >
                        <span className="text-lg">{pref.icon}</span>
                        <span className={`font-body text-xs font-medium ${tablePref === pref.value ? "text-foreground" : "text-muted-foreground"}`}>
                          {pref.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Special instructions */}
            <div className="space-y-1.5">
              <label className="font-display text-sm font-medium text-foreground flex items-center gap-2">
                <MessageSquare className="w-3.5 h-3.5 text-saffron" /> Special Requests
              </label>
              <Textarea
                placeholder="Any allergies, preferences, or special requests..."
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                className="font-body text-sm min-h-[60px] resize-none"
              />
            </div>

            <Button onClick={handleDetailsNext} className="w-full bg-saffron text-warm-brown hover:bg-gold font-display font-semibold py-6">
              Review Order <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </motion.div>
        )}

        {/* STEP 4: Review & Place Order */}
        {step === "review" && (
          <motion.div key="review" {...stepVariant} className="space-y-4">
            <h3 className="font-display text-xl font-bold text-foreground text-center">Review Your Order</h3>

            {/* Guest info summary */}
            <div className="bg-saffron/5 border border-saffron/20 rounded-lg p-4 space-y-1.5">
              <div className="flex justify-between text-sm font-body">
                <span className="text-muted-foreground">Name</span>
                <span className="text-foreground font-semibold">{name}</span>
              </div>
              <div className="flex justify-between text-sm font-body">
                <span className="text-muted-foreground">Email</span>
                <span className="text-foreground font-semibold">{email}</span>
              </div>
              <div className="flex justify-between text-sm font-body">
                <span className="text-muted-foreground">Phone</span>
                <span className="text-foreground font-semibold">{phone}</span>
              </div>
              <div className="flex justify-between text-sm font-body">
                <span className="text-muted-foreground">Order Type</span>
                <span className="text-foreground font-semibold">{isDineIn ? "🍽️ Dine In" : "📦 Parcel"}</span>
              </div>
              {isDineIn && (
                <>
                  <div className="flex justify-between text-sm font-body">
                    <span className="text-muted-foreground">Party</span>
                    <span className="text-foreground font-semibold">{adults} adult{adults > 1 ? "s" : ""}{children > 0 ? `, ${children} child${children > 1 ? "ren" : ""}` : ""}</span>
                  </div>
                  <div className="flex justify-between text-sm font-body">
                    <span className="text-muted-foreground">Table</span>
                    <span className="text-foreground font-semibold capitalize">{tablePref === "no-preference" ? "Any available" : tablePref}</span>
                  </div>
                </>
              )}
            </div>

            {/* Items */}
            <div className="bg-muted rounded-lg p-4 space-y-2">
              <h4 className="font-display text-sm font-semibold text-foreground">Items</h4>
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

            {specialInstructions && (
              <div className="bg-muted rounded-lg p-3">
                <p className="text-xs text-muted-foreground font-body"><span className="font-semibold text-foreground">Note:</span> {specialInstructions}</p>
              </div>
            )}

            <Button onClick={handlePlaceOrder} disabled={isLoading} className="w-full bg-saffron text-warm-brown hover:bg-gold font-display font-semibold text-lg py-6 shadow-gold transition-all duration-300">
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              {isLoading ? "Placing Order..." : `Place Order · ₹${discountedTotal}`}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CheckoutFormComponent;
