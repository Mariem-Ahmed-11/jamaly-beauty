import { AnimatePresence, motion } from "motion/react";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useStore } from "@/lib/store";
import { useI18n } from "@/lib/i18n";
import { useCurrency } from "@/lib/currency";
import { productById } from "@/lib/products";

export function CartDrawer() {
  const { cartOpen, setCartOpen, cart, setQty, removeFromCart } = useStore();
  const { t, lang } = useI18n();
  const { format } = useCurrency();

  const items = cart.map((c) => ({ ...c, product: productById(c.id)! })).filter((i) => i.product);
  const subtotal = items.reduce((s, i) => s + i.product.price * i.qty, 0);

  return (
    <AnimatePresence>
      {cartOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] bg-black/40" onClick={() => setCartOpen(false)}>
          <motion.aside
            initial={{ x: lang === "ar" ? "-100%" : "100%" }} animate={{ x: 0 }} exit={{ x: lang === "ar" ? "-100%" : "100%" }}
            transition={{ type: "spring", damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="absolute top-0 bottom-0 end-0 w-full max-w-md bg-background flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="font-display text-2xl">{t("cart.title")}</h2>
              <button onClick={() => setCartOpen(false)}><X className="size-5" /></button>
            </div>

            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
                <ShoppingBag className="size-16 text-muted-foreground/40 mb-4" />
                <p className="text-lg font-display mb-6">{t("cart.empty")}</p>
                <button onClick={() => setCartOpen(false)} className="bg-ink text-cream px-6 py-3 rounded-full text-sm uppercase tracking-widest">
                  {t("cart.continue")}
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-6 space-y-5">
                  {items.map((i) => (
                    <div key={i.id} className="flex gap-4">
                      <img src={i.product.image} alt="" className="size-24 rounded-xl object-cover bg-blush/40" />
                      <div className="flex-1 min-w-0">
                        <div className="font-display text-base leading-tight">{lang === "ar" ? i.product.name_ar : i.product.name_en}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">{lang === "ar" ? i.product.tagline_ar : i.product.tagline_en}</div>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-2 border rounded-full">
                            <button onClick={() => setQty(i.id, i.qty - 1)} className="size-7 grid place-items-center"><Minus className="size-3" /></button>
                            <span className="text-sm w-5 text-center">{i.qty}</span>
                            <button onClick={() => setQty(i.id, i.qty + 1)} className="size-7 grid place-items-center"><Plus className="size-3" /></button>
                          </div>
                          <div className="font-medium text-sm">{format(i.product.price * i.qty, lang)}</div>
                        </div>
                      </div>
                      <button onClick={() => removeFromCart(i.id)} className="text-muted-foreground hover:text-destructive self-start">
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="border-t p-6 space-y-3">
                  <div className="flex justify-between text-sm"><span>{t("cart.subtotal")}</span><span>{format(subtotal, lang)}</span></div>
                  <div className="flex justify-between text-sm"><span>{t("cart.shipping")}</span><span className="text-rose-gold">{t("cart.shipping.free")}</span></div>
                  <div className="flex justify-between font-medium text-lg pt-2 border-t"><span>{t("cart.total")}</span><span>{format(subtotal, lang)}</span></div>
                  <Link to="/checkout" onClick={() => setCartOpen(false)} className="block bg-ink text-cream text-center py-4 rounded-full text-sm uppercase tracking-widest font-medium hover:bg-rose-gold transition">
                    {t("cart.checkout")}
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
