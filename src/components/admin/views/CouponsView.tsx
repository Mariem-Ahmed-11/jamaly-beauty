import React, { useState } from "react";
import { useAdminStore } from "../AdminStore";
import { Ticket, Plus, Trash2, Calendar, Lock, X } from "lucide-react";
import { toast } from "sonner";

export const CouponsView: React.FC = () => {
  const { coupons, addCoupon, deleteCoupon, activeRole } = useAdminStore();
  const [isAddOpen, setIsAddOpen] = useState(false);
  
  const [code, setCode] = useState("");
  const [type, setType] = useState<"percentage" | "fixed">("percentage");
  const [value, setValue] = useState(0);
  const [minSpend, setMinSpend] = useState(0);
  const [expiry, setExpiry] = useState("");

  const canModifyCoupons = activeRole === "Super Admin" || activeRole === "Manager";

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canModifyCoupons) {
      toast.error("Access Denied: Customer Support roles cannot create coupons.");
      return;
    }

    if (!code || !value || !expiry) {
      toast.error("Please fill all required coupon fields.");
      return;
    }

    addCoupon({
      code: code.toUpperCase().replace(/\s+/g, ""),
      type,
      value: Number(value),
      minSpend: Number(minSpend),
      expiry,
      status: "active",
    });

    setIsAddOpen(false);
    setCode("");
    setValue(0);
    setMinSpend(0);
    setExpiry("");
    toast.success("Coupon code created successfully!");
  };

  const handleDelete = (id: string) => {
    if (!canModifyCoupons) {
      toast.error("Access Denied: Customer Support roles cannot delete coupons.");
      return;
    }
    if (confirm("Are you sure you want to deactivate and delete this coupon?")) {
      deleteCoupon(id);
      toast.success("Coupon deleted successfully.");
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight text-ink dark:text-cream">Coupons & Discounts</h1>
          <p className="text-muted-foreground mt-1">Manage store promotional codes and client incentives.</p>
        </div>

        <button
          onClick={() => {
            if (!canModifyCoupons) {
              toast.error("Access Denied: Support roles cannot add coupons.");
              return;
            }
            setIsAddOpen(true);
          }}
          className="bg-ink text-cream hover:bg-ink/90 dark:bg-cream dark:text-ink dark:hover:bg-cream/90 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition shadow-soft"
        >
          <Plus className="w-4 h-4" />
          <span>Create Coupon</span>
        </button>
      </div>

      {!canModifyCoupons && (
        <div className="p-3 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-xl flex items-center gap-2 text-xs">
          <Lock className="w-3.5 h-3.5" />
          <span>Security limitation: Coupon parameters are read-only for Support Role.</span>
        </div>
      )}

      {/* Coupons grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {coupons.map((coupon) => (
          <div key={coupon.id} className="glass dark:glass-dark rounded-2xl p-6 shadow-soft flex flex-col justify-between border-dashed border-2 border-border/50 relative overflow-hidden group">
            {/* Ticket cutout notches */}
            <div className="absolute top-1/2 -left-3 w-6 h-6 rounded-full bg-background border-r border-border/50 transform -translate-y-1/2" />
            <div className="absolute top-1/2 -right-3 w-6 h-6 rounded-full bg-background border-l border-border/50 transform -translate-y-1/2" />
            
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <span className="bg-rose-gold/10 text-rose-gold font-mono font-bold tracking-wider text-sm px-3 py-1 rounded-lg border border-rose-gold/20">
                  {coupon.code}
                </span>
                <button 
                  onClick={() => handleDelete(coupon.id)}
                  className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-500/10 text-red-500 rounded-lg transition duration-200"
                  title="Delete Coupon"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div>
                <h3 className="text-2xl font-bold font-sans text-ink dark:text-white">
                  {coupon.type === "percentage" ? `${coupon.value}% Off` : `$${coupon.value} Off`}
                </h3>
                <p className="text-xs text-muted-foreground mt-1">Min. Purchase: ${coupon.minSpend}</p>
              </div>
            </div>

            <div className="border-t border-border/50 border-dashed pt-4 mt-6 flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-muted-foreground flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  Expires: {coupon.expiry}
                </span>
                <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                  coupon.status === "active" ? "bg-emerald-500/10 text-emerald-600" : "bg-gray-500/10 text-gray-600"
                }`}>
                  {coupon.status}
                </span>
              </div>
              <div className="flex justify-between text-xs text-muted-foreground border-t border-border/20 pt-2 mt-1">
                <span>Usage count</span>
                <span className="font-semibold text-ink dark:text-cream">{coupon.usages} orders</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      {isAddOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="glass dark:glass-dark bg-background rounded-3xl w-full max-w-md overflow-hidden shadow-luxury p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold font-display text-ink dark:text-cream">Create Promo Coupon</h2>
              <button onClick={() => setIsAddOpen(false)} className="text-muted-foreground hover:text-ink"><X className="w-5 h-5" /></button>
            </div>
            
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-muted-foreground uppercase">Coupon Code *</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. SUMMER25"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm font-mono text-ink dark:text-cream"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">Discount Type</label>
                  <select 
                    value={type}
                    onChange={(e) => setType(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm text-ink dark:text-cream"
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed ($)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">Discount Value *</label>
                  <input 
                    type="number" 
                    required
                    min="0"
                    placeholder="e.g. 20"
                    value={value || ""}
                    onChange={(e) => setValue(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm text-ink dark:text-cream"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">Min. Spend ($)</label>
                  <input 
                    type="number" 
                    min="0"
                    placeholder="e.g. 50"
                    value={minSpend || ""}
                    onChange={(e) => setMinSpend(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm text-ink dark:text-cream"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">Expiry Date *</label>
                  <input 
                    type="date" 
                    required
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm text-ink dark:text-cream"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-border">
                <button 
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="px-4 py-2 border border-border rounded-xl text-sm font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition text-ink dark:text-cream"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="bg-ink text-cream hover:bg-ink/90 dark:bg-cream dark:text-ink dark:hover:bg-cream/90 px-6 py-2 rounded-xl text-sm font-semibold transition"
                >
                  Create Code
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
