import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import menuHero from "@/assets/menu-hero.jpg";
import { Flame, Star, Plus, Minus, ShoppingBag, Search, X } from "lucide-react";
import { useCart } from "@/contexts/CartContext";

// Starters
import paneerTikka from "@/assets/food/paneer-tikka.jpg";
import chickenMalaiKebab from "@/assets/food/chicken-malai-kebab.jpg";
import samosa from "@/assets/food/samosa.jpg";
import fishAmritsari from "@/assets/food/fish-amritsari.jpg";
import haraBharaKebab from "@/assets/food/hara-bhara-kebab.jpg";
import muttonSeekhKebab from "@/assets/food/mutton-seekh-kebab.jpg";
import dahiKeSholay from "@/assets/food/dahi-ke-sholay.jpg";
import prawnKoliwada from "@/assets/food/prawn-koliwada.jpg";
// Mains
import butterChicken from "@/assets/food/butter-chicken.jpg";
import dalMakhani from "@/assets/food/dal-makhani.jpg";
import lambRoganJosh from "@/assets/food/lamb-rogan-josh.jpg";
import palakPaneer from "@/assets/food/palak-paneer.jpg";
import chickenBiryani from "@/assets/food/chicken-biryani.jpg";
import paneerLababdar from "@/assets/food/paneer-lababdar.jpg";
import fishCurryGoan from "@/assets/food/fish-curry-goan.jpg";
import muttonKorma from "@/assets/food/mutton-korma.jpg";
import choleBhature from "@/assets/food/chole-bhature.jpg";
import eggCurry from "@/assets/food/egg-curry.jpg";
// Breads
import butterNaan from "@/assets/food/butter-naan.jpg";
import garlicNaan from "@/assets/food/garlic-naan.jpg";
import lachhaParatha from "@/assets/food/lachha-paratha.jpg";
import missiRoti from "@/assets/food/missi-roti.jpg";
import cheeseNaan from "@/assets/food/cheese-naan.jpg";
import tandooriRoti from "@/assets/food/tandoori-roti.jpg";
// Desserts
import gulabJamun from "@/assets/food/gulab-jamun.jpg";
import rasmalai from "@/assets/food/rasmalai.jpg";
import kulfiFalooda from "@/assets/food/kulfi-falooda.jpg";
import gajarHalwa from "@/assets/food/gajar-halwa.jpg";
import jalebiRabri from "@/assets/food/jalebi-rabri.jpg";
import phirni from "@/assets/food/phirni.jpg";
// Beverages
import masalaChai from "@/assets/food/masala-chai.jpg";
import mangoLassi from "@/assets/food/mango-lassi.jpg";
import sweetLassi from "@/assets/food/sweet-lassi.jpg";
import freshLimeSoda from "@/assets/food/fresh-lime-soda.jpg";
import thandai from "@/assets/food/thandai.jpg";
import filterCoffee from "@/assets/food/filter-coffee.jpg";

type MenuItem = {
  name: string;
  description: string;
  price: number;
  image: string;
  isVeg?: boolean;
  isSpicy?: boolean;
  isBestseller?: boolean;
};

type MenuCategory = {
  id: string;
  title: string;
  subtitle: string;
  items: MenuItem[];
};

