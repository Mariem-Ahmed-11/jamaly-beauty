import React, { useState } from "react";
import { useAdminStore } from "../AdminStore";
import { Megaphone, Plus, Percent, DollarSign, Award, Target, BarChart2, Check } from "lucide-react";
import { toast } from "sonner";

export const MarketingView: React.FC = () => {
  const { campaigns, addCampaign, activeRole } = useAdminStore();
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [name, setName] = useState("");
  const [channel, setChannel] = useState<"Email" | "Social" | "Search" | "Influencer">("Social");
  const [budget, setBudget] = useState(0);

  const canModifyMarketing = activeRole === "Super Admin" || activeRole === "Manager";

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canModifyMarketing) {
      toast.error("Access Denied: Support roles cannot launch campaigns.");
      return;
    }
    if (!name || !budget) {
      toast.error("Please fill campaign name and budget.");
      return;
    }

    addCampaign({
      name,
      channel,
      status: "Active",
      budget: Number(budget),
    });

    setIsAddOpen(false);
    setName("");
    setBudget(0);
    toast.success(`Campaign "${name}" launched!`);
  };

  // Aggregations
  const totalBudget = campaigns.reduce((sum, c) => sum + c.budget, 0);
  const totalSpent = campaigns.reduce((sum, c) => sum + c.spent, 0);
  const totalConversions = campaigns.reduce((sum, c) => sum + c.conversions, 0);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight text-ink dark:text-cream">Marketing Campaigns</h1>
          <p className="text-muted-foreground mt-1">Acquire users and track conversion funnels.</p>
        </div>

        <button
          onClick={() => {
            if (!canModifyMarketing) {
              toast.error("Access Denied: Support roles cannot create campaigns.");
              return;
            }
            setIsAddOpen(true);
          }}
          className="bg-ink text-cream hover:bg-ink/90 dark:bg-cream dark:text-ink dark:hover:bg-cream/90 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition shadow-soft"
        >
          <Plus className="w-4 h-4" />
          <span>Launch Campaign</span>
        </button>
      </div>

      {/* Campaign aggregates */}
      <div className="grid gap-6 md:grid-cols-3">
        <div className="glass dark:glass-dark rounded-2xl p-5 shadow-soft flex items-center gap-4">
          <div className="p-3 bg-indigo-500/10 text-indigo-500 rounded-xl">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Total Allocated Budget</p>
            <h3 className="text-xl font-bold text-ink dark:text-white">
              ${totalBudget.toLocaleString()} / <span className="text-sm font-normal text-muted-foreground">${totalSpent.toLocaleString()} spent</span>
            </h3>
          </div>
        </div>

        <div className="glass dark:glass-dark rounded-2xl p-5 shadow-soft flex items-center gap-4">
          <div className="p-3 bg-purple-500/10 text-purple-500 rounded-xl">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Total Conversions</p>
            <h3 className="text-xl font-bold text-ink dark:text-white">{totalConversions} checkouts</h3>
          </div>
        </div>

        <div className="glass dark:glass-dark rounded-2xl p-5 shadow-soft flex items-center gap-4">
          <div className="p-3 bg-rose-500/10 text-rose-500 rounded-xl">
            <BarChart2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Avg Conversion Rate</p>
            <h3 className="text-xl font-bold text-ink dark:text-white">
              {(campaigns.reduce((sum, c) => sum + (c.clicks ? (c.conversions / c.clicks) * 100 : 0), 0) / (campaigns.length || 1)).toFixed(2)}%
            </h3>
          </div>
        </div>
      </div>

      {/* Campaigns list */}
      <div className="glass dark:glass-dark rounded-2xl overflow-hidden shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground bg-black/5 dark:bg-white/5">
                <th className="py-4 px-6">Campaign</th>
                <th className="py-4 px-6">Channel</th>
                <th className="py-4 px-6">Budget Status</th>
                <th className="py-4 px-6">Traffic (Clicks)</th>
                <th className="py-4 px-6">Conversions</th>
                <th className="py-4 px-6">CTR %</th>
                <th className="py-4 px-6 text-right">Status</th>
              </tr>
            </thead>
            <tbody>
              {campaigns.map((c) => {
                const ctr = c.clicks ? ((c.conversions / c.clicks) * 100).toFixed(1) : "0.0";
                return (
                  <tr key={c.id} className="border-b border-border/50 text-sm hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                    <td className="py-4 px-6 font-semibold text-ink dark:text-white">{c.name}</td>
                    <td className="py-4 px-6">
                      <span className="text-xs font-semibold text-muted-foreground bg-black/5 dark:bg-white/5 px-2.5 py-1 rounded-lg">
                        {c.channel}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="font-semibold text-ink dark:text-white">${c.spent.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">Budget: ${c.budget.toLocaleString()}</div>
                    </td>
                    <td className="py-4 px-6 text-muted-foreground font-mono text-xs">{c.clicks.toLocaleString()}</td>
                    <td className="py-4 px-6 font-semibold text-ink dark:text-white">{c.conversions.toLocaleString()}</td>
                    <td className="py-4 px-6 text-rose-gold font-bold">{ctr}%</td>
                    <td className="py-4 px-6 text-right">
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-semibold ${
                        c.status === "Active" ? "bg-emerald-500/10 text-emerald-600" : "bg-gray-500/10 text-gray-600"
                      }`}>
                        {c.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Modal */}
      {isAddOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="glass dark:glass-dark bg-background rounded-3xl w-full max-w-md overflow-hidden shadow-luxury p-6 space-y-4">
            <h2 className="text-xl font-bold font-display text-ink dark:text-cream">Launch Promo Campaign</h2>
            
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-muted-foreground uppercase">Campaign Name *</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Ramadan Glow Promo"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm text-ink dark:text-cream"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">Channel</label>
                  <select 
                    value={channel}
                    onChange={(e) => setChannel(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm text-ink dark:text-cream"
                  >
                    <option value="Social">Social Media (Insta/TikTok)</option>
                    <option value="Email">Email Newsletter</option>
                    <option value="Search">Google Search Ads</option>
                    <option value="Influencer">Influencer Giftings</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">Budget ($) *</label>
                  <input 
                    type="number" 
                    required
                    min="0"
                    placeholder="e.g. 1500"
                    value={budget || ""}
                    onChange={(e) => setBudget(Number(e.target.value))}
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
                  Launch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
