import React, { useState } from "react";
import { useAdminStore, StoreSettings } from "../AdminStore";
import { Settings, Currency, Landmark, Truck, ShieldAlert, Lock } from "lucide-react";
import { toast } from "sonner";

export const SettingsView: React.FC = () => {
  const { settings, updateSettings, activeRole } = useAdminStore();

  const [storeName, setStoreName] = useState(settings.storeName);
  const [currency, setCurrency] = useState(settings.currency);
  const [language, setLanguage] = useState(settings.language);
  const [shippingRate, setShippingRate] = useState(settings.shippingFlatRate);
  const [taxRate, setTaxRate] = useState(settings.taxRate);
  const [twoFactor, setTwoFactor] = useState(settings.twoFactorAuth);

  // ONLY SUPER ADMIN can change settings!
  const canModifySettings = activeRole === "Super Admin";

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canModifySettings) {
      toast.error("Access Denied: Only Super Admin accounts can change general configurations.");
      return;
    }

    updateSettings({
      storeName,
      currency,
      language: language as any,
      shippingFlatRate: Number(shippingRate),
      taxRate: Number(taxRate),
      twoFactorAuth: twoFactor,
    });
    toast.success("Settings updated successfully!");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div>
        <h1 className="text-3xl font-display font-bold tracking-tight text-ink dark:text-cream">Store Settings</h1>
        <p className="text-muted-foreground mt-1">Configure currencies, regional shipping fees, taxes, and admin permissions.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Forms block */}
        <div className="md:col-span-2 glass dark:glass-dark rounded-2xl p-6 shadow-soft space-y-6">
          <form onSubmit={handleSave} className="space-y-6">
            
            {!canModifySettings && (
              <div className="p-3 bg-red-500/10 text-red-500 rounded-xl flex items-center gap-2 text-xs font-semibold">
                <Lock className="w-4 h-4 animate-bounce" />
                <span>Super-Admin privilege required. Manager & Support roles cannot edit global settings.</span>
              </div>
            )}

            {/* Section 1: Store profile */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-ink dark:text-cream uppercase tracking-wider border-b border-border/50 pb-2">
                Store Identity
              </h3>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">Store Title</label>
                  <input 
                    type="text" 
                    disabled={!canModifySettings}
                    value={storeName}
                    onChange={(e) => setStoreName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm text-ink dark:text-cream"
                  />
                </div>
                
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">Store Language</label>
                  <select
                    disabled={!canModifySettings}
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm text-ink dark:text-cream"
                  >
                    <option value="en">English (US)</option>
                    <option value="ar">العربية (Arabic)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Section 2: Financials */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-ink dark:text-cream uppercase tracking-wider border-b border-border/50 pb-2">
                Financials & Localizations
              </h3>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">Base Currency</label>
                  <select
                    disabled={!canModifySettings}
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm text-ink dark:text-cream"
                  >
                    <option value="USD">USD ($)</option>
                    <option value="SAR">SAR (ر.س)</option>
                    <option value="EGP">EGP (ج.م)</option>
                    <option value="AED">AED (د.إ)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">Shipping Rate ($)</label>
                  <input 
                    type="number" 
                    min="0"
                    disabled={!canModifySettings}
                    value={shippingRate}
                    onChange={(e) => setShippingRate(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm text-ink dark:text-cream"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">Value Added Tax (VAT %)</label>
                  <input 
                    type="number" 
                    min="0"
                    max="100"
                    disabled={!canModifySettings}
                    value={taxRate}
                    onChange={(e) => setTaxRate(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm text-ink dark:text-cream"
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Security */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-ink dark:text-cream uppercase tracking-wider border-b border-border/50 pb-2">
                Security Options
              </h3>
              <div className="flex items-center justify-between py-2">
                <div>
                  <h4 className="text-sm font-semibold text-ink dark:text-white">Require Multi-Factor Authentication</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">Prompt all administrative login attempts for MFA key validation.</p>
                </div>
                <input 
                  type="checkbox"
                  disabled={!canModifySettings}
                  checked={twoFactor}
                  onChange={(e) => setTwoFactor(e.target.checked)}
                  className="w-4 h-4 rounded border-border text-rose-gold focus:ring-rose-gold cursor-pointer"
                />
              </div>
            </div>

            <div className="flex justify-end pt-4 border-t border-border/50">
              <button 
                type="submit"
                disabled={!canModifySettings}
                className="bg-ink text-cream hover:bg-ink/90 dark:bg-cream dark:text-ink dark:hover:bg-cream/90 px-6 py-2 rounded-xl text-sm font-semibold transition disabled:opacity-50"
              >
                Save configurations
              </button>
            </div>
          </form>
        </div>

        {/* Roles information */}
        <div className="glass dark:glass-dark rounded-2xl p-6 shadow-soft space-y-4">
          <h3 className="text-lg font-bold text-ink dark:text-cream flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-rose-gold" />
            <span>Role Permissions Ledger</span>
          </h3>

          <div className="space-y-4 text-xs divide-y divide-border/50">
            <div className="pt-2">
              <div className="font-semibold text-rose-gold uppercase tracking-wider">Super Admin</div>
              <p className="text-muted-foreground mt-0.5">Full root access to store database, catalog CRUD, orders refund/cancellation, and global configuration values.</p>
            </div>
            
            <div className="pt-3">
              <div className="font-semibold text-ink dark:text-cream uppercase tracking-wider">Manager</div>
              <p className="text-muted-foreground mt-0.5">Read-write database access. Manage catalog items, catalog categories, moderate reviews, and issue order changes. Global settings are read-only.</p>
            </div>

            <div className="pt-3">
              <div className="font-semibold text-muted-foreground uppercase tracking-wider">Customer Support</div>
              <p className="text-muted-foreground mt-0.5">Read-only transaction lists, stock logs, customer accounts, and campaign clicks. Action buttons (add/delete/refund) are locked.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
