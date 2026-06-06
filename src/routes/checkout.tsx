import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { useStore } from "@/lib/store";
import { productById } from "@/lib/products";
import { useI18n } from "@/lib/i18n";
import { useCurrency } from "@/lib/currency";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout — Jamaly" }] }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const { cart, clearCart } = useStore();
  const { t, lang } = useI18n();
  const { format } = useCurrency();
  const [done, setDone] = useState(false);

  const items = cart.map((c) => ({ ...c, product: productById(c.id)! })).filter((i) => i.product);
  const subtotal = items.reduce((s, i) => s + i.product.price * i.qty, 0);

  if (done) {
    return (
      <div className="min-h-[70vh] grid place-items-center px-4">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center max-w-md">
          <CheckCircle2 className="size-16 text-rose-gold mx-auto mb-6" />
          <h1 className="font-display text-4xl mb-3">{t("checkout.success")}</h1>
          <p className="text-muted-foreground mb-8">{lang === "ar" ? "ستصلك رسالة تأكيد بالبريد الإلكتروني." : "A confirmation has been sent to your email."}</p>
          <Link to="/" className="bg-ink text-cream px-8 py-4 rounded-full text-sm uppercase tracking-widest">{lang === "ar" ? "العودة للرئيسية" : "Continue Shopping"}</Link>
        </motion.div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] grid place-items-center text-center px-4">
        <div>
          <p className="text-muted-foreground mb-6">{t("cart.empty")}</p>
          <Link to="/shop" className="bg-ink text-cream px-8 py-4 rounded-full text-sm uppercase tracking-widest">{t("cart.continue")}</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 lg:px-8 py-12">
      <h1 className="font-display text-5xl mb-10 text-center">{t("checkout.title")}</h1>
      <div className="grid lg:grid-cols-[1fr_400px] gap-12">
        <form
          onSubmit={(e) => { e.preventDefault(); clearCart(); setDone(true); }}
          className="space-y-8"
        >
          <Section title={t("checkout.contact")}>
            <Input placeholder={lang === "ar" ? "البريد الإلكتروني" : "Email"} type="email" required />
            <Input placeholder={lang === "ar" ? "الهاتف" : "Phone"} required />
          </Section>
          <Section title={t("checkout.shipping")}>
            <div className="grid grid-cols-2 gap-4">
              <Input placeholder={lang === "ar" ? "الاسم الأول" : "First name"} required />
              <Input placeholder={lang === "ar" ? "اسم العائلة" : "Last name"} required />
            </div>
            <Input placeholder={lang === "ar" ? "العنوان" : "Address"} required />
            <div className="grid grid-cols-2 gap-4">
              <Input placeholder={lang === "ar" ? "المدينة" : "City"} required />
              <Input placeholder={lang === "ar" ? "الرمز البريدي" : "Postal code"} required />
            </div>
          </Section>
          <Section title={t("checkout.payment")}>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {["Visa", "Mastercard", "Apple Pay", "COD"].map((m) => (
                <label key={m} className="border rounded-xl p-3 text-center text-sm cursor-pointer has-[:checked]:border-rose-gold has-[:checked]:bg-blush/40">
                  <input type="radio" name="pay" defaultChecked={m === "Visa"} className="sr-only" />
                  {m}
                </label>
              ))}
            </div>
            <Input placeholder={lang === "ar" ? "رقم البطاقة" : "Card number"} />
            <div className="grid grid-cols-2 gap-4">
              <Input placeholder="MM/YY" />
              <Input placeholder="CVC" />
            </div>
          </Section>
          <button type="submit" className="w-full bg-ink text-cream py-4 rounded-full text-sm uppercase tracking-widest font-medium hover:bg-rose-gold transition">
            {t("checkout.place")} · {format(subtotal, lang)}
          </button>
        </form>

        <aside className="lg:sticky lg:top-32 self-start bg-blush/30 rounded-3xl p-6 space-y-4 h-fit">
          {items.map((i) => (
            <div key={i.id} className="flex gap-3 items-center">
              <img src={i.product.image} className="size-16 rounded-xl object-cover" alt="" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">{lang === "ar" ? i.product.name_ar : i.product.name_en}</div>
                <div className="text-xs text-muted-foreground">× {i.qty}</div>
              </div>
              <div className="text-sm font-medium">{format(i.product.price * i.qty, lang)}</div>
            </div>
          ))}
          <div className="border-t pt-4 space-y-2 text-sm">
            <div className="flex justify-between"><span>{t("cart.subtotal")}</span><span>{format(subtotal, lang)}</span></div>
            <div className="flex justify-between"><span>{t("cart.shipping")}</span><span className="text-rose-gold">{t("cart.shipping.free")}</span></div>
            <div className="flex justify-between font-medium text-lg pt-2 border-t"><span>{t("cart.total")}</span><span>{format(subtotal, lang)}</span></div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <h2 className="font-display text-xl">{title}</h2>
      <div className="space-y-3">{children}</div>
    </div>
  );
}
function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className="w-full px-5 py-3.5 rounded-xl border border-border bg-white outline-none focus:border-rose-gold transition" />;
}
