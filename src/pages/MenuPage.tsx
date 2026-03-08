import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import menuHero from "@/assets/menu-hero.jpg";
import { Flame, Leaf, Star } from "lucide-react";

type MenuItem = {
  name: string;
  description: string;
  price: number;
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
      { name: "Paneer Tikka", description: "Cottage cheese marinated in spiced yogurt, char-grilled in tandoor", price: 299, isVeg: true, isBestseller: true },
      { name: "Chicken Malai Kebab", description: "Creamy, melt-in-mouth chicken kebabs with cashew and cream", price: 349, isBestseller: true },
      { name: "Samosa (2 pcs)", description: "Crispy pastry stuffed with spiced potatoes and green peas", price: 149, isVeg: true },
      { name: "Fish Amritsari", description: "Batter-fried fish fillets with ajwain and chaat masala", price: 399, isSpicy: true },
      { name: "Hara Bhara Kebab", description: "Spinach, peas and potato patties with mint chutney", price: 249, isVeg: true },
      { name: "Mutton Seekh Kebab", description: "Minced lamb skewers with aromatic spices, grilled to perfection", price: 429, isSpicy: true },
      { name: "Dahi Ke Sholay", description: "Crispy hung curd rolls with spiced filling and tangy dip", price: 229, isVeg: true },
      { name: "Prawn Koliwada", description: "Mumbai-style spiced prawns, deep fried with semolina crust", price: 449 },
    ],
  },
  {
    id: "mains",
    title: "Main Course",
    subtitle: "The heart of Indian cuisine",
    items: [
      { name: "Butter Chicken", description: "Tender chicken in rich tomato-butter gravy with kasuri methi", price: 449, isBestseller: true },
      { name: "Dal Makhani", description: "Black lentils slow-cooked overnight with cream and butter", price: 299, isVeg: true, isBestseller: true },
      { name: "Lamb Rogan Josh", description: "Kashmiri-style lamb curry with whole spices and saffron", price: 549, isSpicy: true },
      { name: "Palak Paneer", description: "Cottage cheese cubes in a velvety spinach gravy", price: 329, isVeg: true },
      { name: "Chicken Biryani", description: "Fragrant basmati rice layered with spiced chicken and saffron", price: 399, isBestseller: true },
      { name: "Paneer Lababdar", description: "Paneer in a luscious tomato-cashew cream sauce", price: 349, isVeg: true },
      { name: "Fish Curry (Goan)", description: "Tangy coconut fish curry with kokum and Goan spices", price: 479, isSpicy: true },
      { name: "Mutton Korma", description: "Slow-braised lamb in rich cashew and yogurt gravy", price: 579 },
      { name: "Chole Bhature", description: "Spiced chickpea curry with fluffy deep-fried bread", price: 279, isVeg: true },
      { name: "Egg Curry", description: "Boiled eggs in a classic onion-tomato masala gravy", price: 249 },
    ],
  },
  {
    id: "breads",
    title: "Breads",
    subtitle: "Freshly baked from our tandoor",
    items: [
      { name: "Butter Naan", description: "Soft leavened bread brushed with butter from clay oven", price: 69, isVeg: true },
      { name: "Garlic Naan", description: "Naan topped with roasted garlic and coriander", price: 89, isVeg: true, isBestseller: true },
      { name: "Lachha Paratha", description: "Layered whole wheat bread, flaky and buttery", price: 79, isVeg: true },
      { name: "Missi Roti", description: "Gram flour bread with onions and spices", price: 69, isVeg: true },
      { name: "Cheese Naan", description: "Stuffed with melted mozzarella and cheddar", price: 119, isVeg: true },
      { name: "Tandoori Roti", description: "Whole wheat bread baked in tandoor, healthy and light", price: 49, isVeg: true },
    ],
  },
  {
    id: "desserts",
    title: "Desserts",
    subtitle: "A sweet ending to your feast",
    items: [
      { name: "Gulab Jamun (2 pcs)", description: "Golden fried milk dumplings soaked in rose-cardamom syrup", price: 149, isVeg: true, isBestseller: true },
      { name: "Rasmalai", description: "Soft cottage cheese patties in saffron-pistachio milk", price: 179, isVeg: true },
      { name: "Kulfi Falooda", description: "Traditional Indian ice cream with vermicelli and rose syrup", price: 199, isVeg: true },
      { name: "Gajar Ka Halwa", description: "Warm carrot pudding slow-cooked with milk, ghee and nuts", price: 169, isVeg: true },
      { name: "Jalebi with Rabri", description: "Crispy saffron spirals served with thickened sweetened milk", price: 189, isVeg: true },
      { name: "Phirni", description: "Chilled rice pudding set in earthen pots, topped with almonds", price: 149, isVeg: true },
    ],
  },
  {
    id: "beverages",
    title: "Beverages",
    subtitle: "Refresh and rejuvenate",
    items: [
      { name: "Masala Chai", description: "Aromatic Indian tea brewed with ginger and cardamom", price: 79, isVeg: true },
      { name: "Mango Lassi", description: "Creamy yogurt smoothie with Alphonso mango pulp", price: 149, isVeg: true, isBestseller: true },
      { name: "Sweet Lassi", description: "Classic churned yogurt drink, chilled and refreshing", price: 119, isVeg: true },
      { name: "Fresh Lime Soda", description: "Sparkling or still, with mint and a hint of cumin", price: 99, isVeg: true },
      { name: "Thandai", description: "Chilled spiced milk with almonds, saffron and rose petals", price: 169, isVeg: true },
      { name: "Filter Coffee", description: "South Indian style strong coffee with frothy milk", price: 99, isVeg: true },
    ],
  },
];

