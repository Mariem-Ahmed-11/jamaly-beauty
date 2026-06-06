import React, { useState } from "react";
import { useAdminStore } from "../AdminStore";
import { FileEdit, Plus, Trash2, Eye, LayoutTemplate, Lock } from "lucide-react";
import { toast } from "sonner";

export const ContentView: React.FC = () => {
  const { activeRole } = useAdminStore();
  const canModifyContent = activeRole === "Super Admin" || activeRole === "Manager";

  const [heroTitleEn, setHeroTitleEn] = useState("Luxury Beauty, Reimagined");
  const [heroTitleAr, setHeroTitleAr] = useState("جمال فاخر، برؤية جديدة");
  const [promoBanner, setPromoBanner] = useState("Free shipping on orders over $75.");

  const handleSaveLayout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canModifyContent) {
      toast.error("Access Denied: Support roles cannot publish website content.");
      return;
    }
    toast.success("Client homepage layouts published and updated!");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div>
        <h1 className="text-3xl font-display font-bold tracking-tight text-ink dark:text-cream">Content Management</h1>
        <p className="text-muted-foreground mt-1">Publish hero announcements, promos, and luxury branding elements.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Banner copy editor */}
        <div className="md:col-span-2 glass dark:glass-dark rounded-2xl p-6 shadow-soft space-y-4">
          <h3 className="text-lg font-bold text-ink dark:text-cream flex items-center gap-2">
            <LayoutTemplate className="w-5 h-5 text-rose-gold" />
            <span>Homepage Hero & Promos</span>
          </h3>

          <form onSubmit={handleSaveLayout} className="space-y-4">
            {!canModifyContent && (
              <div className="p-3 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-xl flex items-center gap-2 text-xs">
                <Lock className="w-3.5 h-3.5" />
                <span>Support roles cannot modify storefront copy.</span>
              </div>
            )}

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-muted-foreground uppercase">Hero Headline (EN)</label>
                <input 
                  type="text" 
                  disabled={!canModifyContent}
                  value={heroTitleEn}
                  onChange={(e) => setHeroTitleEn(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm text-ink dark:text-cream"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-muted-foreground uppercase">Hero Headline (AR)</label>
                <input 
                  type="text" 
                  disabled={!canModifyContent}
                  value={heroTitleAr}
                  onChange={(e) => setHeroTitleAr(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm text-right text-ink dark:text-cream"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-muted-foreground uppercase">Promo Announcement Ticker (EN)</label>
              <input 
                type="text" 
                disabled={!canModifyContent}
                value={promoBanner}
                onChange={(e) => setPromoBanner(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm text-ink dark:text-cream"
              />
            </div>

            <div className="flex justify-end pt-4">
              <button 
                type="submit"
                disabled={!canModifyContent}
                className="bg-ink text-cream hover:bg-ink/90 dark:bg-cream dark:text-ink dark:hover:bg-cream/90 px-6 py-2 rounded-xl text-sm font-semibold transition disabled:opacity-50"
              >
                Publish Storefront Changes
              </button>
            </div>
          </form>
        </div>

        {/* Live status previews */}
        <div className="glass dark:glass-dark rounded-2xl p-6 shadow-soft space-y-4">
          <h3 className="text-lg font-bold text-ink dark:text-cream">Storefront Live Preview</h3>
          
          <div className="border border-border rounded-xl p-4 bg-cream/30 dark:bg-ink/30 space-y-3">
            <div className="bg-ink text-cream dark:bg-cream dark:text-ink text-[10px] py-1 text-center font-mono font-medium tracking-wide uppercase rounded">
              {promoBanner}
            </div>
            
            <div className="py-6 text-center space-y-2">
              <h4 className="text-xl font-display font-bold text-ink dark:text-white leading-tight">
                {heroTitleEn}
              </h4>
              <p className="text-xs text-muted-foreground">/ {heroTitleAr}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
