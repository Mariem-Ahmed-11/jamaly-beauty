import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { PRODUCTS, CATEGORIES, type CategorySlug } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop All — Jamaly" },
      { name: "description", content: "Explore the complete Jamaly collection of luxury makeup, skincare, fragrance and beauty tools." },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const { t, lang } = useI18n();
  const [sort, setSort] = useState<"featured" | "priceAsc" | "priceDesc" | "new">("featured");
  const [cats, setCats] = useState<Set<CategorySlug>>(new Set());
  const [maxPrice, setMaxPrice] = useState(200);

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) => p.price <= maxPrice);
    if (cats.size) list = list.filter((p) => cats.has(p.category));
    if (sort === "priceAsc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "priceDesc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "new") list = [...list].sort((a, b) => Number(b.newArrival) - Number(a.newArrival));
    return list;
  }, [sort, cats, maxPrice]);

  const toggle = (c: CategorySlug) => {
    setCats((prev) => {
      const next = new Set(prev);
      next.has(c) ? next.delete(c) : next.add(c);
      return next;
    });
  };

  return (
    <div className="bg-gradient-to-b from-blush/20 to-transparent">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16">
        <div className="text-center mb-12">
          <div className="text-xs uppercase tracking-[0.3em] text-rose-gold mb-3">{lang === "ar" ? "كل المنتجات" : "The Collection"}</div>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl">{lang === "ar" ? "تسوقي جمالي" : "Shop Jamaly"}</h1>
        </div>

        <div className="grid lg:grid-cols-[260px_1fr] gap-8">
          <aside className="space-y-8 lg:sticky lg:top-32 self-start">
            <div className="flex items-center gap-2"><SlidersHorizontal className="size-4" /><h3 className="font-display text-xl">{t("filter.title")}</h3></div>

            <div>
              <div className="text-xs uppercase tracking-widest mb-3">{t("filter.category")}</div>
              <div className="space-y-2">
                {CATEGORIES.map((c) => (
                  <label key={c.slug} className="flex items-center gap-3 cursor-pointer text-sm">
                    <input type="checkbox" checked={cats.has(c.slug)} onChange={() => toggle(c.slug)} className="accent-ink" />
                    <span>{lang === "ar" ? c.ar : c.en}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs uppercase tracking-widest mb-3 flex justify-between"><span>{t("filter.price")}</span><span>${maxPrice}</span></div>
              <input type="range" min={20} max={200} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="w-full accent-rose-gold" />
            </div>
          </aside>

          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="text-sm text-muted-foreground">{filtered.length} {lang === "ar" ? "منتج" : "products"}</div>
              <select value={sort} onChange={(e) => setSort(e.target.value as any)} className="bg-white border border-border rounded-full px-4 py-2 text-sm">
                <option value="featured">{t("sort.featured")}</option>
                <option value="new">{t("sort.new")}</option>
                <option value="priceAsc">{t("sort.priceAsc")}</option>
                <option value="priceDesc">{t("sort.priceDesc")}</option>
              </select>
            </div>
            {filtered.length === 0 ? (
              <div className="text-center py-20 text-muted-foreground">
                <p className="mb-4">{lang === "ar" ? "لا توجد نتائج" : "No products match your filters"}</p>
                <Link to="/shop" className="underline">{lang === "ar" ? "إعادة ضبط" : "Reset"}</Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                {filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
