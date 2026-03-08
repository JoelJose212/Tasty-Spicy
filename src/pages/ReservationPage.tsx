import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format } from "date-fns";
import { CalendarIcon, Users, Clock, Phone, Mail, User, MessageSquare, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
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

type ReservationForm = z.infer<typeof reservationSchema>;

const timeSlots = [
  "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM",
  "2:00 PM", "2:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM",
  "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM",
];

const occasions = ["Birthday", "Anniversary", "Date Night", "Business Dinner", "Family Gathering", "Other"];

const ReservationPage = () => {
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<ReservationForm>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      specialRequests: "",
    },
  });

  const onSubmit = (data: ReservationForm) => {
    setSubmitted(true);
    toast({
      title: "Reservation Confirmed! 🎉",
      description: `Table for ${data.guests} on ${format(data.date, "PPP")} at ${data.time}`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] min-h-[320px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${reservationHero})` }} />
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

      {/* Form Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20"
            >
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-saffron/10 flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10 text-saffron" />
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Reservation <span className="text-gradient-gold italic">Confirmed!</span>
              </h2>
              <p className="text-muted-foreground font-body text-lg max-w-md mx-auto mb-8">
                We've received your booking request. You'll receive a confirmation email shortly. We look forward to serving you!
              </p>
              <Button
                onClick={() => {
                  setSubmitted(false);
                  form.reset();
                }}
                className="bg-saffron text-warm-brown hover:bg-gold font-display font-semibold px-8 py-3"
              >
                Make Another Reservation
              </Button>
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
                className="bg-card rounded-lg shadow-warm border border-border/50 p-8 md:p-12"
              >
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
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
                              <Input placeholder="Your full name" className="font-body" {...field} />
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
                              <Input placeholder="your@email.com" type="email" className="font-body" {...field} />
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
                              <Input placeholder="+91 98765 43210" className="font-body" {...field} />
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
                                <SelectTrigger className="font-body">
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
                                      "w-full pl-3 text-left font-body",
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
                                <SelectTrigger className="font-body">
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

                    {/* Occasion */}
                    <FormField
                      control={form.control}
                      name="occasion"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-display text-foreground">Occasion (Optional)</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="font-body">
                                <SelectValue placeholder="Celebrating something special?" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {occasions.map((occ) => (
                                <SelectItem key={occ} value={occ}>
                                  {occ}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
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
                              className="font-body min-h-[100px] resize-none"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      className="w-full bg-saffron text-warm-brown hover:bg-gold font-display font-semibold text-lg py-6 shadow-gold transition-all duration-300"
                    >
                      Confirm Reservation
                    </Button>
                  </form>
                </Form>
              </motion.div>
            </>
          )}
        </div>
      </section>

      <FooterSection />
    </div>
  );
};

export default ReservationPage;
