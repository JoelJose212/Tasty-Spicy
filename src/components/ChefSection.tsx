import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import chef1 from "@/assets/chef-1.jpg";
import chef2 from "@/assets/chef-2.jpg";
import chef3 from "@/assets/chef-3.jpg";

// Fallback images for seeded chefs
const fallbackImages: Record<string, string> = {
  "Chef Arjun Sharma": chef1,
  "Chef Priya Nair": chef2,
  "Chef Rohan Patel": chef3,
};

type Chef = {
  id: string; name: string; role: string; specialty: string | null;
  experience: string | null; image_url: string | null; is_active: boolean;
};

const ChefSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [chefs, setChefs] = useState<Chef[]>([]);

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase.from("chefs").select("*").eq("is_active", true).order("sort_order");
      setChefs((data as unknown as Chef[]) || []);
    };
    fetch();
  }, []);

  if (chefs.length === 0) return null;

  return (
    <section ref={ref} className="py-24 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-saffron font-body tracking-[0.2em] uppercase text-sm mb-4">The Masters</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            Meet Our <span className="text-gradient-gold italic">Chefs</span>
          </h2>
          <p className="text-muted-foreground font-body max-w-xl mx-auto text-lg">
            The passionate artisans behind every unforgettable meal at Spice Garden.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {chefs.map((chef, i) => {
            const imgSrc = chef.image_url || fallbackImages[chef.name] || chef1;
            return (
              <motion.div
                key={chef.id}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.2 + i * 0.15 }}
                className="group text-center"
              >
                <div className="relative mb-6 overflow-hidden rounded-lg shadow-warm">
                  <img src={imgSrc} alt={chef.name} className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-warm-brown/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-6">
                    <span className="text-cream font-body text-sm">{chef.experience} of experience</span>
                  </div>
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-1">{chef.name}</h3>
                <p className="text-saffron font-body text-sm font-medium mb-2">{chef.role}</p>
                <p className="text-muted-foreground font-body text-sm">{chef.specialty}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ChefSection;
