import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import menuHero from "@/assets/menu-hero.jpg";
import { Flame, Star, Plus, Minus, Search, X } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { supabase } from "@/integrations/supabase/client";

type MenuItem = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  is_veg: boolean;
  is_spicy: boolean;
  is_bestseller: boolean;
  is_available: boolean;
  category_id: string;
};

type MenuCategory = {
  id: string;
  name: string;
  subtitle: string | null;
  items: MenuItem[];
};

const CategorySection = ({ category, index }: { category: MenuCategory; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const { items, addItem, updateQuantity } = useCart();

  const getItemQuantity = (name: string) => {
    const cartItem = items.find((i) => i.name === name);
    return cartItem?.quantity || 0;
  };

  return (
    <section ref={ref} id={category.id} className={`py-20 px-4 ${index % 2 === 0 ? "bg-background" : "bg-secondary"}`}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-saffron font-body tracking-[0.2em] uppercase text-sm mb-3">{category.subtitle}</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">{category.name}</h2>
          <div className="w-16 h-0.5 bg-saffron mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {category.items.map((item, i) => {
            const qty = getItemQuantity(item.name);
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.05 }}
                className={`group flex gap-4 p-4 rounded-lg bg-card hover:shadow-warm transition-all duration-300 border border-border/30 ${!item.is_available ? 'opacity-50' : ''}`}
              >
                {item.image_url && (
                  <div className="w-24 h-24 md:w-28 md:h-28 flex-shrink-0 rounded-lg overflow-hidden relative">
                    <img src={item.image_url} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                  </div>
                )}
                <div className="flex-1 min-w-0 flex flex-col">
                  <div className="flex items-start justify-between gap-2 flex-1">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <h3 className="font-display text-base md:text-lg font-semibold text-foreground group-hover:text-primary transition-colors truncate">{item.name}</h3>
                        {item.is_veg ? (
                          <span className="w-4 h-4 rounded-sm border-2 border-green-600 flex items-center justify-center flex-shrink-0">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-600" />
                          </span>
                        ) : (
                          <span className="w-4 h-4 rounded-sm border-2 border-spice-red flex items-center justify-center flex-shrink-0">
                            <span className="w-1.5 h-1.5 rounded-full bg-spice-red" />
                          </span>
                        )}
                        {item.is_spicy && <Flame className="w-3.5 h-3.5 text-spice-red flex-shrink-0" />}
                        {!item.is_available && <span className="text-[10px] bg-destructive/10 text-destructive px-1.5 py-0.5 rounded font-body">Sold Out</span>}
                      </div>
                      {item.is_bestseller && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-saffron bg-saffron/10 px-2 py-0.5 rounded-full mb-1.5">
                          <Star className="w-3 h-3 fill-saffron" /> Bestseller
                        </span>
                      )}
                      <p className="text-muted-foreground font-body text-xs md:text-sm leading-relaxed line-clamp-2">{item.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-2 border-t border-border/30">
                    <span className="font-display text-lg font-bold text-saffron">₹{item.price}</span>
                    {!item.is_available ? (
                      <span className="text-muted-foreground font-body text-sm">Unavailable</span>
                    ) : qty === 0 ? (
                      <button
                        onClick={() => addItem({ name: item.name, price: item.price, image: item.image_url || "", isVeg: item.is_veg })}
                        className="flex items-center gap-1.5 bg-saffron/10 text-saffron hover:bg-saffron hover:text-warm-brown px-4 py-1.5 rounded-full font-display text-sm font-semibold transition-all duration-300"
                      >
                        <Plus className="w-3.5 h-3.5" /> ADD
                      </button>
                    ) : (
                      <div className="flex items-center gap-1 bg-saffron rounded-full">
                        <button onClick={() => updateQuantity(item.name, qty - 1)} className="w-8 h-8 flex items-center justify-center rounded-full text-warm-brown hover:bg-gold/50 transition-colors">
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-display text-sm font-bold text-warm-brown w-5 text-center">{qty}</span>
                        <button onClick={() => updateQuantity(item.name, qty + 1)} className="w-8 h-8 flex items-center justify-center rounded-full text-warm-brown hover:bg-gold/50 transition-colors">
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const MenuPage = () => {
  const [activeCategory, setActiveCategory] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [dietFilter, setDietFilter] = useState<"all" | "veg" | "nonveg">("all");
  const [menuData, setMenuData] = useState<MenuCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMenu = async () => {
      const [{ data: cats }, { data: items }] = await Promise.all([
        supabase.from("menu_categories").select("*").order("sort_order"),
        supabase.from("menu_items").select("*").order("sort_order"),
      ]);
      if (cats && items) {
        const categories: MenuCategory[] = (cats as unknown as { id: string; name: string; subtitle: string | null }[]).map((cat) => ({
          ...cat,
          items: (items as unknown as MenuItem[]).filter((item) => item.category_id === cat.id),
        }));
        setMenuData(categories);
        if (categories.length > 0) setActiveCategory(categories[0].id);
      }
      setLoading(false);
    };
    fetchMenu();
  }, []);

  const filteredMenuData = menuData
    .map((category) => ({
      ...category,
      items: category.items.filter((item) => {
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesDiet =
          dietFilter === "all" ||
          (dietFilter === "veg" && item.is_veg) ||
          (dietFilter === "nonveg" && !item.is_veg);
        return matchesSearch && matchesDiet;
      }),
    }))
    .filter((category) => category.items.length > 0);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[50vh] min-h-[350px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${menuHero})` }} />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="relative z-10 text-center px-4">
          <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-saffron font-body tracking-[0.3em] uppercase text-sm mb-4">Explore Our</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15 }} className="font-display text-5xl md:text-7xl font-bold text-cream">
            The <span className="text-gradient-gold italic">Menu</span>
          </motion.h1>
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6, delay: 0.4 }} className="w-20 h-0.5 bg-saffron mx-auto mt-6" />
        </div>
      </section>

      {/* Sticky nav + search/filter */}
      <div className="sticky top-[60px] z-40 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 space-y-3">
          <div className="flex items-center gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input type="text" placeholder="Search dishes..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-9 py-2 rounded-full bg-muted border border-border text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-saffron/50 transition-all" />
              {searchQuery && <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"><X className="w-4 h-4" /></button>}
            </div>
            <div className="flex items-center gap-1.5">
              <button onClick={() => setDietFilter("all")} className={`px-4 py-2 rounded-full font-body text-xs font-medium transition-all duration-300 ${dietFilter === "all" ? "bg-primary text-primary-foreground shadow-warm" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}>All</button>
              <button onClick={() => setDietFilter("veg")} className={`px-4 py-2 rounded-full font-body text-xs font-medium transition-all duration-300 flex items-center gap-1.5 ${dietFilter === "veg" ? "bg-green-700 text-cream shadow-warm" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}>
                <span className="w-3 h-3 rounded-sm border-2 border-current flex items-center justify-center"><span className="w-1 h-1 rounded-full bg-current" /></span>Veg
              </button>
              <button onClick={() => setDietFilter("nonveg")} className={`px-4 py-2 rounded-full font-body text-xs font-medium transition-all duration-300 flex items-center gap-1.5 ${dietFilter === "nonveg" ? "bg-spice-red text-cream shadow-warm" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}>
                <span className="w-3 h-3 rounded-sm border-2 border-current flex items-center justify-center"><span className="w-1 h-1 rounded-full bg-current" /></span>Non-Veg
              </button>
            </div>
          </div>
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
            {filteredMenuData.map((cat) => (
              <a key={cat.id} href={`#${cat.id}`} onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2 rounded-full font-body text-sm whitespace-nowrap transition-all duration-300 ${activeCategory === cat.id ? "bg-primary text-primary-foreground shadow-warm" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}>{cat.name}</a>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-wrap items-center gap-6 text-sm font-body text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 rounded-sm border-2 border-green-600 flex items-center justify-center"><span className="w-1.5 h-1.5 rounded-full bg-green-600" /></span>Vegetarian
        </div>
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 rounded-sm border-2 border-spice-red flex items-center justify-center"><span className="w-1.5 h-1.5 rounded-full bg-spice-red" /></span>Non-Vegetarian
        </div>
        <div className="flex items-center gap-2"><Flame className="w-4 h-4 text-spice-red" /> Spicy</div>
        <div className="flex items-center gap-2"><Star className="w-3.5 h-3.5 fill-saffron text-saffron" /> Bestseller</div>
      </div>

      {/* Menu sections */}
      {loading ? (
        <div className="py-24 text-center">
          <div className="animate-spin w-8 h-8 border-4 border-saffron border-t-transparent rounded-full mx-auto" />
        </div>
      ) : filteredMenuData.length === 0 ? (
        <div className="py-24 text-center">
          <p className="font-display text-2xl text-muted-foreground">No dishes found</p>
          <p className="font-body text-sm text-muted-foreground mt-2">Try a different search or filter</p>
        </div>
      ) : (
        filteredMenuData.map((category, i) => (
          <CategorySection key={category.id} category={category} index={i} />
        ))
      )}

      <FooterSection />
    </div>
  );
};

export default MenuPage;
