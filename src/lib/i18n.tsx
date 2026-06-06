import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "ar";

const dict = {
  en: {
    "brand.tag": "Luxury Beauty, Reimagined",
    "nav.shop": "Shop",
    "nav.makeup": "Makeup",
    "nav.skincare": "Skincare",
    "nav.haircare": "Haircare",
    "nav.perfumes": "Perfumes",
    "nav.brushes": "Brushes",
    "nav.nails": "Nails",
    "nav.accessories": "Accessories",
    "nav.about": "About",
    "nav.journal": "Journal",
    "nav.cart": "Cart",
    "nav.wishlist": "Wishlist",
    "nav.search": "Search products...",
    "nav.account": "Account",
    "hero.eyebrow": "New Season · Couture Edit",
    "hero.title": "Beauty that feels\nlike couture.",
    "hero.sub": "Curated luxury cosmetics, skincare and fragrance — crafted for the modern woman who wears her confidence.",
    "hero.cta": "Shop the Edit",
    "hero.cta2": "Discover the Story",
    "hero.badge1": "Cruelty Free",
    "hero.badge2": "Dermatologist Tested",
    "hero.badge3": "Free Shipping $75+",
    "section.categories": "Shop by Category",
    "section.categories.sub": "Seven worlds of beauty, one signature aesthetic.",
    "section.trending": "Trending Now",
    "section.trending.sub": "The pieces our community can't stop talking about.",
    "section.bestsellers": "Bestsellers",
    "section.new": "New Arrivals",
    "section.flash": "Flash Edit",
    "section.flash.sub": "48 hours only. Limited edition pieces at exceptional prices.",
    "section.testimonials": "Loved by Thousands",
    "section.newsletter": "Join the Jamaly Atelier",
    "section.newsletter.sub": "Early access to launches, beauty rituals and 10% off your first order.",
    "newsletter.email": "Enter your email",
    "newsletter.subscribe": "Subscribe",
    "product.addToCart": "Add to Cart",
    "product.buyNow": "Buy Now",
    "product.outOfStock": "Out of Stock",
    "product.quickView": "Quick View",
    "product.viewAll": "View All",
    "product.related": "You may also love",
    "product.benefits": "Benefits",
    "product.ingredients": "Ingredients",
    "product.usage": "How to Use",
    "product.reviews": "Reviews",
    "cart.title": "Your Bag",
    "cart.empty": "Your bag is empty",
    "cart.continue": "Continue Shopping",
    "cart.subtotal": "Subtotal",
    "cart.shipping": "Shipping",
    "cart.shipping.free": "Free",
    "cart.total": "Total",
    "cart.checkout": "Proceed to Checkout",
    "wishlist.title": "Your Wishlist",
    "wishlist.empty": "Your wishlist is waiting",
    "checkout.title": "Checkout",
    "checkout.contact": "Contact",
    "checkout.shipping": "Shipping Address",
    "checkout.payment": "Payment",
    "checkout.place": "Place Order",
    "checkout.success": "Thank you. Your order is confirmed.",
    "filter.title": "Refine",
    "filter.price": "Price",
    "filter.category": "Category",
    "filter.sort": "Sort by",
    "sort.featured": "Featured",
    "sort.priceAsc": "Price: Low to High",
    "sort.priceDesc": "Price: High to Low",
    "sort.new": "Newest",
    "footer.about": "Jamaly is a contemporary luxury beauty house. We craft formulas that honor every woman's individuality — from Cairo to Riyadh to Paris.",
    "footer.shop": "Shop",
    "footer.help": "Help",
    "footer.company": "Company",
    "footer.rights": "All rights reserved.",
    "trust.shipping": "Complimentary Shipping",
    "trust.returns": "30-Day Returns",
    "trust.gift": "Luxury Gift Wrap",
    "trust.support": "24/7 Concierge",
  },
  ar: {
    "brand.tag": "جمال فاخر بإطلالة جديدة",
    "nav.shop": "المتجر",
    "nav.makeup": "مكياج",
    "nav.skincare": "العناية بالبشرة",
    "nav.haircare": "العناية بالشعر",
    "nav.perfumes": "عطور",
    "nav.brushes": "فرش المكياج",
    "nav.nails": "أظافر",
    "nav.accessories": "إكسسوارات",
    "nav.about": "عن جمالي",
    "nav.journal": "المجلة",
    "nav.cart": "السلة",
    "nav.wishlist": "المفضلة",
    "nav.search": "ابحثي عن منتج...",
    "nav.account": "حسابي",
    "hero.eyebrow": "موسم جديد · إصدار راقٍ",
    "hero.title": "جمالٌ يلامس\nرُقي الهوت كوتور.",
    "hero.sub": "تشكيلة فاخرة من مستحضرات التجميل والعناية والعطور، صُممت للمرأة العصرية الواثقة بأنوثتها.",
    "hero.cta": "تسوقي التشكيلة",
    "hero.cta2": "اكتشفي القصة",
    "hero.badge1": "خالٍ من القسوة",
    "hero.badge2": "مُختبر طبياً",
    "hero.badge3": "شحن مجاني فوق 75$",
    "section.categories": "تسوقي حسب الفئة",
    "section.categories.sub": "سبعة عوالم من الجمال، بأسلوب واحد مميز.",
    "section.trending": "الأكثر رواجاً",
    "section.trending.sub": "القطع التي يتحدث عنها مجتمعنا.",
    "section.bestsellers": "الأكثر مبيعاً",
    "section.new": "وصل حديثاً",
    "section.flash": "عرض محدود",
    "section.flash.sub": "48 ساعة فقط. قطع إصدار محدود بأسعار استثنائية.",
    "section.testimonials": "محبوبة من الآلاف",
    "section.newsletter": "انضمي إلى أتيليه جمالي",
    "section.newsletter.sub": "وصول مبكر للإطلاقات وخصم 10% على أول طلب.",
    "newsletter.email": "أدخلي بريدك الإلكتروني",
    "newsletter.subscribe": "اشتراك",
    "product.addToCart": "أضيفي إلى السلة",
    "product.buyNow": "اشتري الآن",
    "product.outOfStock": "نفذت الكمية",
    "product.quickView": "عرض سريع",
    "product.viewAll": "عرض الكل",
    "product.related": "قد يعجبك أيضاً",
    "product.benefits": "الفوائد",
    "product.ingredients": "المكونات",
    "product.usage": "طريقة الاستخدام",
    "product.reviews": "التقييمات",
    "cart.title": "سلتك",
    "cart.empty": "سلتك فارغة",
    "cart.continue": "متابعة التسوق",
    "cart.subtotal": "المجموع الفرعي",
    "cart.shipping": "الشحن",
    "cart.shipping.free": "مجاني",
    "cart.total": "الإجمالي",
    "cart.checkout": "إتمام الشراء",
    "wishlist.title": "قائمة المفضلة",
    "wishlist.empty": "قائمة المفضلة فارغة",
    "checkout.title": "إتمام الطلب",
    "checkout.contact": "بيانات التواصل",
    "checkout.shipping": "عنوان الشحن",
    "checkout.payment": "الدفع",
    "checkout.place": "تأكيد الطلب",
    "checkout.success": "شكراً لكِ. تم تأكيد طلبك.",
    "filter.title": "تصفية",
    "filter.price": "السعر",
    "filter.category": "الفئة",
    "filter.sort": "ترتيب حسب",
    "sort.featured": "المميز",
    "sort.priceAsc": "السعر: من الأقل للأعلى",
    "sort.priceDesc": "السعر: من الأعلى للأقل",
    "sort.new": "الأحدث",
    "footer.about": "جمالي دار جمال فاخرة معاصرة. نصنع تركيبات تحتفي بتفرّد كل امرأة — من القاهرة إلى الرياض إلى باريس.",
    "footer.shop": "المتجر",
    "footer.help": "المساعدة",
    "footer.company": "الشركة",
    "footer.rights": "جميع الحقوق محفوظة.",
    "trust.shipping": "شحن مجاني",
    "trust.returns": "إرجاع خلال 30 يوم",
    "trust.gift": "تغليف فاخر",
    "trust.support": "دعم 24/7",
  },
} as const;

type Key = keyof typeof dict.en;

type Ctx = {
  lang: Lang;
  dir: "ltr" | "rtl";
  setLang: (l: Lang) => void;
  t: (k: Key) => string;
};

const I18nCtx = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = (typeof window !== "undefined" && (localStorage.getItem("jamaly.lang") as Lang)) || null;
    if (saved === "ar" || saved === "en") setLangState(saved);
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    }
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("jamaly.lang", l); } catch {}
  };

  const t = (k: Key) => (dict[lang][k] ?? dict.en[k] ?? k) as string;

  return (
    <I18nCtx.Provider value={{ lang, setLang, dir: lang === "ar" ? "rtl" : "ltr", t }}>
      {children}
    </I18nCtx.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nCtx);
  if (!ctx) throw new Error("useI18n must be inside I18nProvider");
  return ctx;
}
