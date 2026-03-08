import { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ThumbsUp, User, Send, ChevronDown, ChevronUp, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useCustomToast } from "@/components/CustomToaster";

type Review = {
  id?: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  helpful: number;
  isDb?: boolean;
};

// Curated review pool mapped to dish names for realism (fallback when no DB reviews)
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

function formatRelativeDate(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins} min ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
  const diffWeeks = Math.floor(diffDays / 7);
  if (diffWeeks < 4) return `${diffWeeks} week${diffWeeks > 1 ? "s" : ""} ago`;
  return `${Math.floor(diffDays / 30)} month${Math.floor(diffDays / 30) > 1 ? "s" : ""} ago`;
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

function InteractiveStarRating({ rating, onChange }: { rating: number; onChange: (r: number) => void }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          className="focus:outline-none transition-transform hover:scale-110"
        >
          <Star
            className={`w-5 h-5 transition-colors ${star <= rating ? "text-saffron fill-saffron" : "text-border hover:text-saffron/50"}`}
          />
        </button>
      ))}
    </div>
  );
}

interface FoodReviewsProps {
  itemName: string;
  menuItemId?: string;
}

const FoodReviews = ({ itemName, menuItemId }: FoodReviewsProps) => {
  const { user } = useAuth();
  const customToast = useCustomToast();
  const [dbReviews, setDbReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState("");
  const [newName, setNewName] = useState("");
  const [showAll, setShowAll] = useState(false);

  // Fetch DB reviews
  useEffect(() => {
    if (!menuItemId) return;
    setLoading(true);
    supabase
      .from("reviews")
      .select("*")
      .eq("menu_item_id", menuItemId)
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        if (data) {
          setDbReviews(
            data.map((r) => ({
              id: r.id,
              name: r.reviewer_name,
              rating: r.rating,
              comment: r.comment,
              date: formatRelativeDate(r.created_at),
              helpful: 0,
              isDb: true,
            }))
          );
        }
        setLoading(false);
      });
  }, [menuItemId]);

  const fallbackReviews = useMemo(() => {
    return reviewPool[itemName] || getGenericReviews(itemName);
  }, [itemName]);

  // Show DB reviews first, then fallback if no DB reviews
  const allReviews = dbReviews.length > 0 ? dbReviews : fallbackReviews;
  const displayedReviews = showAll ? allReviews : allReviews.slice(0, 3);

  const avgRating = useMemo(() => {
    const sum = allReviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / allReviews.length).toFixed(1);
  }, [allReviews]);

  const handleSubmit = async () => {
    if (!menuItemId || !user) return;
    const trimmedName = newName.trim() || "Anonymous";
    const trimmedComment = newComment.trim();
    if (!trimmedComment) {
      customToast.show({ title: "Please add a comment", message: "Your review needs a comment.", variant: "error" });
      return;
    }
    if (trimmedComment.length > 500) {
      customToast.show({ title: "Comment too long", message: "Max 500 characters.", variant: "error" });
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.from("reviews").insert({
      menu_item_id: menuItemId,
      user_id: user.id,
      reviewer_name: trimmedName.slice(0, 50),
      rating: newRating,
      comment: trimmedComment.slice(0, 500),
    });
    setSubmitting(false);

    if (error) {
      customToast.show({ title: "Failed to submit", message: "Please try again.", variant: "error" });
      return;
    }

    // Add to local state immediately
    setDbReviews((prev) => [
      { id: crypto.randomUUID(), name: trimmedName, rating: newRating, comment: trimmedComment, date: "Just now", helpful: 0, isDb: true },
      ...prev,
    ]);
    setNewComment("");
    setNewRating(5);
    setNewName("");
    setShowForm(false);
    customToast.show({ title: "Review submitted! ⭐", message: "Thank you for your feedback.", variant: "success" });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-display text-sm font-semibold text-foreground flex items-center gap-2">
          <Star className="w-4 h-4 text-saffron fill-saffron" /> Customer Reviews
        </h3>
        <div className="flex items-center gap-1.5">
          <StarRating rating={Math.round(Number(avgRating))} size="sm" />
          <span className="font-display text-xs font-bold text-foreground">{avgRating}</span>
          <span className="text-[10px] text-muted-foreground font-body">({allReviews.length})</span>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-4">
          <Loader2 className="w-5 h-5 animate-spin text-saffron" />
        </div>
      ) : (
        <div className="space-y-2">
          {displayedReviews.map((review, idx) => (
            <motion.div
              key={review.id || idx}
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
              {!review.isDb && review.helpful > 0 && (
                <div className="flex items-center gap-1 mt-1.5">
                  <ThumbsUp className="w-3 h-3 text-muted-foreground" />
                  <span className="text-[10px] text-muted-foreground font-body">{review.helpful} found helpful</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}

      {/* Show more / less */}
      {allReviews.length > 3 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="mt-2 text-xs font-display font-semibold text-saffron hover:text-saffron/80 flex items-center gap-1 transition-colors"
        >
          {showAll ? <><ChevronUp className="w-3 h-3" /> Show less</> : <><ChevronDown className="w-3 h-3" /> Show all {allReviews.length} reviews</>}
        </button>
      )}

      {/* Write a review */}
      {menuItemId && (
        <div className="mt-3">
          {!user ? (
            <p className="text-[11px] text-muted-foreground font-body text-center py-2">
              Sign in to leave a review
            </p>
          ) : !showForm ? (
            <button
              onClick={() => setShowForm(true)}
              className="w-full text-xs font-display font-semibold text-saffron border border-saffron/30 rounded-lg py-2 hover:bg-saffron/5 transition-colors"
            >
              Write a Review
            </button>
          ) : (
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-3 p-3 rounded-lg border border-saffron/30 bg-saffron/5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-display font-semibold text-foreground">Your Rating</span>
                  <InteractiveStarRating rating={newRating} onChange={setNewRating} />
                </div>
                <input
                  type="text"
                  placeholder="Your name (optional)"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  maxLength={50}
                  className="w-full text-xs font-body bg-background border border-border/50 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-saffron/50 placeholder:text-muted-foreground"
                />
                <textarea
                  placeholder="Share your experience..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  maxLength={500}
                  rows={3}
                  className="w-full text-xs font-body bg-background border border-border/50 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-saffron/50 placeholder:text-muted-foreground resize-none"
                />
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-muted-foreground font-body">{newComment.length}/500</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setShowForm(false)}
                      className="text-xs font-display text-muted-foreground hover:text-foreground px-3 py-1.5 rounded-lg transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSubmit}
                      disabled={submitting || !newComment.trim()}
                      className="text-xs font-display font-semibold bg-saffron text-warm-brown px-4 py-1.5 rounded-lg hover:bg-saffron/90 transition-colors disabled:opacity-50 flex items-center gap-1.5"
                    >
                      {submitting ? <Loader2 className="w-3 h-3 animate-spin" /> : <Send className="w-3 h-3" />}
                      Submit
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      )}
    </div>
  );
};

export default FoodReviews;
