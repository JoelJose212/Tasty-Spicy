import { useMemo } from "react";
import { motion } from "framer-motion";
import { Star, ThumbsUp, User } from "lucide-react";

type Review = {
  name: string;
  rating: number;
  comment: string;
  date: string;
  helpful: number;
};

// Curated review pool mapped to dish names for realism
const reviewPool: Record<string, Review[]> = {
  "Butter Chicken": [
    { name: "Rahul M.", rating: 5, comment: "Best butter chicken I've had! Creamy, rich, and perfectly spiced.", date: "2 days ago", helpful: 24 },
    { name: "Priya S.", rating: 4, comment: "Really good flavor. Would love a bit more tomato tang.", date: "1 week ago", helpful: 8 },
    { name: "Ankit K.", rating: 5, comment: "Reminds me of home cooking. Absolute comfort food!", date: "3 days ago", helpful: 15 },
  ],
  "Chicken Biryani": [
    { name: "Syed A.", rating: 5, comment: "Aromatic and layered perfectly. The raita was a great touch!", date: "1 day ago", helpful: 31 },
    { name: "Meera J.", rating: 4, comment: "Generous portions and fragrant rice. Will order again.", date: "5 days ago", helpful: 12 },
    { name: "Vikram P.", rating: 5, comment: "Authentic Hyderabadi style. Loved every bite.", date: "1 week ago", helpful: 19 },
  ],
  "Paneer Tikka": [
    { name: "Sneha R.", rating: 5, comment: "Perfectly charred and smoky. Best paneer tikka in town!", date: "3 days ago", helpful: 18 },
    { name: "Amit D.", rating: 4, comment: "Great marinade, slightly overcooked but still delicious.", date: "1 week ago", helpful: 6 },
  ],
  "Dal Makhani": [
    { name: "Kavita G.", rating: 5, comment: "So creamy and flavorful. Slow-cooked to perfection!", date: "2 days ago", helpful: 22 },
    { name: "Rajan T.", rating: 5, comment: "Best dal makhani outside Punjab. Rich buttery taste.", date: "4 days ago", helpful: 14 },
  ],
  "Lamb Rogan Josh": [
    { name: "Imran H.", rating: 5, comment: "Tender lamb that melts in your mouth. Authentic Kashmiri flavors.", date: "1 day ago", helpful: 27 },
    { name: "Deepika N.", rating: 4, comment: "Rich and aromatic. The spices are beautifully balanced.", date: "6 days ago", helpful: 11 },
  ],
  "Samosa": [
    { name: "Pooja V.", rating: 5, comment: "Crispy outside, perfectly spiced filling. Classic!", date: "2 days ago", helpful: 16 },
    { name: "Arjun S.", rating: 4, comment: "Good portion size. Chutney pairing was excellent.", date: "1 week ago", helpful: 9 },
  ],
  "Gulab Jamun": [
    { name: "Neha K.", rating: 5, comment: "Soft, syrupy, and absolutely divine. Perfect ending!", date: "3 days ago", helpful: 20 },
    { name: "Rohan B.", rating: 5, comment: "Melts in your mouth. Just the right amount of sweetness.", date: "5 days ago", helpful: 13 },
  ],
  "Mango Lassi": [
    { name: "Tara P.", rating: 5, comment: "Thick, creamy, and refreshing. Real mango pulp!", date: "1 day ago", helpful: 17 },
    { name: "Kiran L.", rating: 4, comment: "Perfect complement to a spicy meal. Very smooth.", date: "4 days ago", helpful: 7 },
  ],
};

// Large pool of unique reviewer names for dishes without specific reviews
const namePool = [
  "Arun M.", "Divya R.", "Sanjay K.", "Nisha P.", "Mohit V.", "Ritika S.",
  "Gaurav T.", "Swati B.", "Harsh J.", "Pallavi D.", "Kunal G.", "Isha N.",
  "Varun C.", "Megha L.", "Tushar W.", "Anjali H.", "Rajesh F.", "Simran A.",
  "Nikhil E.", "Bhavna O.", "Manish Q.", "Tanvi U.", "Akash I.", "Shreya Y.",
];

const commentPool = [
  { comment: "Absolutely loved it! Fresh ingredients and authentic taste.", rating: 5, helpful: 14 },
  { comment: "Very tasty and well-presented. Would definitely order again.", rating: 4, helpful: 9 },
  { comment: "Good portion size and great flavor profile.", rating: 4, helpful: 6 },
  { comment: "Really enjoyed this dish. Perfect balance of spices!", rating: 5, helpful: 18 },
  { comment: "Delicious! One of the best I've had in a long time.", rating: 5, helpful: 21 },
  { comment: "Nicely prepared, will recommend to friends.", rating: 4, helpful: 11 },
  { comment: "Outstanding flavors. Felt like a home-cooked meal.", rating: 5, helpful: 16 },
  { comment: "Solid dish, generous serving. Very satisfying.", rating: 4, helpful: 8 },
];

const datePool = ["1 day ago", "2 days ago", "3 days ago", "4 days ago", "5 days ago", "1 week ago", "2 weeks ago"];

// Deterministic hash from item name to pick consistent but unique reviewers
function hashCode(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function getGenericReviews(itemName: string): Review[] {
  const h = hashCode(itemName);
  return [0, 1, 2].map((i) => {
    const nameIdx = (h + i * 7) % namePool.length;
    const commentIdx = (h + i * 3) % commentPool.length;
    const dateIdx = (h + i * 5) % datePool.length;
    const c = commentPool[commentIdx];
    return { name: namePool[nameIdx], rating: c.rating, comment: c.comment, date: datePool[dateIdx], helpful: c.helpful + i * 2 };
  });
}

function StarRating({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" }) {
  const starSize = size === "sm" ? "w-3 h-3" : "w-4 h-4";
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${starSize} ${star <= rating ? "text-saffron fill-saffron" : "text-border"}`}
        />
      ))}
    </div>
  );
}

interface FoodReviewsProps {
  itemName: string;
}

const FoodReviews = ({ itemName }: FoodReviewsProps) => {
  const reviews = useMemo(() => {
    return reviewPool[itemName] || getGenericReviews(itemName);
  }, [itemName]);

  const avgRating = useMemo(() => {
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / reviews.length).toFixed(1);
  }, [reviews]);

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-display text-sm font-semibold text-foreground flex items-center gap-2">
          <Star className="w-4 h-4 text-saffron fill-saffron" /> Customer Reviews
        </h3>
        <div className="flex items-center gap-1.5">
          <StarRating rating={Math.round(Number(avgRating))} size="sm" />
          <span className="font-display text-xs font-bold text-foreground">{avgRating}</span>
          <span className="text-[10px] text-muted-foreground font-body">({reviews.length})</span>
        </div>
      </div>

      <div className="space-y-2">
        {reviews.slice(0, 3).map((review, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08 }}
            className="p-3 rounded-lg bg-muted/30 border border-border/30"
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-saffron/15 flex items-center justify-center">
                  <User className="w-3 h-3 text-saffron" />
                </div>
                <span className="font-display text-[11px] font-semibold text-foreground">{review.name}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <StarRating rating={review.rating} />
                <span className="text-[10px] text-muted-foreground font-body">{review.date}</span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground font-body leading-relaxed">{review.comment}</p>
            <div className="flex items-center gap-1 mt-1.5">
              <ThumbsUp className="w-3 h-3 text-muted-foreground" />
              <span className="text-[10px] text-muted-foreground font-body">{review.helpful} found helpful</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default FoodReviews;
