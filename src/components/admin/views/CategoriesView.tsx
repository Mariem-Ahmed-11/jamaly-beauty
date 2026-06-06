import React, { useState } from "react";
import { useAdminStore } from "../AdminStore";
import { CATEGORIES } from "@/lib/products";
import { Plus, Trash2, FolderPlus, Tag, Lock } from "lucide-react";
import { toast } from "sonner";

export const CategoriesView: React.FC = () => {
  const { products, activeRole } = useAdminStore();
  const [categories, setCategories] = useState(() => CATEGORIES);
  const [isAddOpen, setIsAddOpen] = useState(false);
  
  const [nameEn, setNameEn] = useState("");
  const [nameAr, setNameAr] = useState("");
  const [taglineEn, setTaglineEn] = useState("");
  const [taglineAr, setTaglineAr] = useState("");

  const canModifyCatalog = activeRole === "Super Admin" || activeRole === "Manager";

  const getProductCount = (slug: string) => {
    return products.filter(p => p.category === slug).length;
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canModifyCatalog) {
      toast.error("Access Denied: Customer Support roles cannot modify categories.");
      return;
    }
    if (!nameEn) {
      toast.error("English category name is required.");
      return;
    }

    const slug = nameEn.toLowerCase().replace(/\s+/g, "-");
    const newCat = {
      slug: slug as any,
      en: nameEn,
      ar: nameAr || nameEn,
      tagline_en: taglineEn,
      tagline_ar: taglineAr || taglineEn,
      tone: "from-[#F5EDE5] to-[#E6CFB8]",
    };

    setCategories(prev => [...prev, newCat]);
    setIsAddOpen(false);
    setNameEn("");
    setNameAr("");
    setTaglineEn("");
    setTaglineAr("");
    toast.success(`Category "${nameEn}" added to taxonomy.`);
  };

  const handleDelete = (slug: string) => {
    if (!canModifyCatalog) {
      toast.error("Access Denied: Customer Support roles cannot delete categories.");
      return;
    }

    const linkedProductsCount = getProductCount(slug);
    if (linkedProductsCount > 0) {
      toast.error(`Cannot delete category: ${linkedProductsCount} products are currently assigned to it.`);
      return;
    }

    if (confirm("Are you sure you want to delete this category?")) {
      setCategories(prev => prev.filter(c => c.slug !== slug));
      toast.success("Category deleted.");
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight text-ink dark:text-cream">Categories</h1>
          <p className="text-muted-foreground mt-1">Manage collection taxonomy and product groupings.</p>
        </div>

        <button
          onClick={() => {
            if (!canModifyCatalog) {
              toast.error("Access Denied: Support roles cannot add categories.");
              return;
            }
            setIsAddOpen(true);
          }}
          className="bg-ink text-cream hover:bg-ink/90 dark:bg-cream dark:text-ink dark:hover:bg-cream/90 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition shadow-soft"
        >
          <Plus className="w-4 h-4" />
          <span>Add Category</span>
        </button>
      </div>

      {/* Categories Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => {
          const productCount = getProductCount(cat.slug);
          return (
            <div key={cat.slug} className="glass dark:glass-dark rounded-2xl p-6 shadow-soft hover:shadow-luxury transition-all duration-300 relative group flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="p-3 bg-rose-gold/10 text-rose-gold rounded-xl">
                    <Tag className="w-6 h-6" />
                  </div>
                  <button 
                    onClick={() => handleDelete(cat.slug)}
                    className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-500/10 text-red-500 rounded-lg transition duration-200"
                    title="Delete Category"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div>
                  <h3 className="text-xl font-bold font-sans text-ink dark:text-white flex items-center gap-2">
                    <span>{cat.en}</span>
                    <span className="text-sm font-normal text-muted-foreground">({cat.ar})</span>
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{cat.tagline_en || "No description loaded."}</p>
                </div>
              </div>

              <div className="border-t border-border/50 pt-4 mt-6 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Assigned Products</span>
                <span className="font-semibold text-ink dark:text-white bg-black/5 dark:bg-white/5 px-3 py-1 rounded-full text-xs">
                  {productCount} items
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Modal */}
      {isAddOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="glass dark:glass-dark bg-background rounded-3xl w-full max-w-md overflow-hidden shadow-luxury p-6 space-y-4">
            <h2 className="text-xl font-bold font-display text-ink dark:text-cream">Add Taxonomy Node</h2>
            
            <form onSubmit={handleAdd} className="space-y-4">
              {!canModifyCatalog && (
                <div className="p-3 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-xl flex items-center gap-2 text-xs">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Support roles cannot add categories.</span>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-semibold text-muted-foreground uppercase">Category Name (EN) *</label>
                <input 
                  type="text" 
                  required
                  disabled={!canModifyCatalog}
                  placeholder="e.g. Cleansers"
                  value={nameEn}
                  onChange={(e) => setNameEn(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm text-ink dark:text-cream"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-muted-foreground uppercase">Category Name (AR)</label>
                <input 
                  type="text" 
                  disabled={!canModifyCatalog}
                  placeholder="مثال: منظفات"
                  value={nameAr}
                  onChange={(e) => setNameAr(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm text-right text-ink dark:text-cream"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-muted-foreground uppercase">Tagline Description (EN)</label>
                <input 
                  type="text" 
                  disabled={!canModifyCatalog}
                  placeholder="e.g. Luxurious washes for radiant skin"
                  value={taglineEn}
                  onChange={(e) => setTaglineEn(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm text-ink dark:text-cream"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-muted-foreground uppercase">Tagline Description (AR)</label>
                <input 
                  type="text" 
                  disabled={!canModifyCatalog}
                  placeholder="مثال: غسول فاخر لبشرة مشرقة"
                  value={taglineAr}
                  onChange={(e) => setTaglineAr(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm text-right text-ink dark:text-cream"
                />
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
                  disabled={!canModifyCatalog}
                  className="bg-ink text-cream hover:bg-ink/90 dark:bg-cream dark:text-ink dark:hover:bg-cream/90 px-6 py-2 rounded-xl text-sm font-semibold transition disabled:opacity-50"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
