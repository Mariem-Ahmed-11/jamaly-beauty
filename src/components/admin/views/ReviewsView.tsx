import React from "react";
import { useAdminStore } from "../AdminStore";
import { Star, Check, X, Trash2, MessageSquare, Lock } from "lucide-react";
import { toast } from "sonner";

export const ReviewsView: React.FC = () => {
  const { 
    reviews, 
    approveReview, 
    rejectReview, 
    deleteReview,
    activeRole 
  } = useAdminStore();

  const canModifyReviews = activeRole === "Super Admin" || activeRole === "Manager";

  // Calculate metrics
  const totalReviews = reviews.length;
  const averageRating = totalReviews 
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews 
    : 0;

  const ratingCounts = [0, 0, 0, 0, 0]; // 1 to 5 stars
  reviews.forEach(r => {
    if (r.rating >= 1 && r.rating <= 5) {
      ratingCounts[r.rating - 1]++;
    }
  });

  const handleApprove = (id: string) => {
    if (!canModifyReviews) {
      toast.error("Access Denied: Customer Support roles cannot approve reviews.");
      return;
    }
    approveReview(id);
    toast.success("Review published successfully.");
  };

  const handleReject = (id: string) => {
    if (!canModifyReviews) {
      toast.error("Access Denied: Customer Support roles cannot reject reviews.");
      return;
    }
    rejectReview(id);
    toast.success("Review marked as rejected.");
  };

  const handleDelete = (id: string) => {
    if (!canModifyReviews) {
      toast.error("Access Denied: Customer Support roles cannot delete reviews.");
      return;
    }
    if (confirm("Are you sure you want to delete this review permanently?")) {
      deleteReview(id);
      toast.success("Review removed from database.");
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div>
        <h1 className="text-3xl font-display font-bold tracking-tight text-ink dark:text-cream">Reviews</h1>
        <p className="text-muted-foreground mt-1">Moderate customer reviews and satisfaction metrics.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Average satisfaction */}
        <div className="glass dark:glass-dark rounded-2xl p-6 shadow-soft flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Average Rating</h4>
            <div className="flex items-baseline gap-2 mt-4">
              <h2 className="text-5xl font-bold text-ink dark:text-white">{averageRating.toFixed(1)}</h2>
              <span className="text-sm text-muted-foreground">/ 5.0</span>
            </div>
            <div className="flex gap-1 mt-2 text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-5 h-5 ${i < Math.round(averageRating) ? "fill-current" : "opacity-30"}`} 
                />
              ))}
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-4">Calculated from {totalReviews} client reviews.</p>
        </div>

        {/* Rating Breakdown */}
        <div className="md:col-span-2 glass dark:glass-dark rounded-2xl p-6 shadow-soft space-y-3">
          <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Rating Distribution</h4>
          
          <div className="space-y-2 mt-4">
            {ratingCounts.map((count, index) => {
              const stars = index + 1;
              const percentage = totalReviews ? (count / totalReviews) * 100 : 0;
              return (
                <div key={stars} className="flex items-center gap-3 text-sm">
                  <span className="w-12 text-muted-foreground font-medium flex items-center gap-1.5 justify-end">
                    <span>{stars}</span>
                    <Star className="w-3.5 h-3.5 text-gold fill-current" />
                  </span>
                  <div className="flex-1 h-2 bg-black/5 dark:bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-rose-gold rounded-full transition-all duration-500" 
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="w-8 text-right font-semibold text-ink dark:text-cream">{count}</span>
                </div>
              );
            }).reverse()}
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        <h3 className="font-bold text-lg text-ink dark:text-cream flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-rose-gold" />
          <span>Customer Feedback List</span>
        </h3>

        {!canModifyReviews && (
          <div className="p-3 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-xl flex items-center gap-2 text-xs">
            <Lock className="w-3.5 h-3.5" />
            <span>Support roles can view reviews but moderation approvals require manager overrides.</span>
          </div>
        )}

        <div className="grid gap-4">
          {reviews.length > 0 ? (
            reviews.map(review => (
              <div 
                key={review.id} 
                className={`glass dark:glass-dark rounded-2xl p-5 shadow-soft border-l-4 transition-all duration-300 ${
                  review.status === "approved" ? "border-l-emerald-500" :
                  review.status === "rejected" ? "border-l-red-500" :
                  "border-l-amber-500 animate-pulse-slow"
                }`}
              >
                <div className="flex flex-col md:flex-row justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-ink dark:text-white text-sm">{review.customerName}</span>
                      <span className="text-xs text-muted-foreground">{review.date}</span>
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        review.status === "approved" ? "bg-emerald-500/10 text-emerald-600" :
                        review.status === "rejected" ? "bg-red-500/10 text-red-600" :
                        "bg-amber-500/10 text-amber-600"
                      }`}>
                        {review.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="text-xs text-muted-foreground">Reviewed:</span>
                      <span className="text-xs font-semibold text-rose-gold">{review.productName}</span>
                    </div>

                    <div className="flex text-gold gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-3.5 h-3.5 ${i < review.rating ? "fill-current" : "opacity-30"}`} 
                        />
                      ))}
                    </div>

                    <p className="text-sm text-ink dark:text-gray-300 italic pt-1">"{review.comment}"</p>
                  </div>

                  {/* Action buttons */}
                  <div className="flex items-start justify-end gap-2">
                    {review.status === "pending" && (
                      <>
                        <button 
                          onClick={() => handleApprove(review.id)}
                          disabled={!canModifyReviews}
                          className="p-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 rounded-xl transition-colors disabled:opacity-50"
                          title="Approve Review"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleReject(review.id)}
                          disabled={!canModifyReviews}
                          className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-xl transition-colors disabled:opacity-50"
                          title="Reject Review"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </>
                    )}
                    <button 
                      onClick={() => handleDelete(review.id)}
                      disabled={!canModifyReviews}
                      className="p-2 bg-black/5 dark:bg-white/5 hover:bg-red-500/10 text-muted-foreground hover:text-red-500 rounded-xl transition-colors disabled:opacity-50"
                      title="Delete Review"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="py-8 text-center text-muted-foreground text-sm glass dark:glass-dark rounded-2xl shadow-soft">No customer reviews listed in database.</div>
          )}
        </div>
      </div>
    </div>
  );
};
