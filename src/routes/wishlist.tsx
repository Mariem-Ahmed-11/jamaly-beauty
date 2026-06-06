import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { useStore } from "@/lib/store";
import { PRODUCTS } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/wishlist")({
  head: () => ({ meta: [{ title: "Wishlist — Jamaly" }] }),
  component: WishlistPage,
});

function WishlistPage() {
  const { wishlist } = useStore();
  const { t, lang } = useI18n();
  const items = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20">
      <div className="text-center mb-12">
        <Heart className="size-10 mx-auto text-rose-gold mb-4" />
        <h1 className="font-display text-5xl lg:text-6xl">{t("wishlist.title")}</h1>
      </div>
      {items.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-muted-foreground mb-6">{t("wishlist.empty")}</p>
          <Link to="/shop" className="bg-ink text-cream px-8 py-4 rounded-full text-sm uppercase tracking-widest">
            {lang === "ar" ? "ابدئي التسوق" : "Start Shopping"}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {items.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      )}
    </div>
  );
}
