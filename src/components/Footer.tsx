import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Youtube } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function Footer() {
  const { t, lang } = useI18n();
  return (
    <footer className="bg-ink text-cream mt-32">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20">
        <div className="grid lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2 space-y-5">
            <div className="font-display text-3xl">Jamaly <span className="text-gold">| <span lang="ar" dir="rtl">جمالي</span></span></div>
            <p className="text-sm text-cream/70 max-w-md leading-relaxed">{t("footer.about")}</p>
            <div className="flex gap-3 pt-2">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="size-10 rounded-full border border-cream/20 grid place-items-center hover:bg-gold hover:border-gold hover:text-ink transition">
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <div className="font-display text-lg mb-4 text-gold">{t("footer.shop")}</div>
            <ul className="space-y-2 text-sm text-cream/70">
              {(["makeup", "skincare", "haircare", "perfumes", "brushes"] as const).map((s) => (
                <li key={s}><Link to="/category/$slug" params={{ slug: s }} className="hover:text-gold transition">{t(`nav.${s}` as any)}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="font-display text-lg mb-4 text-gold">{t("footer.help")}</div>
            <ul className="space-y-2 text-sm text-cream/70">
              <li>{lang === "ar" ? "خدمة العملاء" : "Customer Care"}</li>
              <li>{lang === "ar" ? "الشحن والإرجاع" : "Shipping & Returns"}</li>
              <li>{lang === "ar" ? "بطاقات الهدايا" : "Gift Cards"}</li>
              <li>{lang === "ar" ? "تتبع الطلب" : "Track Order"}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-cream/10 mt-16 pt-8 flex flex-col sm:flex-row justify-between gap-4 text-xs text-cream/50">
          <div>© {new Date().getFullYear()} Jamaly. {t("footer.rights")}</div>
          <div className="flex gap-6">
            <span>Privacy</span><span>Terms</span><span>Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
