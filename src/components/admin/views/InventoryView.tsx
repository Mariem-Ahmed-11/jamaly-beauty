import React, { useState } from "react";
import { useAdminStore } from "../AdminStore";
import { 
  Search, 
  Boxes, 
  AlertTriangle, 
  TrendingDown, 
  CheckCircle, 
  Plus, 
  RefreshCw, 
  PlusCircle, 
  MinusCircle,
  Lock
} from "lucide-react";
import { toast } from "sonner";

export const InventoryView: React.FC = () => {
  const { products, updateProduct, activeRole } = useAdminStore();
  const [searchTerm, setSearchTerm] = useState("");
  const [stockFilter, setStockFilter] = useState<"all" | "low" | "out">("all");
  const [adjustingStockId, setAdjustingStockId] = useState<string | null>(null);
  const [adjustmentValue, setAdjustmentValue] = useState<number>(0);

  const canModifyInventory = activeRole === "Super Admin" || activeRole === "Manager";

  // Filter products based on search and stock status
  const filteredProducts = products.filter(p => {
    const matchesSearch = 
      p.name_en.toLowerCase().includes(searchTerm.toLowerCase()) || 
      p.sku.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStock = 
      stockFilter === "all" ? true :
      stockFilter === "low" ? (p.stock > 0 && p.stock <= 5) :
      (p.stock === 0);

    return matchesSearch && matchesStock;
  });

  const handleAdjustStock = (id: string, currentStock: number) => {
    if (!canModifyInventory) {
      toast.error("Access Denied: Support roles cannot replenish stock.");
      return;
    }
    const newStock = Math.max(0, currentStock + adjustmentValue);
    updateProduct(id, { stock: newStock });
    toast.success(`Inventory updated. New stock level: ${newStock}`);
    setAdjustingStockId(null);
    setAdjustmentValue(0);
  };

  const totalSKUs = products.length;
  const lowStockCount = products.filter(p => p.stock > 0 && p.stock <= 5).length;
  const outOfStockCount = products.filter(p => p.stock === 0).length;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight text-ink dark:text-cream">Inventory</h1>
          <p className="text-muted-foreground mt-1">Track cosmetic levels, restock alerts, and SKU codes.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search by SKU, name..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm w-64 shadow-soft"
            />
          </div>

          <div className="flex bg-black/5 dark:bg-white/5 p-1 rounded-xl">
            <button
              onClick={() => setStockFilter("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                stockFilter === "all" 
                  ? "bg-white dark:bg-ink text-ink dark:text-cream shadow-sm" 
                  : "text-muted-foreground hover:text-ink dark:hover:text-cream"
              }`}
            >
              All SKUs
            </button>
            <button
              onClick={() => setStockFilter("low")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 ${
                stockFilter === "low" 
                  ? "bg-amber-500/20 text-amber-700 dark:text-amber-400 shadow-sm" 
                  : "text-muted-foreground hover:text-amber-500"
              }`}
            >
              <span>Low Stock</span>
              {lowStockCount > 0 && (
                <span className="bg-amber-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {lowStockCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setStockFilter("out")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 ${
                stockFilter === "out" 
                  ? "bg-red-500/20 text-red-700 dark:text-red-400 shadow-sm" 
                  : "text-muted-foreground hover:text-red-500"
              }`}
            >
              <span>Out of Stock</span>
              {outOfStockCount > 0 && (
                <span className="bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {outOfStockCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Stock Cards Info Row */}
      <div className="grid gap-6 md:grid-cols-3">
        <div className="glass dark:glass-dark rounded-2xl p-5 shadow-soft flex items-center gap-4 border-l-4 border-l-rose-gold">
          <div className="p-3 bg-rose-gold/10 text-rose-gold rounded-xl">
            <Boxes className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Total Tracked SKUs</p>
            <h3 className="text-xl font-bold text-ink dark:text-white">{totalSKUs} items</h3>
          </div>
        </div>

        <div className="glass dark:glass-dark rounded-2xl p-5 shadow-soft flex items-center gap-4 border-l-4 border-l-amber-500">
          <div className="p-3 bg-amber-500/10 text-amber-600 rounded-xl">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Low Stock Warnings</p>
            <h3 className="text-xl font-bold text-ink dark:text-white">{lowStockCount} SKUs</h3>
          </div>
        </div>

        <div className="glass dark:glass-dark rounded-2xl p-5 shadow-soft flex items-center gap-4 border-l-4 border-l-red-500">
          <div className="p-3 bg-red-500/10 text-red-500 rounded-xl">
            <TrendingDown className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Out of Stock Alerts</p>
            <h3 className="text-xl font-bold text-ink dark:text-white">{outOfStockCount} SKUs</h3>
          </div>
        </div>
      </div>

      {!canModifyInventory && (
        <div className="p-3 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-xl flex items-center gap-2 text-xs">
          <Lock className="w-3.5 h-3.5" />
          <span>Security limitation: Restock replenishment controls are locked for Support Role.</span>
        </div>
      )}

      {/* Stock Inventory Table */}
      <div className="glass dark:glass-dark rounded-2xl overflow-hidden shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground bg-black/5 dark:bg-white/5">
                <th className="py-4 px-6">Product Item</th>
                <th className="py-4 px-6">SKU Code</th>
                <th className="py-4 px-6">Category</th>
                <th className="py-4 px-6 text-center">Units Instock</th>
                <th className="py-4 px-6">Restock Status</th>
                <th className="py-4 px-6 text-right">Replenishment Quick Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.length > 0 ? (
                filteredProducts.map(p => (
                  <tr key={p.id} className="border-b border-border/50 text-sm hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                    <td className="py-4 px-6 font-semibold text-ink dark:text-white">{p.name_en}</td>
                    <td className="py-4 px-6 font-mono text-xs text-muted-foreground">{p.sku}</td>
                    <td className="py-4 px-6 uppercase text-xs text-muted-foreground">{p.category}</td>
                    <td className="py-4 px-6 text-center font-bold text-ink dark:text-white">{p.stock}</td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        p.stock === 0 ? "bg-red-500/10 text-red-600 dark:text-red-400" :
                        p.stock <= 5 ? "bg-amber-500/10 text-amber-600 dark:text-amber-400" :
                        "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                      }`}>
                        {p.stock === 0 ? "Stockout Alert" :
                         p.stock <= 5 ? "Replenish Urgent" :
                         "Stock Level Good"}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      {adjustingStockId === p.id ? (
                        <div className="inline-flex items-center gap-2">
                          <input 
                            type="number" 
                            placeholder="+/- Qty"
                            value={adjustmentValue || ""}
                            onChange={(e) => setAdjustmentValue(Number(e.target.value))}
                            className="w-20 px-2 py-1 text-xs border border-border rounded-lg bg-background focus:outline-none focus:ring-1 focus:ring-rose-gold text-center text-ink dark:text-cream"
                          />
                          <button 
                            onClick={() => handleAdjustStock(p.id, p.stock)}
                            className="bg-ink dark:bg-cream text-cream dark:text-ink text-xs px-2.5 py-1 rounded-lg font-semibold"
                          >
                            Save
                          </button>
                          <button 
                            onClick={() => setAdjustingStockId(null)}
                            className="border border-border text-xs px-2.5 py-1 rounded-lg text-ink dark:text-cream"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button 
                          onClick={() => {
                            if (!canModifyInventory) {
                              toast.error("Access Denied: Support roles cannot replenish stock.");
                              return;
                            }
                            setAdjustingStockId(p.id);
                          }}
                          className="p-1.5 hover:bg-rose-gold/10 text-rose-gold rounded-lg transition-colors inline-flex items-center gap-1.5 text-xs font-medium"
                        >
                          <RefreshCw className="w-4 h-4" />
                          <span>Replenish Stock</span>
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-muted-foreground text-sm">No items found matching the selected warning filter.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
