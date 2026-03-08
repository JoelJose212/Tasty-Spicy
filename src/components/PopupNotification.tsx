import { useState, useEffect, createContext, useContext, useCallback, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, Bell, UtensilsCrossed, CalendarDays, Gift, Info } from "lucide-react";

type PopupType = "success" | "info" | "promo" | "order" | "reservation";

type PopupMessage = {
  id: string;
  type: PopupType;
  title: string;
  description: string;
  avatar?: string;
  timestamp?: string;
  actions?: { label: string; onClick: () => void; primary?: boolean }[];
};

type PopupContextType = {
  showPopup: (msg: Omit<PopupMessage, "id">) => void;
  dismissPopup: (id: string) => void;
};

const PopupContext = createContext<PopupContextType | undefined>(undefined);

export const usePopup = () => {
  const ctx = useContext(PopupContext);
  if (!ctx) throw new Error("usePopup must be used within PopupProvider");
  return ctx;
};

let popupCount = 0;

const typeConfig: Record<PopupType, { icon: any; accent: string; bg: string }> = {
  success: { icon: Check, accent: "text-green-500", bg: "bg-green-500/10" },
  info: { icon: Info, accent: "text-saffron", bg: "bg-saffron/10" },
  promo: { icon: Gift, accent: "text-saffron", bg: "bg-saffron/10" },
  order: { icon: UtensilsCrossed, accent: "text-primary", bg: "bg-primary/10" },
  reservation: { icon: CalendarDays, accent: "text-saffron", bg: "bg-saffron/10" },
};

export const PopupProvider = ({ children }: { children: ReactNode }) => {
  const [popups, setPopups] = useState<PopupMessage[]>([]);

  const showPopup = useCallback((msg: Omit<PopupMessage, "id">) => {
    const id = `popup-${++popupCount}`;
    setPopups((prev) => [...prev, { ...msg, id }]);
    // Auto dismiss after 6s
    setTimeout(() => {
      setPopups((prev) => prev.filter((p) => p.id !== id));
    }, 6000);
  }, []);

  const dismissPopup = useCallback((id: string) => {
    setPopups((prev) => prev.filter((p) => p.id !== id));
  }, []);

  return (
    <PopupContext.Provider value={{ showPopup, dismissPopup }}>
      {children}

      {/* Popup container */}
      <div className="fixed top-20 right-4 z-[100] flex flex-col gap-3 max-w-sm w-full pointer-events-none">
        <AnimatePresence>
          {popups.map((popup) => {
            const config = typeConfig[popup.type];
            const Icon = config.icon;

            return (
              <motion.div
                key={popup.id}
                initial={{ opacity: 0, x: 100, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 100, scale: 0.9 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="pointer-events-auto"
              >
                <div className="bg-card/95 backdrop-blur-xl border border-border rounded-xl shadow-warm overflow-hidden">
                  {/* Top accent bar */}
                  <div className={`h-1 w-full bg-gradient-to-r from-saffron to-gold`} />

                  <div className="p-4">
                    <div className="flex items-start gap-3">
                      {/* Icon or avatar */}
                      {popup.avatar ? (
                        <img
                          src={popup.avatar}
                          alt=""
                          className="w-10 h-10 rounded-full object-cover border-2 border-saffron/30 flex-shrink-0"
                        />
                      ) : (
                        <div className={`w-10 h-10 rounded-full ${config.bg} flex items-center justify-center flex-shrink-0`}>
                          <Icon className={`w-5 h-5 ${config.accent}`} />
                        </div>
                      )}

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h4 className="font-display text-sm font-semibold text-foreground">
                              {popup.title}
                            </h4>
                            <p className="text-muted-foreground font-body text-xs mt-0.5 leading-relaxed">
                              {popup.description}
                            </p>
                          </div>
                          <button
                            onClick={() => dismissPopup(popup.id)}
                            className="text-muted-foreground hover:text-foreground transition-colors flex-shrink-0 mt-0.5"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Actions */}
                        {popup.actions && popup.actions.length > 0 && (
                          <div className="flex items-center gap-2 mt-3">
                            {popup.actions.map((action) => (
                              <button
                                key={action.label}
                                onClick={() => {
                                  action.onClick();
                                  dismissPopup(popup.id);
                                }}
                                className={`px-3 py-1.5 rounded-full text-xs font-display font-semibold transition-all duration-200 ${
                                  action.primary
                                    ? "bg-saffron text-warm-brown hover:bg-gold shadow-sm"
                                    : "bg-muted text-foreground hover:bg-muted/80"
                                }`}
                              >
                                {action.label}
                              </button>
                            ))}
                          </div>
                        )}

                        {/* Timestamp */}
                        {popup.timestamp && (
                          <p className="text-muted-foreground/60 font-body text-[10px] mt-2">
                            {popup.timestamp}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <motion.div
                    initial={{ scaleX: 1 }}
                    animate={{ scaleX: 0 }}
                    transition={{ duration: 6, ease: "linear" }}
                    className="h-0.5 bg-saffron/40 origin-left"
                  />
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </PopupContext.Provider>
  );
};
