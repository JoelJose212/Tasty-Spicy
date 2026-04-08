import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Eye, EyeOff, LogIn, UserPlus } from "lucide-react";
import {
  isLocalAdminEnabled,
  LOCAL_ADMIN_EMAIL,
  LOCAL_ADMIN_PASSWORD,
  matchesLocalAdminCredentials,
  saveLocalAdminSession,
} from "@/lib/localAdminAuth";

const LoginPage = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState(LOCAL_ADMIN_EMAIL);
  const [password, setPassword] = useState(LOCAL_ADMIN_PASSWORD);
  const [fullName, setFullName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const signInWithLocalAdminFallback = () => {
    saveLocalAdminSession();
    window.location.href = "/admin";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName },
            emailRedirectTo: window.location.origin,
          },
        });
        if (error) {
          toast({ title: "Signup failed", description: error.message, variant: "destructive" });
        } else {
          toast({ title: "Check your email", description: "We've sent you a confirmation link." });
        }
      } else {
        try {
          const { error } = await supabase.auth.signInWithPassword({ email, password });
          if (error) {
            const shouldUseLocalAdmin =
              isLocalAdminEnabled() &&
              matchesLocalAdminCredentials(email, password) &&
              /failed to fetch/i.test(error.message);

            if (shouldUseLocalAdmin) {
              signInWithLocalAdminFallback();
            } else {
              toast({ title: "Login failed", description: error.message, variant: "destructive" });
            }
          } else {
            // Small delay to let auth state propagate
            await new Promise(resolve => setTimeout(resolve, 500));
            navigate("/admin");
          }
        } catch (error) {
          const message = error instanceof Error ? error.message : "Unable to sign in";
          const shouldUseLocalAdmin =
            isLocalAdminEnabled() &&
            matchesLocalAdminCredentials(email, password) &&
            /failed to fetch/i.test(message);

          if (shouldUseLocalAdmin) {
            signInWithLocalAdminFallback();
          } else {
            toast({ title: "Login failed", description: message, variant: "destructive" });
          }
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-warm-brown flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="font-display text-4xl font-bold text-cream mb-2">
            Spice <span className="text-gradient-gold italic">Garden</span>
          </h1>
          <p className="text-cream/60 font-body text-sm">Admin Portal</p>
        </div>

        <div className="bg-card rounded-lg p-8 shadow-warm border border-border/50">
          <h2 className="font-display text-2xl font-semibold text-foreground mb-6 text-center">
            {isSignUp ? "Create Account" : "Sign In"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <div>
                <Label htmlFor="fullName" className="text-foreground font-body">Full Name</Label>
                <Input
                  id="fullName"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1"
                  required
                />
              </div>
            )}
            <div>
              <Label htmlFor="email" className="text-foreground font-body">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@spicegarden.com"
                className="mt-1"
                required
              />
            </div>
            <div>
              <Label htmlFor="password" className="text-foreground font-body">Password</Label>
              <div className="relative mt-1">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  minLength={6}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button type="submit" disabled={loading} className="w-full bg-saffron text-warm-brown hover:bg-gold font-display font-semibold">
              {loading ? "Please wait..." : isSignUp ? (
                <><UserPlus className="w-4 h-4 mr-2" /> Sign Up</>
              ) : (
                <><LogIn className="w-4 h-4 mr-2" /> Sign In</>
              )}
            </Button>
          </form>

          {!isSignUp && isLocalAdminEnabled() && (
            <p className="mt-4 text-center text-xs font-body text-muted-foreground">
              Local admin login: <span className="font-semibold text-foreground">{LOCAL_ADMIN_EMAIL}</span> / <span className="font-semibold text-foreground">{LOCAL_ADMIN_PASSWORD}</span>
            </p>
          )}

          <div className="mt-6 text-center">
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-saffron hover:text-gold font-body text-sm transition-colors"
            >
              {isSignUp ? "Already have an account? Sign in" : "Need an account? Sign up"}
            </button>
          </div>
        </div>

        <div className="text-center mt-6">
          <button onClick={() => navigate("/")} className="text-cream/50 hover:text-cream font-body text-sm transition-colors">
            ← Back to restaurant
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
