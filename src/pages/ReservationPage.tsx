import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format } from "date-fns";
import { CalendarIcon, Users, Clock, Phone, Mail, User, MessageSquare, CheckCircle2, Sparkles, MapPin, PartyPopper } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCustomToast } from "@/components/CustomToaster";

import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import ScrollToTop from "@/components/ScrollToTop";
import reservationHero from "@/assets/reservation-hero.jpg";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const reservationSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100, "Name is too long"),
  email: z.string().trim().email("Please enter a valid email"),
  phone: z.string().trim().min(10, "Please enter a valid phone number").max(15, "Phone number is too long"),
  date: z.date({ required_error: "Please select a date" }),
  time: z.string({ required_error: "Please select a time" }),
  guests: z.string({ required_error: "Please select number of guests" }),
  occasion: z.string().optional(),
  specialRequests: z.string().max(500, "Message is too long").optional(),
});

type ReservationFormType = z.infer<typeof reservationSchema>;

const timeSlots = [
  "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM",
  "2:00 PM", "2:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM",
  "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM",
];

const occasions = [
  { label: "Birthday", icon: "🎂" },
  { label: "Anniversary", icon: "💍" },
  { label: "Date Night", icon: "❤️" },
  { label: "Business Dinner", icon: "💼" },
  { label: "Family Gathering", icon: "👨‍👩‍👧‍👦" },
  { label: "Other", icon: "✨" },
];

const perks = [
  { icon: Sparkles, text: "Complimentary welcome drink" },
  { icon: MapPin, text: "Window & garden seating available" },
  { icon: PartyPopper, text: "Special décor for celebrations" },
];

const ReservationPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const [selectedOccasion, setSelectedOccasion] = useState<string>("");
  const customToast = useCustomToast();

  const form = useForm<ReservationFormType>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      specialRequests: "",
    },
  });

  const onSubmit = (data: ReservationFormType) => {
    setSubmitted(true);
    customToast.show({
      title: "Reservation Confirmed! 🎉",
      message: `Table for ${data.guests} on ${format(data.date, "PPP")} at ${data.time}`,
      variant: "success",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] min-h-[320px] flex items-center justify-center overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${reservationHero})` }}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="relative z-10 text-center px-4">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-saffron font-body tracking-[0.3em] uppercase text-sm mb-4"
          >
            Reserve Your Table
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="font-display text-5xl md:text-7xl font-bold text-cream"
          >
            Make a <span className="text-gradient-gold italic">Reservation</span>
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-20 h-0.5 bg-saffron mx-auto mt-6"
          />
        </div>
      </section>

      {/* Perks strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-secondary border-b border-border"
      >
        <div className="max-w-4xl mx-auto px-4 py-5 flex flex-wrap items-center justify-center gap-8">
          {perks.map((perk) => (
            <div key={perk.text} className="flex items-center gap-2 text-muted-foreground font-body text-sm">
              <perk.icon className="w-4 h-4 text-saffron" />
              <span>{perk.text}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Form Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-20 h-20 mx-auto mb-6 rounded-full bg-saffron/10 flex items-center justify-center"
              >
                <CheckCircle2 className="w-10 h-10 text-saffron" />
              </motion.div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Reservation <span className="text-gradient-gold italic">Confirmed!</span>
              </h2>
              <p className="text-muted-foreground font-body text-lg max-w-md mx-auto mb-8">
                We've received your booking request. You'll receive a confirmation email shortly. We look forward to serving you!
              </p>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Button
                  onClick={() => {
                    setSubmitted(false);
                    form.reset();
                    setSelectedOccasion("");
                  }}
                  className="bg-saffron text-warm-brown hover:bg-gold font-display font-semibold px-8 py-3"
                >
                  Make Another Reservation
                </Button>
              </motion.div>
            </motion.div>
          ) : (
            <>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="text-center mb-14"
              >
                <p className="text-saffron font-body tracking-[0.2em] uppercase text-sm mb-3">Book a Table</p>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Join Us for an <span className="text-gradient-gold italic">Unforgettable</span> Experience
                </h2>
                <p className="text-muted-foreground font-body max-w-xl mx-auto">
                  Fill in the details below and we'll have your table ready. For parties larger than 10, please call us directly.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="bg-card rounded-2xl shadow-warm border border-border/50 p-8 md:p-12 relative overflow-hidden"
              >
                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-saffron/5 rounded-bl-full" />

                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 relative z-10">
                    {/* Step indicator */}
                    <div className="flex items-center justify-center gap-2 mb-4">
                      {["Your Info", "Date & Time", "Preferences"].map((step, i) => (
                        <div key={step} className="flex items-center gap-2">
                          <div className="flex items-center gap-1.5">
                            <span className="w-6 h-6 rounded-full bg-saffron/10 text-saffron text-xs font-display font-bold flex items-center justify-center">
                              {i + 1}
                            </span>
                            <span className="text-xs font-body text-muted-foreground hidden sm:inline">{step}</span>
                          </div>
                          {i < 2 && <div className="w-8 h-px bg-border" />}
                        </div>
                      ))}
                    </div>

                    {/* Name & Email */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-display text-foreground flex items-center gap-2">
                              <User className="w-4 h-4 text-saffron" /> Full Name
                            </FormLabel>
                            <FormControl>
                              <Input placeholder="Your full name" className="font-body rounded-xl" {...field} />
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
                            <FormLabel className="font-display text-foreground flex items-center gap-2">
                              <Mail className="w-4 h-4 text-saffron" /> Email
                            </FormLabel>
                            <FormControl>
                              <Input placeholder="your@email.com" type="email" className="font-body rounded-xl" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    {/* Phone & Guests */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-display text-foreground flex items-center gap-2">
                              <Phone className="w-4 h-4 text-saffron" /> Phone Number
                            </FormLabel>
                            <FormControl>
                              <Input placeholder="+91 98765 43210" className="font-body rounded-xl" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="guests"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-display text-foreground flex items-center gap-2">
                              <Users className="w-4 h-4 text-saffron" /> Number of Guests
                            </FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="font-body rounded-xl">
                                  <SelectValue placeholder="Select guests" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                                  <SelectItem key={n} value={String(n)}>
                                    {n} {n === 1 ? "Guest" : "Guests"}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    {/* Date & Time */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="date"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel className="font-display text-foreground flex items-center gap-2">
                              <CalendarIcon className="w-4 h-4 text-saffron" /> Date
                            </FormLabel>
                            <Popover>
                              <PopoverTrigger asChild>
                                <FormControl>
                                  <Button
                                    variant="outline"
                                    className={cn(
                                      "w-full pl-3 text-left font-body rounded-xl",
                                      !field.value && "text-muted-foreground"
                                    )}
                                  >
                                    {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                  </Button>
                                </FormControl>
                              </PopoverTrigger>
                              <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                  mode="single"
                                  selected={field.value}
                                  onSelect={field.onChange}
                                  disabled={(date) => date < new Date()}
                                  initialFocus
                                  className={cn("p-3 pointer-events-auto")}
                                />
                              </PopoverContent>
                            </Popover>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="time"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-display text-foreground flex items-center gap-2">
                              <Clock className="w-4 h-4 text-saffron" /> Time
                            </FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="font-body rounded-xl">
                                  <SelectValue placeholder="Select time" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {timeSlots.map((slot) => (
                                  <SelectItem key={slot} value={slot}>
                                    {slot}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    {/* Occasion - visual picker */}
                    <FormField
                      control={form.control}
                      name="occasion"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-display text-foreground">Celebrating Something? (Optional)</FormLabel>
                          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mt-2">
                            {occasions.map((occ) => (
                              <motion.button
                                key={occ.label}
                                type="button"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => {
                                  const val = selectedOccasion === occ.label ? "" : occ.label;
                                  setSelectedOccasion(val);
                                  field.onChange(val);
                                }}
                                className={cn(
                                  "flex flex-col items-center gap-1.5 p-3 rounded-xl border transition-all duration-200 font-body text-xs",
                                  selectedOccasion === occ.label
                                    ? "bg-saffron/10 border-saffron text-saffron"
                                    : "border-border/50 text-muted-foreground hover:border-saffron/40"
                                )}
                              >
                                <span className="text-lg">{occ.icon}</span>
                                <span>{occ.label}</span>
                              </motion.button>
                            ))}
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Special Requests */}
                    <FormField
                      control={form.control}
                      name="specialRequests"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-display text-foreground flex items-center gap-2">
                            <MessageSquare className="w-4 h-4 text-saffron" /> Special Requests (Optional)
                          </FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Any dietary restrictions, seating preferences, or special arrangements..."
                              className="font-body min-h-[100px] resize-none rounded-xl"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                      <Button
                        type="submit"
                        className="w-full bg-saffron text-warm-brown hover:bg-gold font-display font-semibold text-lg py-6 shadow-gold transition-all duration-300 rounded-xl"
                      >
                        Confirm Reservation
                      </Button>
                    </motion.div>
                  </form>
                </Form>
              </motion.div>
            </>
          )}
        </div>
      </section>

      <FooterSection />
      <ScrollToTop />
    </div>
  );
};

export default ReservationPage;
