import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, ShoppingBag, User, LogOut, LayoutDashboard } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { totalItems, setIsCartOpen } = useCart();
  const { user, isAdmin, signOut } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "Reservations", href: "/reservations" },
    { label: "About", href: "/#about" },
    { label: "Our Chefs", href: "/#chefs" },
  ];

  const isRouterLink = (href: string) => !href.includes("#");

  const NavLinkItem = ({ href, children, className, onClick }: { href: string; children: React.ReactNode; className: string; onClick?: () => void }) => {
    if (isRouterLink(href)) {
      return <Link to={href} className={className} onClick={onClick}>{children}</Link>;
    }
    return <a href={href} className={className} onClick={onClick}>{children}</a>;
  };

  const isOnHomepage = location.pathname === "/";

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || !isOnHomepage
          ? "bg-warm-brown/95 backdrop-blur-md shadow-warm py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
        <Link to="/" className="font-display text-xl font-bold text-cream">
          Spice <span className="text-saffron italic">Garden</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLinkItem
              key={link.label}
              href={link.href}
              className="text-cream/70 hover:text-saffron font-body text-sm tracking-wide transition-colors duration-300"
            >
              {link.label}
            </NavLinkItem>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {/* Cart button */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative text-cream/70 hover:text-saffron transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-saffron text-warm-brown text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>

          {/* Auth button */}
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="w-8 h-8 rounded-full bg-saffron/20 border border-saffron/40 flex items-center justify-center text-saffron hover:bg-saffron/30 transition-colors">
                  <User className="w-4 h-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <div className="px-2 py-1.5">
                  <p className="font-body text-xs text-muted-foreground truncate">{user.email}</p>
                </div>
                <DropdownMenuSeparator />
                {isAdmin && (
                  <DropdownMenuItem onClick={() => navigate("/admin")} className="cursor-pointer">
                    <LayoutDashboard className="w-4 h-4 mr-2" />
                    Admin Dashboard
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem onClick={handleSignOut} className="cursor-pointer text-destructive">
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link
              to="/login"
              className="text-cream/70 hover:text-saffron transition-colors flex items-center gap-1.5 font-body text-sm"
            >
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">Sign In</span>
            </Link>
          )}

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-cream"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-warm-brown/95 backdrop-blur-md px-4 pb-6 pt-2"
        >
          {navLinks.map((link) => (
            <NavLinkItem
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-cream/70 hover:text-saffron font-body text-sm tracking-wide border-b border-cream/5"
            >
              {link.label}
            </NavLinkItem>
          ))}
          {!user && (
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-saffron font-body text-sm tracking-wide"
            >
              Sign In
            </Link>
          )}
          {user && isAdmin && (
            <Link
              to="/admin"
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-saffron font-body text-sm tracking-wide"
            >
              Admin Dashboard
            </Link>
          )}
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
