import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Instagram, Facebook, Send, Heart } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "@/hooks/use-toast";

const FooterSection = () => {
  const [email, setEmail] = useState("");

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast({ title: "Subscribed! 🎉", description: "You'll receive our latest updates and offers." });
    setEmail("");
  };

  return (
    <footer className="bg-warm-brown py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="font-display text-2xl font-bold text-cream mb-4">
              Spice <span className="text-saffron italic">Garden</span>
            </h3>
            <p className="text-cream/60 font-body text-sm leading-relaxed mb-6">
              Where every dish is a journey through the rich tapestry of Indian cuisine.
            </p>
            <div className="flex gap-3">
              {[Instagram, Facebook].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-saffron/20 transition-colors"
                >
                  <Icon className="w-5 h-5 text-cream" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold text-cream mb-4">Quick Links</h4>
            <div className="space-y-3 font-body text-sm">
              {[
                { label: "Home", to: "/" },
                { label: "Menu", to: "/menu" },
                { label: "Reservations", to: "/reservations" },
                { label: "About Us", to: "/#about" },
                { label: "Our Chefs", to: "/#chefs" },
              ].map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  className="block text-cream/60 hover:text-saffron transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-semibold text-cream mb-4">Contact Us</h4>
            <div className="space-y-3 text-cream/60 font-body text-sm">
              {[
                { icon: MapPin, text: "Office No. -05, 5th Floor, Surya TI Mall, Bhilai, Chhattisgarh, 490020" },
                { icon: Phone, text: "+91 9406167991" },
                { icon: Mail, text: "joeljose@bitdurg.ac.in" },
              ].map((item) => (
                <div key={item.text} className="flex items-start gap-3">
                  <item.icon className="w-4 h-4 text-saffron flex-shrink-0 mt-0.5" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display text-lg font-semibold text-cream mb-4">Stay Updated</h4>
            <p className="text-cream/60 font-body text-sm mb-4">
              Get exclusive offers and updates delivered to your inbox.
            </p>
            <form onSubmit={handleNewsletter} className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-4 py-2.5 rounded-full bg-cream/10 border border-cream/15 text-cream placeholder:text-cream/40 font-body text-sm focus:outline-none focus:ring-2 focus:ring-saffron/50"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-full bg-saffron text-warm-brown flex items-center justify-center hover:bg-gold transition-colors flex-shrink-0"
              >
                <Send className="w-4 h-4" />
              </motion.button>
            </form>
          </div>
        </div>

        <div className="border-t border-cream/10 pt-8 text-center">
          <p className="text-cream/40 font-body text-sm flex items-center justify-center gap-1.5">
            © 2026 Spice Garden. Made with <Heart className="w-3.5 h-3.5 text-spice-red fill-spice-red" /> and a dash of turmeric.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
