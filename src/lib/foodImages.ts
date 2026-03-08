// Maps menu item names to local food images
import butterChicken from "@/assets/food/butter-chicken.jpg";
import butterNaan from "@/assets/food/butter-naan.jpg";
import cheeseNaan from "@/assets/food/cheese-naan.jpg";
import chickenBiryani from "@/assets/food/chicken-biryani.jpg";
import chickenMalaiKebab from "@/assets/food/chicken-malai-kebab.jpg";
import dalMakhani from "@/assets/food/dal-makhani.jpg";
import filterCoffee from "@/assets/food/filter-coffee.jpg";
import fishAmritsari from "@/assets/food/fish-amritsari.jpg";
import freshLimeSoda from "@/assets/food/fresh-lime-soda.jpg";
import gajarHalwa from "@/assets/food/gajar-halwa.jpg";
import garlicNaan from "@/assets/food/garlic-naan.jpg";
import gulabJamun from "@/assets/food/gulab-jamun.jpg";
import haraBharaKebab from "@/assets/food/hara-bhara-kebab.jpg";
import jalebiFalooda from "@/assets/food/jalebi-rabri.jpg";
import kulfiFalooda from "@/assets/food/kulfi-falooda.jpg";
import lachhaParatha from "@/assets/food/lachha-paratha.jpg";
import lambRoganJosh from "@/assets/food/lamb-rogan-josh.jpg";
import mangoLassi from "@/assets/food/mango-lassi.jpg";
import masalaChai from "@/assets/food/masala-chai.jpg";
import missiRoti from "@/assets/food/missi-roti.jpg";
import palakPaneer from "@/assets/food/palak-paneer.jpg";
import paneerLababdar from "@/assets/food/paneer-lababdar.jpg";
import paneerTikka from "@/assets/food/paneer-tikka.jpg";
import rasmalai from "@/assets/food/rasmalai.jpg";
import samosa from "@/assets/food/samosa.jpg";
import sweetLassi from "@/assets/food/sweet-lassi.jpg";
import tandooriRoti from "@/assets/food/tandoori-roti.jpg";
import thandai from "@/assets/food/thandai.jpg";
import muttonSeekhKebab from "@/assets/food/mutton-seekh-kebab.jpg";
import muttonKorma from "@/assets/food/mutton-korma.jpg";
import prawnKoliwada from "@/assets/food/prawn-koliwada.jpg";
import eggCurry from "@/assets/food/egg-curry.jpg";
import choleBhature from "@/assets/food/chole-bhature.jpg";
import dahiKeSholay from "@/assets/food/dahi-ke-sholay.jpg";
import fishCurryGoan from "@/assets/food/fish-curry-goan.jpg";
import phirni from "@/assets/food/phirni.jpg";

const foodImageMap: Record<string, string> = {
  "Butter Chicken": butterChicken,
  "Butter Naan": butterNaan,
  "Cheese Naan": cheeseNaan,
  "Chicken Biryani": chickenBiryani,
  "Chicken Malai Kebab": chickenMalaiKebab,
  "Dal Makhani": dalMakhani,
  "Filter Coffee": filterCoffee,
  "Fish Amritsari": fishAmritsari,
  "Fresh Lime Soda": freshLimeSoda,
  "Gajar Ka Halwa": gajarHalwa,
  "Garlic Naan": garlicNaan,
  "Gulab Jamun (2 pcs)": gulabJamun,
  "Gulab Jamun": gulabJamun,
  "Hara Bhara Kebab": haraBharaKebab,
  "Jalebi with Rabri": jalebiFalooda,
  "Kulfi Falooda": kulfiFalooda,
  "Lachha Paratha": lachhaParatha,
  "Lamb Rogan Josh": lambRoganJosh,
  "Mango Lassi": mangoLassi,
  "Masala Chai": masalaChai,
  "Missi Roti": missiRoti,
  "Palak Paneer": palakPaneer,
  "Paneer Lababdar": paneerLababdar,
  "Paneer Tikka": paneerTikka,
  "Rasmalai": rasmalai,
  "Samosa (2 pcs)": samosa,
  "Samosa": samosa,
  "Sweet Lassi": sweetLassi,
  "Tandoori Roti": tandooriRoti,
  "Thandai": thandai,
  "Mutton Seekh Kebab": muttonSeekhKebab,
  "Mutton Korma": muttonKorma,
  "Prawn Koliwada": prawnKoliwada,
  "Egg Curry": eggCurry,
  "Chole Bhature": choleBhature,
  "Dahi Ke Sholay": dahiKeSholay,
  "Fish Curry Goan": fishCurryGoan,
  "Phirni": phirni,
};

export const getFoodImage = (name: string): string | null => {
  return foodImageMap[name] || null;
};

export default foodImageMap;
