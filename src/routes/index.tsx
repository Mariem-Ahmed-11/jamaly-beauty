import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight, Sparkles, Shield, Truck, Gift, Star, Quote } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import collectionImg from "@/assets/collection.jpg";
import { useI18n } from "@/lib/i18n";
import { PRODUCTS, CATEGORIES } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jamaly | جمالي — Luxury Beauty, Reimagined" },
      { name: "description", content: "Discover Jamaly: curated luxury cosmetics, skincare, fragrance and tools crafted for the modern woman." },
      { property: "og:title", content: "Jamaly | جمالي" },
      { property: "og:description", content: "Luxury beauty, reimagined." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { t, lang } = useI18n();
  const trending = PRODUCTS.filter((p) => p.trending);
  const bestsellers = PRODUCTS.filter((p) => p.bestseller);
  const newArrivals = PRODUCTS.filter((p) => p.newArrival);
  const flash = PRODUCTS.filter((p) => p.flash);

  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center bg-gradient-to-br from-blush via-cream to-blush-deep/40 overflow-hidden">
        {/* floating decorative blobs */}
        <div className="absolute -top-32 -end-32 size-[500px] rounded-full bg-gradient-to-br from-rose-gold/30 to-transparent blur-3xl" />
        <div className="absolute -bottom-32 -start-32 size-[500px] rounded-full bg-gradient-to-tr from-gold/20 to-transparent blur-3xl" />
        <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 6, repeat: Infinity }} className="absolute top-32 end-[10%] size-24 rounded-full bg-gradient-to-br from-rose-gold/40 to-blush-deep/40 blur-xl hidden lg:block" />
        <motion.div animate={{ y: [0, 25, 0] }} transition={{ duration: 8, repeat: Infinity }} className="absolute bottom-32 start-[8%] size-32 rounded-full bg-gradient-to-br from-gold/30 to-transparent blur-xl hidden lg:block" />

        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-20 grid lg:grid-cols-2 gap-12 items-center relative">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 text-xs uppercase tracking-[0.25em]"
            >
              <Sparkles className="size-3.5 text-rose-gold" />
              <span>{t("hero.eyebrow")}</span>
            </motion.div>

            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[0.95] whitespace-pre-line">
              {t("hero.title").split("\n").map((line, i) => (
                <motion.span
                  key={i} className="block"
                  initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                >
                  {i === 1 ? <em className="not-italic text-gradient-gold">{line}</em> : line}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
              className="mt-8 text-lg text-muted-foreground max-w-xl leading-relaxed"
            >
              {t("hero.sub")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Link to="/shop" className="group bg-ink text-cream px-8 py-4 rounded-full text-sm uppercase tracking-widest font-medium hover:bg-rose-gold transition inline-flex items-center gap-2">
                {t("hero.cta")} <ArrowRight className="size-4 group-hover:translate-x-1 transition rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </Link>
              <Link to="/about" className="px-8 py-4 rounded-full text-sm uppercase tracking-widest font-medium border border-ink/20 hover:border-ink transition">
                {t("hero.cta2")}
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}
              className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs uppercase tracking-widest text-muted-foreground"
            >
              <div className="flex items-center gap-2"><Shield className="size-4 text-rose-gold" />{t("hero.badge1")}</div>
              <div className="flex items-center gap-2"><Sparkles className="size-4 text-rose-gold" />{t("hero.badge2")}</div>
              <div className="flex items-center gap-2"><Truck className="size-4 text-rose-gold" />{t("hero.badge3")}</div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[4/5] max-w-lg mx-auto lg:max-w-none w-full"
          >
            <div className="absolute inset-0 rounded-[2rem] overflow-hidden shadow-luxury">
              <img src={heroImg} alt="Jamaly luxury beauty" className="w-full h-full object-cover" width={1536} height={1536} />
            </div>
            <motion.div
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1 }}
              className="absolute -bottom-6 -start-6 glass rounded-2xl p-4 flex items-center gap-3 shadow-luxury"
            >
              <div className="flex -space-x-2 rtl:space-x-reverse">
                {[1,2,3].map((i) => <div key={i} className="size-8 rounded-full bg-gradient-to-br from-rose-gold to-blush-deep border-2 border-white" />)}
              </div>
              <div>
                <div className="flex gap-0.5">{[1,2,3,4,5].map((i) => <Star key={i} className="size-3 fill-gold text-gold" />)}</div>
                <div className="text-xs text-muted-foreground">{lang === "ar" ? "+50,000 امرأة سعيدة" : "50,000+ happy women"}</div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }}
              className="absolute -top-6 -end-6 glass rounded-2xl p-4 shadow-luxury hidden md:block"
            >
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{lang === "ar" ? "إصدار جديد" : "Just Dropped"}</div>
              <div className="font-display text-lg mt-0.5">Rose Velvet</div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="border-y border-border bg-white">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 py-8">
          {[
            { icon: Truck, key: "trust.shipping" as const },
            { icon: Shield, key: "trust.returns" as const },
            { icon: Gift, key: "trust.gift" as const },
            { icon: Sparkles, key: "trust.support" as const },
          ].map(({ icon: Icon, key }) => (
            <div key={key} className="flex items-center gap-3 justify-center md:justify-start">
              <Icon className="size-5 text-rose-gold" />
              <span className="text-xs uppercase tracking-widest font-medium">{t(key)}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <SectionHeading eyebrow={lang === "ar" ? "عوالم الجمال" : "Beauty universe"} title={t("section.categories")} sub={t("section.categories.sub")} />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {CATEGORIES.map((c, i) => (
              <motion.div
                key={c.slug}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
              >
                <Link to="/category/$slug" params={{ slug: c.slug }} className="group block">
                  <div className={`aspect-[3/4] rounded-2xl bg-gradient-to-br ${c.tone} relative overflow-hidden p-6 flex flex-col justify-end shadow-soft`}>
                    <div className="absolute top-4 end-4 size-10 rounded-full glass grid place-items-center opacity-0 group-hover:opacity-100 transition">
                      <ArrowRight className="size-4 rtl:rotate-180" />
                    </div>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent opacity-0 group-hover:opacity-100 transition"
                    />
                    <div className="relative">
                      <div className="text-[10px] uppercase tracking-widest text-ink/60 mb-1">{lang === "ar" ? c.tagline_ar : c.tagline_en}</div>
                      <h3 className="font-display text-2xl lg:text-3xl">{lang === "ar" ? c.ar : c.en}</h3>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TRENDING */}
      <Section title={t("section.trending")} sub={t("section.trending.sub")} viewAllSlug="trending">
        <ProductGrid products={trending} />
      </Section>

      {/* FLASH SALE BANNER */}
      <section className="py-24">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-[2rem] overflow-hidden bg-ink text-cream p-8 md:p-16 lg:p-20"
          >
            <div className="absolute inset-0 opacity-30">
              <img src={collectionImg} alt="" className="w-full h-full object-cover" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-transparent" />
            <div className="relative max-w-xl">
              <div className="text-gold text-xs uppercase tracking-[0.3em] mb-4">{lang === "ar" ? "48 ساعة فقط" : "48 hours only"}</div>
              <h2 className="font-display text-5xl md:text-6xl lg:text-7xl leading-none">
                {t("section.flash")}
              </h2>
              <p className="mt-6 text-cream/70 max-w-md">{t("section.flash.sub")}</p>
              <div className="mt-8 grid grid-cols-4 gap-3 max-w-sm">
                {[
                  { v: "02", l: lang === "ar" ? "أيام" : "Days" },
                  { v: "14", l: lang === "ar" ? "ساعة" : "Hours" },
                  { v: "32", l: lang === "ar" ? "دقيقة" : "Min" },
                  { v: "45", l: lang === "ar" ? "ثانية" : "Sec" },
                ].map((b) => (
                  <div key={b.l} className="glass-dark rounded-xl p-3 text-center border border-cream/10">
                    <div className="font-display text-2xl">{b.v}</div>
                    <div className="text-[10px] uppercase tracking-widest text-cream/60">{b.l}</div>
                  </div>
                ))}
              </div>
              <Link to="/shop" className="mt-8 inline-flex items-center gap-2 bg-gold text-ink px-8 py-4 rounded-full text-sm uppercase tracking-widest font-medium hover:bg-cream transition">
                {t("hero.cta")} <ArrowRight className="size-4 rtl:rotate-180" />
              </Link>
            </div>
          </motion.div>

          <div className="mt-12">
            <ProductGrid products={flash} />
          </div>
        </div>
      </section>

      <Section title={t("section.bestsellers")} sub={lang === "ar" ? "محبوب من جميع أنحاء العالم" : "Loved across the world"}>
        <ProductGrid products={bestsellers} />
      </Section>

      <Section title={t("section.new")} sub={lang === "ar" ? "إطلاقات هذا الموسم" : "This season's debuts"}>
        <ProductGrid products={newArrivals} />
      </Section>

      {/* TESTIMONIALS */}
      <section className="py-24 lg:py-32 bg-gradient-to-b from-blush/30 to-transparent">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <SectionHeading eyebrow={lang === "ar" ? "آراؤهن" : "Loved by"} title={t("section.testimonials")} />

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Layla M.", role: lang === "ar" ? "مكياج آرتست" : "Makeup Artist", text: lang === "ar" ? "أحمر الشفاه روز فيلفيت هو سلاحي السري في كل جلسة تصوير. التغطية والثبات لا يُضاهيان." : "Rose Velvet is my secret weapon on every shoot. The pigment and wear are unmatched." },
              { name: "Sophia R.", role: lang === "ar" ? "مدوّنة جمال" : "Beauty Editor", text: lang === "ar" ? "أخيراً علامة فاخرة تفهم لون بشرتي. سيروم الإشراق غيّر روتيني تماماً." : "Finally a luxury brand that gets my skin tone. The Glow Serum transformed my routine." },
              { name: "Aisha K.", role: lang === "ar" ? "عميلة VIP" : "VIP Customer", text: lang === "ar" ? "كل قطعة تُغلَّف بحب. أشتري لنفسي وللجميع حولي. جمالي ببساطة استثنائية." : "Every piece is gift-wrapped with love. I buy for myself and everyone I love. Jamaly is exceptional." },
            ].map((t_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-soft relative"
              >
                <Quote className="absolute top-6 end-6 size-8 text-rose-gold/30 rtl:scale-x-[-1]" />
                <div className="flex gap-0.5 mb-4">{[1,2,3,4,5].map((i) => <Star key={i} className="size-4 fill-gold text-gold" />)}</div>
                <p className="font-display text-xl leading-snug mb-6">"{t_.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t">
                  <div className="size-10 rounded-full bg-gradient-to-br from-rose-gold to-blush-deep" />
                  <div>
                    <div className="font-medium text-sm">{t_.name}</div>
                    <div className="text-xs text-muted-foreground">{t_.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* INSTAGRAM */}
      <section className="py-24">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <SectionHeading eyebrow="@jamaly.beauty" title={lang === "ar" ? "تابعينا على إنستغرام" : "Follow our story"} />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 lg:gap-3">
            {PRODUCTS.concat(PRODUCTS).slice(0, 6).map((p, i) => (
              <motion.a
                key={i} href="#"
                initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="aspect-square rounded-xl overflow-hidden group relative"
              >
                <img src={p.image} alt="" className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
                <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/20 transition" />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="text-xs uppercase tracking-[0.3em] text-rose-gold mb-4">{lang === "ar" ? "النشرة البريدية" : "The Atelier"}</div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mb-4">{t("section.newsletter")}</h2>
            <p className="text-muted-foreground mb-8">{t("section.newsletter.sub")}</p>
            <form onSubmit={(e) => { e.preventDefault(); }} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email" required placeholder={t("newsletter.email")}
                className="flex-1 px-6 py-4 rounded-full border border-border bg-background outline-none focus:border-rose-gold transition"
              />
              <button type="submit" className="bg-ink text-cream px-8 py-4 rounded-full text-sm uppercase tracking-widest font-medium hover:bg-rose-gold transition">
                {t("newsletter.subscribe")}
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function SectionHeading({ eyebrow, title, sub }: { eyebrow?: string; title: string; sub?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className="text-center mb-14"
    >
      {eyebrow && <div className="text-xs uppercase tracking-[0.3em] text-rose-gold mb-3">{eyebrow}</div>}
      <h2 className="font-display text-4xl md:text-5xl lg:text-6xl">{title}</h2>
      {sub && <p className="mt-4 text-muted-foreground max-w-xl mx-auto">{sub}</p>}
    </motion.div>
  );
}

function Section({ title, sub, children, viewAllSlug }: { title: string; sub?: string; children: React.ReactNode; viewAllSlug?: string }) {
  const { t } = useI18n();
  return (
    <section className="py-20">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="font-display text-4xl md:text-5xl">{title}</h2>
            {sub && <p className="mt-2 text-muted-foreground">{sub}</p>}
          </div>
          <Link to="/shop" className="text-xs uppercase tracking-widest font-medium border-b border-ink hover:text-rose-gold hover:border-rose-gold transition self-start md:self-end">
            {t("product.viewAll")} →
          </Link>
        </div>
        {children}
      </div>
    </section>
  );
}

function ProductGrid({ products }: { products: typeof PRODUCTS }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
      {products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
    </div>
  );
}
