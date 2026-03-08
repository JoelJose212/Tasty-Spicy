import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Gift, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const WelcomePopup = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem("welcome-popup-dismissed");
    if (!dismissed) {
      const timer = setTimeout(() => setShow(true), 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  const dismiss = () => {
    setShow(false);
    sessionStorage.setItem("welcome-popup-dismissed", "true");
  };

  return (
    <AnimatePresence>
      {show && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={dismiss}
            className="fixed inset-0 bg-warm-brown/60 backdrop-blur-sm z-[200]"
          />

          {/* Popup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-[201] flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="pointer-events-auto bg-card rounded-2xl shadow-warm border border-border overflow-hidden max-w-md w-full">
              {/* Top gradient accent */}
              <div className="h-1.5 w-full bg-gradient-to-r from-primary via-saffron to-gold" />

              <div className="p-8 text-center relative">
                {/* Close button */}
                <button
                  onClick={dismiss}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Icon */}
                <motion.div
                  animate={{ rotate: [0, -10, 10, -10, 0] }}
                  transition={{ duration: 1.5, delay: 0.3 }}
                  className="w-16 h-16 mx-auto mb-5 rounded-full bg-saffron/10 flex items-center justify-center"
                >
                  <Gift className="w-8 h-8 text-saffron" />
                </motion.div>

                <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                  Welcome to Spice <span className="text-gradient-gold italic">Garden!</span>
                </h3>
                <p className="text-muted-foreground font-body text-sm leading-relaxed mb-6">
                  Get <span className="text-saffron font-semibold">20% OFF</span> on your first online order. 
                  Use code <span className="font-mono bg-saffron/10 text-saffron px-2 py-0.5 rounded font-semibold">WELCOME20</span> at checkout.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <Link to="/menu" onClick={dismiss} className="w-full sm:w-auto">
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-saffron text-warm-brown font-display font-semibold rounded-full shadow-gold hover:bg-gold transition-colors"
                    >
                      Order Now
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </Link>
                  <button
                    onClick={dismiss}
                    className="text-muted-foreground font-body text-sm hover:text-foreground transition-colors"
                  >
                    Maybe later
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default WelcomePopup;
