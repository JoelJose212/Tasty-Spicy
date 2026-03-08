import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="bg-warm-brown py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="font-display text-2xl font-bold text-cream mb-4">
              Spice <span className="text-saffron italic">Garden</span>
            </h3>
            <p className="text-cream/60 font-body text-sm leading-relaxed">
              Where every dish is a journey through the rich tapestry of Indian cuisine.
              Crafted with love, served with pride.
            </p>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold text-cream mb-4">Contact Us</h4>
            <div className="space-y-3 text-cream/60 font-body text-sm">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-saffron flex-shrink-0" />
                <span>123 Curry Lane, Andheri West, Mumbai 400058</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-saffron flex-shrink-0" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-saffron flex-shrink-0" />
                <span>hello@spicegarden.in</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold text-cream mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-saffron/20 transition-colors">
                <Instagram className="w-5 h-5 text-cream" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center hover:bg-saffron/20 transition-colors">
                <Facebook className="w-5 h-5 text-cream" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-cream/10 pt-8 text-center">
          <p className="text-cream/40 font-body text-sm">
            © 2026 Spice Garden. All rights reserved. Made with ❤️ and a dash of turmeric.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