const menuData: MenuCategory[] = [
  {
    id: "starters",
    title: "Starters",
    subtitle: "Begin your culinary journey",
    items: [
      { name: "Paneer Tikka", description: "Cottage cheese marinated in spiced yogurt, char-grilled in tandoor", price: 299, image: paneerTikka, isVeg: true, isBestseller: true },
      { name: "Chicken Malai Kebab", description: "Creamy, melt-in-mouth chicken kebabs with cashew and cream", price: 349, image: chickenMalaiKebab, isBestseller: true },
      { name: "Samosa (2 pcs)", description: "Crispy pastry stuffed with spiced potatoes and green peas", price: 149, image: samosa, isVeg: true },
      { name: "Fish Amritsari", description: "Batter-fried fish fillets with ajwain and chaat masala", price: 399, image: fishAmritsari, isSpicy: true },
      { name: "Hara Bhara Kebab", description: "Spinach, peas and potato patties with mint chutney", price: 249, image: haraBharaKebab, isVeg: true },
      { name: "Mutton Seekh Kebab", description: "Minced lamb skewers with aromatic spices, grilled to perfection", price: 429, image: muttonSeekhKebab, isSpicy: true },
      { name: "Dahi Ke Sholay", description: "Crispy hung curd rolls with spiced filling and tangy dip", price: 229, image: dahiKeSholay, isVeg: true },
      { name: "Prawn Koliwada", description: "Mumbai-style spiced prawns, deep fried with semolina crust", price: 449, image: prawnKoliwada },
    ],
  },
  {
    id: "mains",
    title: "Main Course",
    subtitle: "The heart of Indian cuisine",
    items: [
      { name: "Butter Chicken", description: "Tender chicken in rich tomato-butter gravy with kasuri methi", price: 449, image: butterChicken, isBestseller: true },
      { name: "Dal Makhani", description: "Black lentils slow-cooked overnight with cream and butter", price: 299, image: dalMakhani, isVeg: true, isBestseller: true },
      { name: "Lamb Rogan Josh", description: "Kashmiri-style lamb curry with whole spices and saffron", price: 549, image: lambRoganJosh, isSpicy: true },
      { name: "Palak Paneer", description: "Cottage cheese cubes in a velvety spinach gravy", price: 329, image: palakPaneer, isVeg: true },
      { name: "Chicken Biryani", description: "Fragrant basmati rice layered with spiced chicken and saffron", price: 399, image: chickenBiryani, isBestseller: true },
      { name: "Paneer Lababdar", description: "Paneer in a luscious tomato-cashew cream sauce", price: 349, image: paneerLababdar, isVeg: true },
      { name: "Fish Curry (Goan)", description: "Tangy coconut fish curry with kokum and Goan spices", price: 479, image: fishCurryGoan, isSpicy: true },
      { name: "Mutton Korma", description: "Slow-braised lamb in rich cashew and yogurt gravy", price: 579, image: muttonKorma },
      { name: "Chole Bhature", description: "Spiced chickpea curry with fluffy deep-fried bread", price: 279, image: choleBhature, isVeg: true },
      { name: "Egg Curry", description: "Boiled eggs in a classic onion-tomato masala gravy", price: 249, image: eggCurry },
    ],
  },
  {
    id: "breads",
    title: "Breads",
    subtitle: "Freshly baked from our tandoor",
    items: [
      { name: "Butter Naan", description: "Soft leavened bread brushed with butter from clay oven", price: 69, image: butterNaan, isVeg: true },
      { name: "Garlic Naan", description: "Naan topped with roasted garlic and coriander", price: 89, image: garlicNaan, isVeg: true, isBestseller: true },
      { name: "Lachha Paratha", description: "Layered whole wheat bread, flaky and buttery", price: 79, image: lachhaParatha, isVeg: true },
      { name: "Missi Roti", description: "Gram flour bread with onions and spices", price: 69, image: missiRoti, isVeg: true },
      { name: "Cheese Naan", description: "Stuffed with melted mozzarella and cheddar", price: 119, image: cheeseNaan, isVeg: true },
      { name: "Tandoori Roti", description: "Whole wheat bread baked in tandoor, healthy and light", price: 49, image: tandooriRoti, isVeg: true },
    ],
  },
  {
    id: "desserts",
    title: "Desserts",
    subtitle: "A sweet ending to your feast",
    items: [
      { name: "Gulab Jamun (2 pcs)", description: "Golden fried milk dumplings soaked in rose-cardamom syrup", price: 149, image: gulabJamun, isVeg: true, isBestseller: true },
      { name: "Rasmalai", description: "Soft cottage cheese patties in saffron-pistachio milk", price: 179, image: rasmalai, isVeg: true },
      { name: "Kulfi Falooda", description: "Traditional Indian ice cream with vermicelli and rose syrup", price: 199, image: kulfiFalooda, isVeg: true },
      { name: "Gajar Ka Halwa", description: "Warm carrot pudding slow-cooked with milk, ghee and nuts", price: 169, image: gajarHalwa, isVeg: true },
      { name: "Jalebi with Rabri", description: "Crispy saffron spirals served with thickened sweetened milk", price: 189, image: jalebiRabri, isVeg: true },
      { name: "Phirni", description: "Chilled rice pudding set in earthen pots, topped with almonds", price: 149, image: phirni, isVeg: true },
    ],
  },
  {
    id: "beverages",
    title: "Beverages",
    subtitle: "Refresh and rejuvenate",
    items: [
      { name: "Masala Chai", description: "Aromatic Indian tea brewed with ginger and cardamom", price: 79, image: masalaChai, isVeg: true },
      { name: "Mango Lassi", description: "Creamy yogurt smoothie with Alphonso mango pulp", price: 149, image: mangoLassi, isVeg: true, isBestseller: true },
      { name: "Sweet Lassi", description: "Classic churned yogurt drink, chilled and refreshing", price: 119, image: sweetLassi, isVeg: true },
      { name: "Fresh Lime Soda", description: "Sparkling or still, with mint and a hint of cumin", price: 99, image: freshLimeSoda, isVeg: true },
      { name: "Thandai", description: "Chilled spiced milk with almonds, saffron and rose petals", price: 169, image: thandai, isVeg: true },
      { name: "Filter Coffee", description: "South Indian style strong coffee with frothy milk", price: 99, image: filterCoffee, isVeg: true },
    ],
  },
];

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
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            {category.title}
          </h2>
          <div className="w-16 h-0.5 bg-saffron mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {category.items.map((item, i) => {
            const qty = getItemQuantity(item.name);
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.05 }}
                className="group flex gap-4 p-4 rounded-lg bg-card hover:shadow-warm transition-all duration-300 border border-border/30"
              >
                {/* Food image */}
                <div className="w-24 h-24 md:w-28 md:h-28 flex-shrink-0 rounded-lg overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0 flex flex-col">
                  <div className="flex items-start justify-between gap-2 flex-1">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <h3 className="font-display text-base md:text-lg font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                          {item.name}
                        </h3>
                        {item.isVeg && (
                          <span className="w-4 h-4 rounded-sm border-2 border-green-600 flex items-center justify-center flex-shrink-0">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-600" />
                          </span>
                        )}
                        {!item.isVeg && (
                          <span className="w-4 h-4 rounded-sm border-2 border-spice-red flex items-center justify-center flex-shrink-0">
                            <span className="w-1.5 h-1.5 rounded-full bg-spice-red" />
                          </span>
                        )}
                        {item.isSpicy && <Flame className="w-3.5 h-3.5 text-spice-red flex-shrink-0" />}
                      </div>
                      {item.isBestseller && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-saffron bg-saffron/10 px-2 py-0.5 rounded-full mb-1.5">
                          <Star className="w-3 h-3 fill-saffron" /> Bestseller
                        </span>
                      )}
                      <p className="text-muted-foreground font-body text-xs md:text-sm leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Price + Add to cart */}
                  <div className="flex items-center justify-between mt-3 pt-2 border-t border-border/30">
                    <span className="font-display text-lg font-bold text-saffron">₹{item.price}</span>
                    {qty === 0 ? (
                      <button
                        onClick={() => addItem({ name: item.name, price: item.price, image: item.image, isVeg: item.isVeg })}
                        className="flex items-center gap-1.5 bg-saffron/10 text-saffron hover:bg-saffron hover:text-warm-brown px-4 py-1.5 rounded-full font-display text-sm font-semibold transition-all duration-300"
                      >
                        <Plus className="w-3.5 h-3.5" /> ADD
                      </button>
                    ) : (
                      <div className="flex items-center gap-1 bg-saffron rounded-full">
                        <button
                          onClick={() => updateQuantity(item.name, qty - 1)}
                          className="w-8 h-8 flex items-center justify-center rounded-full text-warm-brown hover:bg-gold/50 transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-display text-sm font-bold text-warm-brown w-5 text-center">{qty}</span>
                        <button
                          onClick={() => updateQuantity(item.name, qty + 1)}
                          className="w-8 h-8 flex items-center justify-center rounded-full text-warm-brown hover:bg-gold/50 transition-colors"
                        >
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
  const [activeCategory, setActiveCategory] = useState("starters");
  const [searchQuery, setSearchQuery] = useState("");
  const [dietFilter, setDietFilter] = useState<"all" | "veg" | "nonveg">("all");

  const filteredMenuData = menuData
    .map((category) => ({
      ...category,
      items: category.items.filter((item) => {
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesDiet =
          dietFilter === "all" ||
          (dietFilter === "veg" && item.isVeg) ||
          (dietFilter === "nonveg" && !item.isVeg);
        return matchesSearch && matchesDiet;
      }),
    }))
    .filter((category) => category.items.length > 0);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Banner */}
      <section className="relative h-[50vh] min-h-[350px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${menuHero})` }} />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="relative z-10 text-center px-4">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-saffron font-body tracking-[0.3em] uppercase text-sm mb-4"
          >
            Explore Our
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="font-display text-5xl md:text-7xl font-bold text-cream"
          >
            The <span className="text-gradient-gold italic">Menu</span>
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-20 h-0.5 bg-saffron mx-auto mt-6"
          />
        </div>
      </section>

      {/* Sticky category nav + search/filter */}
      <div className="sticky top-[60px] z-40 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 space-y-3">
          {/* Search + diet filter row */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-9 py-2 rounded-full bg-muted border border-border text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-saffron/50 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setDietFilter("all")}
                className={`px-4 py-2 rounded-full font-body text-xs font-medium transition-all duration-300 ${
                  dietFilter === "all"
                    ? "bg-primary text-primary-foreground shadow-warm"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                All
              </button>
              <button
                onClick={() => setDietFilter("veg")}
                className={`px-4 py-2 rounded-full font-body text-xs font-medium transition-all duration-300 flex items-center gap-1.5 ${
                  dietFilter === "veg"
                    ? "bg-green-700 text-cream shadow-warm"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <span className="w-3 h-3 rounded-sm border-2 border-current flex items-center justify-center">
                  <span className="w-1 h-1 rounded-full bg-current" />
                </span>
                Veg
              </button>
              <button
                onClick={() => setDietFilter("nonveg")}
                className={`px-4 py-2 rounded-full font-body text-xs font-medium transition-all duration-300 flex items-center gap-1.5 ${
                  dietFilter === "nonveg"
                    ? "bg-spice-red text-cream shadow-warm"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <span className="w-3 h-3 rounded-sm border-2 border-current flex items-center justify-center">
                  <span className="w-1 h-1 rounded-full bg-current" />
                </span>
                Non-Veg
              </button>
            </div>
          </div>
          {/* Category nav */}
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
            {filteredMenuData.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2 rounded-full font-body text-sm whitespace-nowrap transition-all duration-300 ${
                  activeCategory === cat.id
                    ? "bg-primary text-primary-foreground shadow-warm"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {cat.title}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-wrap items-center gap-6 text-sm font-body text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 rounded-sm border-2 border-green-600 flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-green-600" />
          </span>
          Vegetarian
        </div>
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 rounded-sm border-2 border-spice-red flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-spice-red" />
          </span>
          Non-Vegetarian
        </div>
        <div className="flex items-center gap-2">
          <Flame className="w-4 h-4 text-spice-red" /> Spicy
        </div>
        <div className="flex items-center gap-2">
          <Star className="w-3.5 h-3.5 fill-saffron text-saffron" /> Bestseller
        </div>
      </div>

      {/* Menu sections */}
      {filteredMenuData.length === 0 ? (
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
