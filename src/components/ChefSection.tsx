import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { supabase } from "@/integrations/supabase/client";
import { ChefHat, Clock, Award } from "lucide-react";
import {
  ContainerScroll,
  CardsContainer,
  CardTransformed,
} from "@/components/ui/container-scroll";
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
  id: string;
  name: string;
  role: string;
  specialty: string | null;
  experience: string | null;
  image_url: string | null;
  is_active: boolean;
};

const ChefCard = ({
  chef,
  isMobile,
}: {
  chef: Chef;
  isMobile: boolean;
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const imgSrc = chef.image_url || fallbackImages[chef.name] || chef1;

  return (
    <motion.div
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group text-center w-full"
    >
      <motion.div
        whileHover={{ y: -8 }}
        className="relative overflow-hidden rounded-2xl shadow-warm"
      >
        <img
          src={imgSrc}
          alt={chef.name}
          className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-warm-brown/90 via-warm-brown/20 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 className="font-display text-lg font-semibold text-cream mb-1">
            {chef.name}
          </h3>
          <p className="text-saffron font-body text-sm font-medium mb-2">
            {chef.role}
          </p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={
              isMobile || isHovered
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 10 }
            }
            transition={{ duration: 0.3 }}
            className="space-y-1.5"
          >
            <div className="flex items-center gap-2 text-cream/80 text-xs font-body">
              <ChefHat className="w-3.5 h-3.5 text-saffron" />
              <span>{chef.specialty}</span>
            </div>
            <div className="flex items-center gap-2 text-cream/80 text-xs font-body">
              <Clock className="w-3.5 h-3.5 text-saffron" />
              <span>{chef.experience} of experience</span>
            </div>
          </motion.div>
        </div>

        <div className="absolute top-3 right-3 bg-saffron/90 backdrop-blur-sm text-warm-brown text-[10px] font-display font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
          <Award className="w-3 h-3" />
          Expert
        </div>
      </motion.div>
    </motion.div>
  );
};

const ChefSection = () => {
  const [chefs, setChefs] = useState<Chef[]>([]);
  const isMobile = useIsMobile();

  useEffect(() => {
    const fetchChefs = async () => {
      const { data } = await supabase
        .from("chefs")
        .select("*")
        .eq("is_active", true)
        .order("sort_order");
      setChefs((data as unknown as Chef[]) || []);
    };
    fetchChefs();
  }, []);

  if (chefs.length === 0) return null;

  return (
    <section className="py-24 px-4 bg-background relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-saffron/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-48 h-48 bg-primary/5 rounded-full translate-x-1/3 translate-y-1/3" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-saffron font-body tracking-[0.2em] uppercase text-sm mb-4">
            The Masters
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            Meet Our{" "}
            <span className="text-gradient-gold italic">Chefs</span>
          </h2>
          <p className="text-muted-foreground font-body max-w-xl mx-auto text-lg">
            The passionate artisans behind every unforgettable meal at Spice
            Garden.
          </p>
        </motion.div>

        {/* Desktop: Scroll-stacked cards */}
        {!isMobile ? (
          <ContainerScroll className="min-h-[200vh]">
            <CardsContainer className="sticky top-20 h-[70vh]">
              {chefs.map((chef, i) => (
                <CardTransformed
                  key={chef.id}
                  index={i}
                  arrayLength={chefs.length}
                  variant="dark"
                  incrementY={12}
                  incrementZ={8}
                  incrementRotation={-(i * 8) + 30}
                  className="!bg-warm-brown/90 !border-saffron/20 !p-0 !gap-0 max-w-xs"
                >
                  <ChefCard chef={chef} isMobile={false} />
                </CardTransformed>
              ))}
            </CardsContainer>
          </ContainerScroll>
        ) : (
          /* Mobile: Simple vertical list */
          <div className="flex flex-col gap-8">
            {chefs.map((chef, i) => (
              <motion.div
                key={chef.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
              >
                <ChefCard chef={chef} isMobile={true} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ChefSection;
