import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useState } from "react";
import { Heart, Share2, Truck, Shield, Sparkles, Star, Minus, Plus, ShoppingBag } from "lucide-react";
import { productById, PRODUCTS } from "@/lib/products";
import { useI18n } from "@/lib/i18n";
import { useCurrency } from "@/lib/currency";
import { useStore } from "@/lib/store";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const product = productById(params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    return {
      meta: [
        { title: `${p?.name_en ?? "Product"} — Jamaly` },
        { name: "description", content: p?.description_en ?? "" },
        { property: "og:title", content: p?.name_en ?? "" },
        { property: "og:description", content: p?.tagline_en ?? "" },
        { property: "og:image", content: p?.image ?? "" },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { lang, t } = useI18n();
  const { format } = useCurrency();
  const { addToCart, toggleWishlist, inWishlist } = useStore();
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<"benefits" | "ingredients" | "usage">("benefits");

  const name = lang === "ar" ? product.name_ar : product.name_en;
  const desc = lang === "ar" ? product.description_ar : product.description_en;
  const benefits = lang === "ar" ? product.benefits_ar : product.benefits_en;
  const related = PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);

  return (
    <div>
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8">
        <nav className="text-xs text-muted-foreground mb-6">
          <Link to="/" className="hover:text-ink">{lang === "ar" ? "الرئيسية" : "Home"}</Link>
          <span className="mx-2">/</span>
          <Link to="/category/$slug" params={{ slug: product.category }} className="hover:text-ink capitalize">{product.category}</Link>
          <span className="mx-2">/</span>
          <span className="text-ink">{name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-32 self-start"
          >
            <div className="aspect-square rounded-3xl overflow-hidden bg-blush/40 shadow-luxury">
              <img src={product.image} alt={name} className="w-full h-full object-cover" />
            </div>
            <div className="grid grid-cols-4 gap-3 mt-4">
              {[product.image, product.image, product.image, product.image].map((src, i) => (
                <div key={i} className="aspect-square rounded-xl overflow-hidden bg-blush/30 cursor-pointer border-2 border-transparent hover:border-rose-gold transition">
                  <img src={src} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <div>
              {product.badge_en && (
                <span className="inline-block text-[10px] uppercase tracking-widest bg-ink text-cream px-3 py-1 rounded-full mb-4">
                  {lang === "ar" ? product.badge_ar : product.badge_en}
                </span>
              )}
              <h1 className="font-display text-4xl lg:text-5xl leading-tight">{name}</h1>
              <p className="text-muted-foreground mt-2">{lang === "ar" ? product.tagline_ar : product.tagline_en}</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex gap-0.5">{[1,2,3,4,5].map((i) => <Star key={i} className={`size-4 ${i <= Math.round(product.rating) ? "fill-gold text-gold" : "text-muted-foreground/30"}`} />)}</div>
              <span className="text-sm font-medium">{product.rating}</span>
              <span className="text-sm text-muted-foreground">· {product.reviewCount.toLocaleString()} {lang === "ar" ? "تقييم" : "reviews"}</span>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="font-display text-4xl">{format(product.price, lang)}</span>
              {product.compareAt && (
                <>
                  <span className="text-lg text-muted-foreground line-through">{format(product.compareAt, lang)}</span>
                  <span className="text-xs bg-rose-gold text-white px-2 py-0.5 rounded-full">
                    {lang === "ar" ? `وفّري ${Math.round((1 - product.price / product.compareAt) * 100)}%` : `Save ${Math.round((1 - product.price / product.compareAt) * 100)}%`}
                  </span>
                </>
              )}
            </div>

            <p className="text-base text-muted-foreground leading-relaxed">{desc}</p>

            <div className="flex items-center gap-4 pt-2">
              <div className="flex items-center gap-2 border rounded-full">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="size-11 grid place-items-center hover:text-rose-gold"><Minus className="size-4" /></button>
                <span className="w-8 text-center font-medium">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} className="size-11 grid place-items-center hover:text-rose-gold"><Plus className="size-4" /></button>
              </div>
              <button
                onClick={() => addToCart(product.id, qty)}
                className="flex-1 bg-ink text-cream py-4 rounded-full text-sm uppercase tracking-widest font-medium hover:bg-rose-gold transition flex items-center justify-center gap-2"
              >
                <ShoppingBag className="size-4" /> {t("product.addToCart")}
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                className="size-14 rounded-full border border-border grid place-items-center hover:border-rose-gold transition"
                aria-label="Wishlist"
              >
                <Heart className={`size-5 ${inWishlist(product.id) ? "fill-rose-gold text-rose-gold" : ""}`} />
              </button>
            </div>

            <button className="w-full border border-ink py-4 rounded-full text-sm uppercase tracking-widest font-medium hover:bg-ink hover:text-cream transition">
              {t("product.buyNow")}
            </button>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t">
              {[
                { Icon: Truck, label: t("trust.shipping") },
                { Icon: Shield, label: t("trust.returns") },
                { Icon: Sparkles, label: t("trust.gift") },
              ].map(({ Icon, label }) => (
                <div key={label} className="flex flex-col items-center text-center gap-2">
                  <Icon className="size-5 text-rose-gold" />
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</span>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t">
              <div className="flex gap-2 mb-4 border-b">
                {[
                  { key: "benefits" as const, label: t("product.benefits") },
                  { key: "ingredients" as const, label: t("product.ingredients") },
                  { key: "usage" as const, label: t("product.usage") },
                ].map(({ key, label }) => (
                  <button key={key} onClick={() => setTab(key)}
                    className={`px-4 py-3 text-sm uppercase tracking-widest border-b-2 transition ${tab === key ? "border-ink text-ink" : "border-transparent text-muted-foreground"}`}>
                    {label}
                  </button>
                ))}
              </div>
              <div className="text-sm text-muted-foreground leading-relaxed">
                {tab === "benefits" && (
                  <ul className="space-y-2">
                    {benefits.map((b: string, i: number) => <li key={i} className="flex gap-3"><span className="text-rose-gold">✦</span>{b}</li>)}
                  </ul>
                )}
                {tab === "ingredients" && <p>{lang === "ar" ? product.ingredients_ar : product.ingredients_en}</p>}
                {tab === "usage" && <p>{lang === "ar" ? product.usage_ar : product.usage_en}</p>}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="max-w-[1400px] mx-auto px-4 lg:px-8 py-24">
          <h2 className="font-display text-3xl lg:text-4xl mb-10">{t("product.related")}</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </section>
      )}
    </div>
  );
}
