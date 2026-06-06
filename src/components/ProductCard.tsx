import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { type Product } from "@/lib/products";
import { useI18n } from "@/lib/i18n";
import { useCurrency } from "@/lib/currency";
import { useStore } from "@/lib/store";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { lang, t } = useI18n();
  const { format } = useCurrency();
  const { addToCart, toggleWishlist, inWishlist } = useStore();
  const wished = inWishlist(product.id);
  const name = lang === "ar" ? product.name_ar : product.name_en;
  const tagline = lang === "ar" ? product.tagline_ar : product.tagline_en;
  const badge = lang === "ar" ? product.badge_ar : product.badge_en;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: Math.min(index * 0.05, 0.4), ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <div className="relative overflow-hidden rounded-2xl bg-blush/40 aspect-[3/4]">
        <Link to="/product/$id" params={{ id: product.id }}>
          <motion.img
            src={product.image} alt={name}
            className="w-full h-full object-cover"
            initial={false}
            whileHover={{ scale: 1.06 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            loading="lazy"
          />
        </Link>
        {badge && (
          <span className="absolute top-3 start-3 text-[10px] uppercase tracking-widest bg-ink text-cream px-2.5 py-1 rounded-full">{badge}</span>
        )}
        {product.compareAt && (
          <span className="absolute top-3 end-3 text-[10px] uppercase tracking-widest bg-gold text-ink px-2.5 py-1 rounded-full font-medium">
            -{Math.round((1 - product.price / product.compareAt) * 100)}%
          </span>
        )}
        <button
          onClick={(e) => { e.preventDefault(); toggleWishlist(product.id); }}
          className="absolute bottom-3 end-3 size-10 rounded-full glass grid place-items-center hover:scale-110 transition"
          aria-label="Wishlist"
        >
          <Heart className={`size-4 ${wished ? "fill-rose-gold text-rose-gold" : ""}`} />
        </button>

        <div className="absolute inset-x-3 bottom-3 translate-y-12 group-hover:translate-y-0 transition-transform duration-500 opacity-0 group-hover:opacity-100">
          <button
            onClick={() => addToCart(product.id)}
            className="w-full bg-ink text-cream py-3 rounded-full text-xs uppercase tracking-widest font-medium hover:bg-rose-gold transition flex items-center justify-center gap-2"
          >
            <ShoppingBag className="size-4" /> {t("product.addToCart")}
          </button>
        </div>
      </div>

      <div className="mt-4 space-y-1.5 px-1">
        <div className="flex items-center gap-1 text-xs">
          <Star className="size-3 fill-gold text-gold" />
          <span className="font-medium">{product.rating}</span>
          <span className="text-muted-foreground">({product.reviewCount.toLocaleString()})</span>
        </div>
        <Link to="/product/$id" params={{ id: product.id }} className="block">
          <h3 className="font-display text-lg leading-tight hover:text-rose-gold transition">{name}</h3>
        </Link>
        <p className="text-xs text-muted-foreground line-clamp-1">{tagline}</p>
        <div className="flex items-baseline gap-2 pt-1">
          <span className="font-medium">{format(product.price, lang)}</span>
          {product.compareAt && (
            <span className="text-xs text-muted-foreground line-through">{format(product.compareAt, lang)}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
