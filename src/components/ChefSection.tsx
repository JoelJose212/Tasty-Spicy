import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { supabase } from "@/integrations/supabase/client";
import { ChefHat, Clock, Award } from "lucide-react";
import chef1 from "@/assets/chef-1.jpg";
import chef2 from "@/assets/chef-2.jpg";
import chef3 from "@/assets/chef-3.jpg";
import chef4 from "@/assets/chef-4.jpg";
import chef5 from "@/assets/chef-5.jpg";
import chef6 from "@/assets/chef-6.jpg";

const fallbackImages: Record<string, string> = {
  "Chef Arjun Sharma": chef1,
  "Chef Priya Nair": chef2,
  "Chef Rohan Patel": chef3,
  "Chef Meera Iyer": chef4,
  "Chef Vikram Singh": chef5,
  "Chef Ananya Das": chef6,
};

type Chef = {
  id: string; name: string; role: string; specialty: string | null;
  experience: string | null; image_url: string | null; is_active: boolean;
};

const ChefSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [chefs, setChefs] = useState<Chef[]>([]);
  const [hoveredChef, setHoveredChef] = useState<string | null>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase.from("chefs").select("*").eq("is_active", true).order("sort_order");
      setChefs((data as unknown as Chef[]) || []);
    };
    fetch();
  }, []);

  if (chefs.length === 0) return null;

  return (
    <section ref={ref} className="py-24 px-4 bg-background relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-saffron/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-48 h-48 bg-primary/5 rounded-full translate-x-1/3 translate-y-1/3" />

      <div className="max-w-6xl mx-auto relative z-10">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {chefs.map((chef, i) => {
            const imgSrc = chef.image_url || fallbackImages[chef.name] || chef1;
            const isHovered = hoveredChef === chef.id;
            return (
              <motion.div
                key={chef.id}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.2 + i * 0.15 }}
                onHoverStart={() => setHoveredChef(chef.id)}
                onHoverEnd={() => setHoveredChef(null)}
                className="group text-center"
              >
                <motion.div
                  whileHover={{ y: -8 }}
                  className="relative mb-6 overflow-hidden rounded-2xl shadow-warm"
                >
                  <img src={imgSrc} alt={chef.name} className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-700" />

                  {/* Gradient overlay always visible at bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-warm-brown/90 via-warm-brown/20 to-transparent" />

                  {/* Info overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="font-display text-xl font-semibold text-cream mb-1">{chef.name}</h3>
                    <p className="text-saffron font-body text-sm font-medium mb-3">{chef.role}</p>

                    {/* Details that appear on hover */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={isMobile || isHovered ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-2"
                    >
                      <div className="flex items-center gap-2 text-cream/80 text-sm font-body">
                        <ChefHat className="w-4 h-4 text-saffron" />
                        <span>{chef.specialty}</span>
                      </div>
                      <div className="flex items-center gap-2 text-cream/80 text-sm font-body">
                        <Clock className="w-4 h-4 text-saffron" />
                        <span>{chef.experience} of experience</span>
                      </div>
                    </motion.div>
                  </div>

                  {/* Badge */}
                  <div className="absolute top-4 right-4 bg-saffron/90 backdrop-blur-sm text-warm-brown text-[10px] font-display font-bold px-3 py-1.5 rounded-full flex items-center gap-1">
                    <Award className="w-3 h-3" />
                    Expert
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ChefSection;
