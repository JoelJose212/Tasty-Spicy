import { motion, useInView, AnimatePresence } from "framer-motion";

import { useRef, useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import GuidedOrderingMode from "@/components/GuidedOrderingMode";
import ScrollToTop from "@/components/ScrollToTop";
import menuHero from "@/assets/menu-hero.jpg";
import { Flame, Star, Plus, Minus, Search, X, ShoppingBag } from "lucide-react";
import FoodItemModal from "@/components/FoodItemModal";
import { useCart } from "@/contexts/CartContext";
import { useCustomToast } from "@/components/CustomToaster";
import { supabase } from "@/integrations/supabase/client";
import { getFoodImage } from "@/lib/foodImages";
import { fallbackMenuData, type MenuCategory, type MenuItem } from "@/data/fallbackMenu";

const CategorySection = ({ category, index, allMenuItems }: { category: MenuCategory; index: number; allMenuItems: MenuItem[] }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const { items, addItem, updateQuantity } = useCart();
  const customToast = useCustomToast();
  const [selectedItem, setSelectedItem] = useState<{ item: MenuItem; imgSrc: string } | null>(null);

  const getItemQuantity = (name: string) => {
    const cartItem = items.find((i) => i.name === name);
    return cartItem?.quantity || 0;
  };

  const handleAdd = (item: MenuItem, imgSrc: string) => {
    addItem({ name: item.name, price: item.price, image: imgSrc, isVeg: item.is_veg });
    customToast.show({
      title: "Added to Cart! 🛒",
      message: `${item.name} — ₹${item.price}`,
      variant: "success",
    });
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
            const imgSrc = item.image_url || getFoodImage(item.name) || "";
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.05 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                onClick={() => item.is_available && setSelectedItem({ item, imgSrc })}
                className={`group flex gap-4 p-4 rounded-xl bg-card hover:shadow-warm transition-all duration-300 border border-border/30 cursor-pointer ${!item.is_available ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {imgSrc && (
                  <div className="w-28 h-28 md:w-32 md:h-32 flex-shrink-0 rounded-xl overflow-hidden relative">
                    <img src={imgSrc} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                    {item.is_bestseller && (
                      <div className="absolute top-1.5 left-1.5 bg-saffron/90 backdrop-blur-sm text-warm-brown text-[10px] font-display font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Star className="w-2.5 h-2.5 fill-warm-brown" /> Best
                      </div>
                    )}
                  </div>
                )}
                <div className="flex-1 min-w-0 flex flex-col">
                  <div className="flex items-start justify-between gap-2 flex-1">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <h3 className="font-display text-base md:text-lg font-semibold text-foreground group-hover:text-primary transition-colors">{item.name}</h3>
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
                      <p className="text-muted-foreground font-body text-xs md:text-sm leading-relaxed line-clamp-2">{item.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-2 border-t border-border/30">
                    <span className="font-display text-lg font-bold text-saffron">₹{item.price}</span>
                    {!item.is_available ? (
                      <span className="text-muted-foreground font-body text-sm">Unavailable</span>
                    ) : qty === 0 ? (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => { e.stopPropagation(); handleAdd(item, imgSrc); }}
                        className="flex items-center gap-1.5 bg-saffron/10 text-saffron hover:bg-saffron hover:text-warm-brown px-4 py-1.5 rounded-full font-display text-sm font-semibold transition-all duration-300"
                      >
                        <Plus className="w-3.5 h-3.5" /> ADD
                      </motion.button>
                    ) : (
                      <div className="flex items-center gap-1 bg-saffron rounded-full" onClick={(e) => e.stopPropagation()}>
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

        <FoodItemModal
          item={selectedItem?.item || null}
          imgSrc={selectedItem?.imgSrc || ""}
          open={!!selectedItem}
          onOpenChange={(open) => !open && setSelectedItem(null)}
          allItems={allMenuItems}
        />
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
  const [orderingMode, setOrderingMode] = useState<"choose" | "guided" | "browse">("choose");
  const [isUsingFallbackMenu, setIsUsingFallbackMenu] = useState(false);
  const [menuNotice, setMenuNotice] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const useFallbackMenu = (notice: string) => {
      if (!isMounted) return;
      setMenuData(fallbackMenuData);
      setActiveCategory(fallbackMenuData[0]?.id || "");
      setIsUsingFallbackMenu(true);
      setMenuNotice(notice);
    };

    const fetchMenu = async () => {
      try {
        const [categoriesResponse, itemsResponse] = await Promise.all([
          supabase.from("menu_categories").select("*").order("sort_order"),
          supabase.from("menu_items").select("*").order("sort_order"),
        ]);

        const fetchError = categoriesResponse.error || itemsResponse.error;
        const cats = categoriesResponse.data || [];
        const items = itemsResponse.data || [];

        if (fetchError) {
          useFallbackMenu("Showing our house menu while the live menu finishes loading.");
          return;
        }

        if (cats.length === 0 || items.length === 0) {
          useFallbackMenu("Showing our house menu until live menu items are added in Supabase.");
          return;
        }

        const categories: MenuCategory[] = cats.map((cat) => ({
          id: cat.id,
          name: cat.name,
          subtitle: cat.subtitle,
          items: items.filter((item) => item.category_id === cat.id),
        }));

        if (!isMounted) return;

        setMenuData(categories);
        setActiveCategory(categories[0]?.id || "");
        setIsUsingFallbackMenu(false);
        setMenuNotice(null);
      } catch {
        useFallbackMenu("Showing our house menu while the live menu connection is unavailable.");
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchMenu();

    return () => {
      isMounted = false;
    };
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
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${menuHero})` }}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="relative z-10 text-center px-4">
          <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-saffron font-body tracking-[0.3em] uppercase text-sm mb-4">Explore Our</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15 }} className="font-display text-5xl md:text-7xl font-bold text-cream">
            The <span className="text-gradient-gold italic">Menu</span>
          </motion.h1>
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6, delay: 0.4 }} className="w-20 h-0.5 bg-saffron mx-auto mt-6" />
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="text-cream/60 font-body text-sm mt-4">
            Handcrafted dishes with love from our kitchen to your table
          </motion.p>
        </div>
      </section>

      {isUsingFallbackMenu && menuNotice && (
        <section className="border-b border-saffron/20 bg-saffron/8">
          <div className="max-w-6xl mx-auto px-4 py-4">
            <p className="font-body text-sm text-foreground/80">
              <span className="font-semibold text-saffron">Menu preview:</span> {menuNotice}
            </p>
          </div>
        </section>
      )}

      {/* Mode Selection Overlay */}
      <AnimatePresence>
        {orderingMode === "choose" && !loading && menuData.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-2xl mx-auto px-4 py-16 text-center"
          >
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-saffron font-body tracking-[0.2em] uppercase text-sm mb-3">
              How would you like to order?
            </motion.p>
            <motion.h2 initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="font-display text-3xl md:text-4xl font-bold text-foreground mb-10">
              Choose Your <span className="text-gradient-gold italic">Style</span>
            </motion.h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setOrderingMode("guided")}
                className="p-8 rounded-2xl bg-card border-2 border-saffron/30 hover:border-saffron hover:shadow-warm transition-all duration-300 text-left group"
              >
                <span className="text-4xl mb-4 block">🍽️</span>
                <h3 className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-saffron transition-colors">Course by Course</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  We'll guide you through Starters → Mains → Desserts → Drinks step by step
                </p>
                <div className="mt-4 flex items-center gap-1 text-saffron font-display text-sm font-semibold">
                  Recommended <span className="ml-1">→</span>
                </div>
              </motion.button>
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setOrderingMode("browse")}
                className="p-8 rounded-2xl bg-card border-2 border-border hover:border-saffron/40 hover:shadow-warm transition-all duration-300 text-left group"
              >
                <span className="text-4xl mb-4 block">📖</span>
                <h3 className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-saffron transition-colors">Browse Freely</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  Explore the full menu at your own pace and add anything you like
                </p>
                <div className="mt-4 flex items-center gap-1 text-muted-foreground font-display text-sm font-semibold group-hover:text-saffron transition-colors">
                  Classic <span className="ml-1">→</span>
                </div>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Guided Mode */}
      {orderingMode === "guided" && !loading && filteredMenuData.length > 0 && (
        <GuidedOrderingMode
          categories={filteredMenuData}
          allMenuItems={menuData.flatMap(c => c.items)}
          onExitGuided={() => setOrderingMode("browse")}
        />
      )}

      {/* Browse Mode - Sticky nav + search/filter */}
      {orderingMode === "browse" && (
        <>
          <div className="sticky top-[60px] z-40 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
            <div className="max-w-6xl mx-auto px-4 py-3 space-y-3">
              <div className="flex items-center gap-3 flex-wrap">
                <div className="relative flex-1 min-w-[200px] max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input type="text" placeholder="Search dishes..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-9 py-2.5 rounded-full bg-muted border border-border text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-saffron/50 transition-all" />
                  {searchQuery && <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"><X className="w-4 h-4" /></button>}
                </div>
                <div className="flex items-center gap-1.5">
                  {(["all", "veg", "nonveg"] as const).map((f) => (
                    <motion.button
                      key={f}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setDietFilter(f)}
                      className={`px-4 py-2 rounded-full font-body text-xs font-medium transition-all duration-300 flex items-center gap-1.5 ${
                        dietFilter === f
                          ? f === "veg" ? "bg-green-700 text-cream shadow-warm" : f === "nonveg" ? "bg-spice-red text-cream shadow-warm" : "bg-primary text-primary-foreground shadow-warm"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      {f === "veg" && <span className="w-3 h-3 rounded-sm border-2 border-current flex items-center justify-center"><span className="w-1 h-1 rounded-full bg-current" /></span>}
                      {f === "nonveg" && <span className="w-3 h-3 rounded-sm border-2 border-current flex items-center justify-center"><span className="w-1 h-1 rounded-full bg-current" /></span>}
                      {f === "all" ? "All" : f === "veg" ? "Veg" : "Non-Veg"}
                    </motion.button>
                  ))}
                </div>
                <button
                  onClick={() => setOrderingMode("guided")}
                  className="px-4 py-2 rounded-full border border-saffron/30 text-saffron font-body text-xs font-medium hover:bg-saffron/10 transition-all"
                >
                  🍽️ Switch to Guided
                </button>
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide pb-1">
                {filteredMenuData.map((cat) => (
                  <motion.a
                    key={cat.id}
                    href={`#${cat.id}`}
                    onClick={() => setActiveCategory(cat.id)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-5 py-2 rounded-full font-body text-sm whitespace-nowrap transition-all duration-300 ${
                      activeCategory === cat.id ? "bg-primary text-primary-foreground shadow-warm" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    {cat.name}
                    <span className="ml-1.5 text-[10px] opacity-60">({cat.items.length})</span>
                  </motion.a>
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
              <div className="animate-spin w-8 h-8 border-4 border-saffron border-t-transparent rounded-full mx-auto mb-4" />
              <p className="font-body text-muted-foreground text-sm">Loading our menu...</p>
            </div>
          ) : filteredMenuData.length === 0 ? (
            <div className="py-24 text-center">
              <p className="font-display text-2xl text-muted-foreground">No dishes found</p>
              <p className="font-body text-sm text-muted-foreground mt-2">Try a different search or filter</p>
            </div>
          ) : (
            filteredMenuData.map((category, i) => (
              <CategorySection key={category.id} category={category} index={i} allMenuItems={menuData.flatMap(c => c.items)} />
            ))
          )}
        </>
      )}

      {/* Loading state for choose mode */}
      {loading && (
        <div className="py-24 text-center">
          <div className="animate-spin w-8 h-8 border-4 border-saffron border-t-transparent rounded-full mx-auto mb-4" />
          <p className="font-body text-muted-foreground text-sm">Loading our menu...</p>
        </div>
      )}

      <FooterSection />
      <ScrollToTop />
    </div>
  );
};

export default MenuPage;