const CategorySection = ({ category, index }: { category: MenuCategory; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} id={category.id} className={`py-20 px-4 ${index % 2 === 0 ? "bg-background" : "bg-secondary"}`}>
      <div className="max-w-5xl mx-auto">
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          {category.items.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.05 }}
              className="group flex justify-between items-start gap-4 pb-6 border-b border-border/50"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                  <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                    {item.name}
                  </h3>
                  {item.isVeg && (
                    <span className="w-5 h-5 rounded-sm border-2 border-green-600 flex items-center justify-center flex-shrink-0">
                      <span className="w-2 h-2 rounded-full bg-green-600" />
                    </span>
                  )}
                  {!item.isVeg && (
                    <span className="w-5 h-5 rounded-sm border-2 border-spice-red flex items-center justify-center flex-shrink-0">
                      <span className="w-2 h-2 rounded-full bg-spice-red" />
                    </span>
                  )}
                  {item.isSpicy && <Flame className="w-4 h-4 text-spice-red flex-shrink-0" />}
                  {item.isBestseller && (
                    <span className="flex items-center gap-1 text-xs font-semibold text-saffron bg-saffron/10 px-2 py-0.5 rounded-full">
                      <Star className="w-3 h-3 fill-saffron" /> Bestseller
                    </span>
                  )}
                </div>
                <p className="text-muted-foreground font-body text-sm leading-relaxed">{item.description}</p>
              </div>
              <span className="font-display text-lg font-bold text-saffron whitespace-nowrap pt-0.5">
                ₹{item.price}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const MenuPage = () => {
  const [activeCategory, setActiveCategory] = useState("starters");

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

      {/* Sticky category nav */}
      <div className="sticky top-[60px] z-40 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
        <div className="max-w-5xl mx-auto px-4 flex items-center gap-1 overflow-x-auto py-3 scrollbar-hide">
          {menuData.map((cat) => (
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

      {/* Legend */}
      <div className="max-w-5xl mx-auto px-4 py-6 flex flex-wrap items-center gap-6 text-sm font-body text-muted-foreground">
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
      {menuData.map((category, i) => (
        <CategorySection key={category.id} category={category} index={i} />
      ))}

      <FooterSection />
    </div>
  );
};

export default MenuPage;
