import { forwardRef, useImperativeHandle, useRef, createContext, useContext, ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
  Toaster as SonnerToaster,
  toast as sonnerToast,
} from 'sonner';
import {
  CheckCircle,
  AlertCircle,
  Info,
  AlertTriangle,
  X,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type Variant = 'default' | 'success' | 'error' | 'warning';
type Position =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

interface ActionButton {
  label: string;
  onClick: () => void;
  variant?: 'default' | 'outline' | 'ghost';
}

interface ToasterProps {
  title?: string;
  message: string;
  variant?: Variant;
  duration?: number;
  position?: Position;
  actions?: ActionButton;
  onDismiss?: () => void;
  highlightTitle?: boolean;
}

export interface ToasterRef {
  show: (props: ToasterProps) => void;
}

const variantStyles: Record<Variant, string> = {
  default: 'bg-card border-border text-foreground',
  success: 'bg-card border-green-600/50',
  error: 'bg-card border-destructive/50',
  warning: 'bg-card border-amber-600/50',
};

const titleColor: Record<Variant, string> = {
  default: 'text-foreground',
  success: 'text-green-600',
  error: 'text-destructive',
  warning: 'text-amber-600',
};

const iconColor: Record<Variant, string> = {
  default: 'text-muted-foreground',
  success: 'text-green-600',
  error: 'text-destructive',
  warning: 'text-amber-600',
};

const variantIcons: Record<Variant, React.ComponentType<{ className?: string }>> = {
  default: Info,
  success: CheckCircle,
  error: AlertCircle,
  warning: AlertTriangle,
};

const toastAnimation = {
  initial: { opacity: 0, y: 50, scale: 0.95 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: 50, scale: 0.95 },
};

const CustomToaster = forwardRef<ToasterRef, { defaultPosition?: Position }>(
  ({ defaultPosition = 'bottom-right' }, ref) => {
    const toastReference = useRef<string | number | null>(null);

    useImperativeHandle(ref, () => ({
      show({
        title,
        message,
        variant = 'default',
        duration = 4000,
        position = defaultPosition,
        actions,
        onDismiss,
      }) {
        const Icon = variantIcons[variant];

        toastReference.current = sonnerToast.custom(
          (toastId) => (
            <motion.div
              {...toastAnimation}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className={cn(
                'flex flex-col gap-2 rounded-xl border p-4 shadow-warm w-full max-w-sm font-body',
                variantStyles[variant]
              )}
            >
              <div className="flex items-start gap-3">
                <Icon className={cn('w-5 h-5 mt-0.5 flex-shrink-0', iconColor[variant])} />
                <div className="flex-1 min-w-0">
                  {title && (
                    <p className={cn('font-display text-sm font-semibold mb-0.5', titleColor[variant])}>
                      {title}
                    </p>
                  )}
                  <p className="text-muted-foreground text-sm leading-relaxed">{message}</p>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 mt-1">
                {actions?.label && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      actions.onClick();
                      sonnerToast.dismiss(toastId);
                    }}
                    className={cn(
                      'cursor-pointer text-xs h-7',
                      variant === 'success'
                        ? 'text-green-600 border-green-600 hover:bg-green-600/10'
                        : variant === 'error'
                        ? 'text-destructive border-destructive hover:bg-destructive/10'
                        : variant === 'warning'
                        ? 'text-amber-600 border-amber-600 hover:bg-amber-600/10'
                        : 'text-foreground border-border hover:bg-muted/10'
                    )}
                  >
                    {actions.label}
                  </Button>
                )}

                <button
                  onClick={() => {
                    sonnerToast.dismiss(toastId);
                    onDismiss?.();
                  }}
                  className="rounded-full p-1 hover:bg-muted/50 transition-colors focus:outline-none focus:ring-2 focus:ring-ring"
                  aria-label="Dismiss notification"
                >
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
            </motion.div>
          ),
          { duration, position }
        );
      },
    }));

    return (
      <SonnerToaster
        position={defaultPosition}
        toastOptions={{ unstyled: true }}
        className="pointer-events-auto"
      />
    );
  }
);

CustomToaster.displayName = 'CustomToaster';

// Context so any component can call toasterRef.show()
const ToasterContext = createContext<ToasterRef | null>(null);

export const useCustomToast = () => {
  const ctx = useContext(ToasterContext);
  if (!ctx) throw new Error("useCustomToast must be used within CustomToasterProvider");
  return ctx;
};

export const CustomToasterProvider = ({ children }: { children: ReactNode }) => {
  const toasterRef = useRef<ToasterRef>(null);

  return (
    <ToasterContext.Provider value={{ show: (props) => toasterRef.current?.show(props) }}>
      {children}
      <CustomToaster ref={toasterRef} defaultPosition="bottom-right" />
    </ToasterContext.Provider>
  );
};

export default CustomToaster;
