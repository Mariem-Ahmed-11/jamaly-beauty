import { createFileRoute, notFound } from "@tanstack/react-router";
import { CATEGORIES, productsByCategory, type CategorySlug } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { useI18n } from "@/lib/i18n";
import { useState, useMemo } from "react";

export const Route = createFileRoute("/category/$slug")({
  loader: ({ params }) => {
    const cat = CATEGORIES.find((c) => c.slug === params.slug);
    if (!cat) throw notFound();
    return { cat };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.cat.en ?? "Category"} — Jamaly` },
      { name: "description", content: `Shop Jamaly ${loaderData?.cat.en ?? ""}: ${loaderData?.cat.tagline_en ?? ""}` },
    ],
  }),
  component: CategoryPage,
});

function CategoryPage() {
  const { cat } = Route.useLoaderData();
  const { lang, t } = useI18n();
  const [sort, setSort] = useState<"featured" | "priceAsc" | "priceDesc">("featured");
  const products = useMemo(() => {
    const list = productsByCategory(cat.slug as CategorySlug);
    if (sort === "priceAsc") return [...list].sort((a, b) => a.price - b.price);
    if (sort === "priceDesc") return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [cat, sort]);

  return (
    <div>
      <section className={`bg-gradient-to-br ${cat.tone} py-20 lg:py-32`}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 text-center">
          <div className="text-xs uppercase tracking-[0.3em] text-ink/60 mb-4">{lang === "ar" ? cat.tagline_ar : cat.tagline_en}</div>
          <h1 className="font-display text-6xl md:text-7xl lg:text-8xl">{lang === "ar" ? cat.ar : cat.en}</h1>
        </div>
      </section>

      <section className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <div className="text-sm text-muted-foreground">{products.length} {lang === "ar" ? "منتج" : "products"}</div>
          <select value={sort} onChange={(e) => setSort(e.target.value as any)} className="bg-white border border-border rounded-full px-4 py-2 text-sm">
            <option value="featured">{t("sort.featured")}</option>
            <option value="priceAsc">{t("sort.priceAsc")}</option>
            <option value="priceDesc">{t("sort.priceDesc")}</option>
          </select>
        </div>
        {products.length === 0 ? (
          <p className="text-center text-muted-foreground py-20">{lang === "ar" ? "قريباً..." : "Coming soon to this category."}</p>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        )}
      </section>
    </div>
  );
}
