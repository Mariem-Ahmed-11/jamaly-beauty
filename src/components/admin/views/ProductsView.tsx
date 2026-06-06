import React, { useState } from "react";
import { useAdminStore, AdminProduct } from "../AdminStore";
import { CATEGORIES } from "@/lib/products";
import { 
  Search, 
  Plus, 
  Edit2, 
  Copy, 
  Trash2, 
  AlertTriangle,
  FolderOpen,
  X,
  FileImage,
  Lock
} from "lucide-react";
import { toast } from "sonner";

export const ProductsView: React.FC = () => {
  const { 
    products, 
    addProduct, 
    updateProduct, 
    deleteProduct, 
    duplicateProduct,
    activeRole 
  } = useAdminStore();

  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  
  // Modals state
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(null);
  
  // Form state
  const [formNameEn, setFormNameEn] = useState("");
  const [formNameAr, setFormNameAr] = useState("");
  const [formDescEn, setFormDescEn] = useState("");
  const [formDescAr, setFormDescAr] = useState("");
  const [formTaglineEn, setFormTaglineEn] = useState("");
  const [formTaglineAr, setFormTaglineAr] = useState("");
  const [formCategory, setFormCategory] = useState<string>("makeup");
  const [formBrand, setFormBrand] = useState("");
  const [formSku, setFormSku] = useState("");
  const [formPrice, setFormPrice] = useState(0);
  const [formCompareAt, setFormCompareAt] = useState<number | undefined>(undefined);
  const [formStock, setFormStock] = useState(0);
  const [formStatus, setFormStatus] = useState<"active" | "draft">("active");
  const [formVariants, setFormVariants] = useState<string>("");

  // Check Permissions
  const canModifyCatalog = activeRole === "Super Admin" || activeRole === "Manager";

  // Filtered products
  const filteredProducts = products.filter(p => {
    const matchesSearch = 
      p.name_en.toLowerCase().includes(searchTerm.toLowerCase()) || 
      p.name_ar.includes(searchTerm) || 
      p.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.brand.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = categoryFilter === "All" || p.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  const resetForm = () => {
    setFormNameEn("");
    setFormNameAr("");
    setFormDescEn("");
    setFormDescAr("");
    setFormTaglineEn("");
    setFormTaglineAr("");
    setFormCategory("makeup");
    setFormBrand("");
    setFormSku("");
    setFormPrice(0);
    setFormCompareAt(undefined);
    setFormStock(0);
    setFormStatus("active");
    setFormVariants("");
  };

  const populateForm = (p: AdminProduct) => {
    setFormNameEn(p.name_en);
    setFormNameAr(p.name_ar);
    setFormDescEn(p.description_en);
    setFormDescAr(p.description_ar);
    setFormTaglineEn(p.tagline_en);
    setFormTaglineAr(p.tagline_ar);
    setFormCategory(p.category);
    setFormBrand(p.brand);
    setFormSku(p.sku);
    setFormPrice(p.price);
    setFormCompareAt(p.compareAt);
    setFormStock(p.stock);
    setFormStatus(p.status);
    
    // Convert variants array to comma separated string
    const variantsStr = p.variants.map(v => `${v.name}:${v.values.join(",")}`).join(";");
    setFormVariants(variantsStr);
  };

  const parseVariants = (str: string) => {
    if (!str.trim()) return [];
    try {
      return str.split(";").map(part => {
        const [name, valuesStr] = part.split(":");
        return {
          name: name.trim(),
          values: valuesStr.split(",").map(v => v.trim()),
        };
      });
    } catch (e) {
      console.error(e);
      return [];
    }
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canModifyCatalog) {
      toast.error("Access Denied: Customer Support roles cannot add products.");
      return;
    }
    
    if (!formNameEn || !formPrice) {
      toast.error("Please fill name and price.");
      return;
    }

    addProduct({
      name_en: formNameEn,
      name_ar: formNameAr,
      tagline_en: formTaglineEn,
      tagline_ar: formTaglineAr,
      description_en: formDescEn,
      description_ar: formDescAr,
      benefits_en: [],
      benefits_ar: [],
      ingredients_en: "",
      ingredients_ar: "",
      usage_en: "",
      usage_ar: "",
      price: Number(formPrice),
      compareAt: formCompareAt ? Number(formCompareAt) : undefined,
      category: formCategory as any,
      image: "", // Mock empty image
      rating: 5,
      reviewCount: 0,
      stock: Number(formStock),
      sku: formSku,
      brand: formBrand,
      status: formStatus,
      variants: parseVariants(formVariants),
    });

    setIsAddOpen(false);
    resetForm();
    toast.success("Product created successfully!");
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canModifyCatalog) {
      toast.error("Access Denied: Customer Support roles cannot edit products.");
      return;
    }

    if (!editingProduct) return;

    updateProduct(editingProduct.id, {
      name_en: formNameEn,
      name_ar: formNameAr,
      tagline_en: formTaglineEn,
      tagline_ar: formTaglineAr,
      description_en: formDescEn,
      description_ar: formDescAr,
      price: Number(formPrice),
      compareAt: formCompareAt ? Number(formCompareAt) : undefined,
      category: formCategory as any,
      stock: Number(formStock),
      sku: formSku,
      brand: formBrand,
      status: formStatus,
      variants: parseVariants(formVariants),
    });

    setEditingProduct(null);
    resetForm();
    toast.success("Product updated successfully!");
  };

  const handleDelete = (id: string) => {
    if (!canModifyCatalog) {
      toast.error("Access Denied: Customer Support roles cannot delete products.");
      return;
    }
    if (confirm("Are you sure you want to delete this product?")) {
      deleteProduct(id);
      toast.success("Product removed from catalog.");
    }
  };

  const handleDuplicate = (id: string) => {
    if (!canModifyCatalog) {
      toast.error("Access Denied: Customer Support roles cannot duplicate products.");
      return;
    }
    duplicateProduct(id);
    toast.success("Product duplicated successfully.");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold tracking-tight text-ink dark:text-cream">Products</h1>
          <p className="text-muted-foreground mt-1">Manage Jamaly cosmetic formulas and store catalog inventory.</p>
        </div>
        
        {/* Actions bar */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search SKU, name, brand..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm w-64 shadow-soft"
            />
          </div>

          <select 
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-4 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm shadow-soft cursor-pointer text-ink dark:text-cream"
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map(cat => (
              <option key={cat.slug} value={cat.slug}>{cat.en}</option>
            ))}
          </select>

          <button
            onClick={() => {
              if (!canModifyCatalog) {
                toast.error("Access Denied: Support role cannot create items.");
                return;
              }
              resetForm();
              setIsAddOpen(true);
            }}
            className="bg-ink text-cream hover:bg-ink/90 dark:bg-cream dark:text-ink dark:hover:bg-cream/90 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all shadow-soft"
          >
            <Plus className="w-4 h-4" />
            <span>Add Product</span>
          </button>
        </div>
      </div>

      {/* Catalog Table */}
      <div className="glass dark:glass-dark rounded-2xl overflow-hidden shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground bg-black/5 dark:bg-white/5">
                <th className="py-4 px-6">Product</th>
                <th className="py-4 px-6">SKU</th>
                <th className="py-4 px-6">Category</th>
                <th className="py-4 px-6">Price</th>
                <th className="py-4 px-6">Stock</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.length > 0 ? (
                filteredProducts.map((p) => (
                  <tr key={p.id} className="border-b border-border/50 text-sm hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-cream dark:bg-ink overflow-hidden border border-border flex items-center justify-center text-muted-foreground">
                          {p.image ? (
                            <img src={p.image} alt={p.name_en} className="w-full h-full object-cover" />
                          ) : (
                            <FileImage className="w-5 h-5" />
                          )}
                        </div>
                        <div>
                          <div className="font-semibold text-ink dark:text-white flex items-center gap-1.5">
                            <span>{p.name_en}</span>
                            <span className="text-xs text-muted-foreground font-normal">({p.name_ar})</span>
                          </div>
                          <div className="text-xs text-muted-foreground">{p.brand}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 font-mono text-xs text-muted-foreground">{p.sku}</td>
                    <td className="py-4 px-6 text-muted-foreground uppercase text-xs">{p.category}</td>
                    <td className="py-4 px-6">
                      <div className="font-semibold text-ink dark:text-white">${p.price.toFixed(2)}</div>
                      {p.compareAt && (
                        <div className="text-xs text-muted-foreground line-through">${p.compareAt.toFixed(2)}</div>
                      )}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-1.5">
                        <span className={`w-2.5 h-2.5 rounded-full ${
                          p.stock === 0 ? "bg-red-500" :
                          p.stock <= 5 ? "bg-amber-500 animate-pulse" :
                          "bg-emerald-500"
                        }`} />
                        <span className="font-semibold">{p.stock} units</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        p.status === "active" ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" :
                        "bg-gray-500/10 text-gray-600 dark:text-gray-400"
                      }`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right space-x-1.5">
                      <button 
                        onClick={() => {
                          resetForm();
                          populateForm(p);
                          setEditingProduct(p);
                        }}
                        className="p-1.5 hover:bg-black/5 dark:hover:bg-white/5 text-muted-foreground hover:text-ink dark:hover:text-white rounded-lg transition-colors inline-flex items-center"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDuplicate(p.id)}
                        className="p-1.5 hover:bg-black/5 dark:hover:bg-white/5 text-muted-foreground hover:text-ink dark:hover:text-white rounded-lg transition-colors inline-flex items-center"
                        title="Duplicate"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(p.id)}
                        className="p-1.5 hover:bg-red-500/10 text-red-500 rounded-lg transition-colors inline-flex items-center"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-muted-foreground text-sm">No products found in our records.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* CRUD MODAL FOR ADD/EDIT */}
      {(isAddOpen || editingProduct) && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto animate-in fade-in duration-200">
          <div className="glass dark:glass-dark bg-background rounded-3xl w-full max-w-2xl overflow-hidden shadow-luxury max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-xl font-bold font-display text-ink dark:text-cream">
                {isAddOpen ? "Add New Product Blueprint" : "Modify Product Specifications"}
              </h2>
              <button 
                onClick={() => { setIsAddOpen(false); setEditingProduct(null); resetForm(); }}
                className="p-1 hover:bg-black/5 dark:hover:bg-white/5 rounded-full text-muted-foreground hover:text-ink dark:hover:text-cream transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={isAddOpen ? handleCreate : handleUpdate} className="flex-1 overflow-y-auto p-6 space-y-4">
              {!canModifyCatalog && (
                <div className="p-3 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-xl flex items-center gap-2 text-sm mb-2">
                  <Lock className="w-4 h-4" />
                  <span>Permissions Alert: Your Support Role blocks catalog writing actions.</span>
                </div>
              )}

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Product Name (EN) *</label>
                  <input 
                    type="text" 
                    required
                    disabled={!canModifyCatalog}
                    placeholder="e.g. Silk Blush Rose"
                    value={formNameEn}
                    onChange={(e) => setFormNameEn(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm disabled:opacity-50 text-ink dark:text-cream"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Product Name (AR)</label>
                  <input 
                    type="text" 
                    disabled={!canModifyCatalog}
                    placeholder="مثال: أحمر شفاه مخملي"
                    value={formNameAr}
                    onChange={(e) => setFormNameAr(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm text-right disabled:opacity-50 text-ink dark:text-cream"
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Tagline (EN)</label>
                  <input 
                    type="text" 
                    disabled={!canModifyCatalog}
                    placeholder="e.g. 12h matte finish"
                    value={formTaglineEn}
                    onChange={(e) => setFormTaglineEn(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm disabled:opacity-50 text-ink dark:text-cream"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Tagline (AR)</label>
                  <input 
                    type="text" 
                    disabled={!canModifyCatalog}
                    placeholder="مثال: يدوم طويلاً"
                    value={formTaglineAr}
                    onChange={(e) => setFormTaglineAr(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm text-right disabled:opacity-50 text-ink dark:text-cream"
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Category</label>
                  <select 
                    disabled={!canModifyCatalog}
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm disabled:opacity-50 text-ink dark:text-cream"
                  >
                    {CATEGORIES.map(cat => (
                      <option key={cat.slug} value={cat.slug}>{cat.en}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Brand</label>
                  <input 
                    type="text" 
                    disabled={!canModifyCatalog}
                    placeholder="e.g. Jamaly Atelier"
                    value={formBrand}
                    onChange={(e) => setFormBrand(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm disabled:opacity-50 text-ink dark:text-cream"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">SKU</label>
                  <input 
                    type="text" 
                    disabled={!canModifyCatalog}
                    placeholder="e.g. JAM-LIP-ROSE"
                    value={formSku}
                    onChange={(e) => setFormSku(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm font-mono disabled:opacity-50 text-ink dark:text-cream"
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Price ($) *</label>
                  <input 
                    type="number" 
                    required
                    disabled={!canModifyCatalog}
                    min="0"
                    step="0.01"
                    value={formPrice}
                    onChange={(e) => setFormPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm disabled:opacity-50 text-ink dark:text-cream"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Discount Price ($)</label>
                  <input 
                    type="number" 
                    disabled={!canModifyCatalog}
                    min="0"
                    step="0.01"
                    value={formCompareAt || ""}
                    onChange={(e) => setFormCompareAt(e.target.value ? Number(e.target.value) : undefined)}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm disabled:opacity-50 text-ink dark:text-cream"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Stock Level</label>
                  <input 
                    type="number" 
                    disabled={!canModifyCatalog}
                    min="0"
                    value={formStock}
                    onChange={(e) => setFormStock(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm disabled:opacity-50 text-ink dark:text-cream"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</label>
                  <select 
                    disabled={!canModifyCatalog}
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm disabled:opacity-50 text-ink dark:text-cream"
                  >
                    <option value="active">Active</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Product Description (EN)</label>
                <textarea 
                  disabled={!canModifyCatalog}
                  rows={3}
                  placeholder="Detailed formulation details..."
                  value={formDescEn}
                  onChange={(e) => setFormDescEn(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm disabled:opacity-50 text-ink dark:text-cream"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Product Description (AR)</label>
                <textarea 
                  disabled={!canModifyCatalog}
                  rows={3}
                  placeholder="تفاصيل التركيبة بالتفصيل..."
                  value={formDescAr}
                  onChange={(e) => setFormDescAr(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm text-right disabled:opacity-50 text-ink dark:text-cream"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center justify-between">
                  <span>Product Variants</span>
                  <span className="text-[10px] text-muted-foreground font-normal">Format: Name:Val1,Val2;Name2:Val1,Val2</span>
                </label>
                <input 
                  type="text" 
                  disabled={!canModifyCatalog}
                  placeholder="e.g. Color:Classic Rose,Cream Nude;Size:50ml,100ml"
                  value={formVariants}
                  onChange={(e) => setFormVariants(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-rose-gold text-sm font-mono disabled:opacity-50 text-ink dark:text-cream"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-border">
                <button 
                  type="button"
                  onClick={() => { setIsAddOpen(false); setEditingProduct(null); resetForm(); }}
                  className="px-4 py-2 border border-border rounded-xl text-sm font-semibold hover:bg-black/5 dark:hover:bg-white/5 transition text-ink dark:text-cream"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={!canModifyCatalog}
                  className="bg-ink text-cream hover:bg-ink/90 dark:bg-cream dark:text-ink dark:hover:bg-cream/90 px-6 py-2 rounded-xl text-sm font-semibold transition disabled:opacity-50"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
