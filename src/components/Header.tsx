import { Link, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Search, ShoppingBag, Heart, User, Menu, X, Globe, ChevronDown } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useCurrency, CURRENCIES, type CurrencyCode } from "@/lib/currency";
import { useStore } from "@/lib/store";
import { PRODUCTS } from "@/lib/products";

const NAV_KEYS = ["makeup", "skincare", "haircare", "perfumes", "brushes", "nails", "accessories"] as const;

export function Header() {
  const { t, lang, setLang } = useI18n();
  const { code, setCode } = useCurrency();
  const { cartCount, wishlist, setCartOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const results = q.length > 0
    ? PRODUCTS.filter((p) => (lang === "ar" ? p.name_ar : p.name_en).toLowerCase().includes(q.toLowerCase())).slice(0, 5)
    : [];

  return (
    <>
      {/* Announcement */}
      <div className="bg-ink text-cream text-xs tracking-[0.2em] uppercase">
        <div className="relative overflow-hidden h-9 flex items-center">
          <div className="marquee-track animate-marquee flex gap-16 whitespace-nowrap px-4">
            {Array(2).fill(null).map((_, i) => (
              <div key={i} className="flex gap-16 items-center">
                <span>✦ {t("trust.shipping")}</span>
                <span>✦ {t("trust.returns")}</span>
                <span>✦ {t("trust.gift")}</span>
                <span>✦ {t("trust.support")}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 glass">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <button className="lg:hidden p-2 -ms-2" onClick={() => setMobileOpen(true)} aria-label="Menu">
              <Menu className="size-6" />
            </button>

            <Link to="/" className="font-display text-2xl lg:text-3xl tracking-wide font-medium flex items-baseline gap-2">
              <span>Jamaly</span>
              <span className="text-rose-gold text-base hidden sm:inline">|</span>
              <span className="text-rose-gold text-base hidden sm:inline" lang="ar" dir="rtl">جمالي</span>
            </Link>

            <nav className="hidden lg:flex items-center gap-8 text-sm">
              {NAV_KEYS.map((k) => (
                <Link
                  key={k}
                  to="/category/$slug"
                  params={{ slug: k }}
                  className="relative tracking-wide hover:text-rose-gold transition-colors after:content-[''] after:absolute after:bottom-[-6px] after:left-0 after:w-0 after:h-px after:bg-rose-gold hover:after:w-full after:transition-all"
                >
                  {t(`nav.${k}` as any)}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-1 lg:gap-2">
              <button onClick={() => setSearchOpen(true)} className="p-2 hover:text-rose-gold transition" aria-label="Search">
                <Search className="size-5" />
              </button>

              {/* Lang/Currency */}
              <div className="hidden md:flex items-center gap-1 px-2 py-1.5 rounded-full hover:bg-blush/60 transition group relative">
                <Globe className="size-4" />
                <span className="text-xs font-medium uppercase">{lang}</span>
                <span className="text-xs text-muted-foreground">·</span>
                <span className="text-xs font-medium">{code}</span>
                <ChevronDown className="size-3" />
                <div className="absolute end-0 top-full mt-2 w-56 glass rounded-2xl shadow-luxury p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition pointer-events-auto">
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground px-2 mb-1">Language</div>
                  <div className="flex gap-1 mb-3">
                    {(["en", "ar"] as const).map((l) => (
                      <button key={l} onClick={() => setLang(l)} className={`flex-1 py-1.5 text-xs rounded-lg transition ${lang === l ? "bg-ink text-cream" : "hover:bg-blush"}`}>
                        {l === "en" ? "🇬🇧 English" : "🇸🇦 العربية"}
                      </button>
                    ))}
                  </div>
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground px-2 mb-1">Currency</div>
                  <div className="grid grid-cols-2 gap-1 max-h-56 overflow-auto">
                    {(Object.keys(CURRENCIES) as CurrencyCode[]).map((c) => (
                      <button key={c} onClick={() => setCode(c)} className={`text-start py-1.5 px-2 text-xs rounded-lg transition ${code === c ? "bg-blush-deep" : "hover:bg-blush/60"}`}>
                        <span className="font-medium">{c}</span> <span className="text-muted-foreground">{CURRENCIES[c].symbol}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <Link to="/account" className="p-2 hover:text-rose-gold transition hidden sm:inline-flex"><User className="size-5" /></Link>

              <Link to="/wishlist" className="p-2 hover:text-rose-gold transition relative">
                <Heart className="size-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-0.5 -end-0.5 bg-rose-gold text-white text-[10px] rounded-full size-4 flex items-center justify-center font-medium">{wishlist.length}</span>
                )}
              </Link>

              <button onClick={() => setCartOpen(true)} className="p-2 hover:text-rose-gold transition relative">
                <ShoppingBag className="size-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -end-0.5 bg-ink text-cream text-[10px] rounded-full size-4 flex items-center justify-center font-medium">{cartCount}</span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Search overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/30 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-background rounded-3xl shadow-luxury p-6"
            >
              <div className="flex items-center gap-3 border-b border-border pb-4">
                <Search className="size-5 text-muted-foreground" />
                <input
                  autoFocus value={q} onChange={(e) => setQ(e.target.value)}
                  placeholder={t("nav.search")}
                  className="flex-1 bg-transparent outline-none text-lg"
                />
                <button onClick={() => setSearchOpen(false)}><X className="size-5" /></button>
              </div>
              <div className="mt-4 space-y-2">
                {results.map((p) => (
                  <button key={p.id} onClick={() => { navigate({ to: "/product/$id", params: { id: p.id } }); setSearchOpen(false); setQ(""); }}
                    className="flex items-center gap-4 w-full p-2 rounded-xl hover:bg-blush/40 transition text-start">
                    <img src={p.image} className="size-12 rounded-lg object-cover" alt="" />
                    <div className="flex-1">
                      <div className="text-sm font-medium">{lang === "ar" ? p.name_ar : p.name_en}</div>
                      <div className="text-xs text-muted-foreground">{lang === "ar" ? p.tagline_ar : p.tagline_en}</div>
                    </div>
                  </button>
                ))}
                {q.length > 0 && results.length === 0 && (
                  <p className="text-sm text-muted-foreground text-center py-6">No results</p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/40 lg:hidden" onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: lang === "ar" ? "100%" : "-100%" }} animate={{ x: 0 }} exit={{ x: lang === "ar" ? "100%" : "-100%" }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute top-0 bottom-0 start-0 w-[85%] max-w-sm bg-background p-6 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-display text-2xl">Jamaly</span>
                <button onClick={() => setMobileOpen(false)}><X className="size-6" /></button>
              </div>
              <nav className="space-y-1">
                {NAV_KEYS.map((k) => (
                  <Link key={k} to="/category/$slug" params={{ slug: k }} onClick={() => setMobileOpen(false)}
                    className="block py-3 border-b border-border text-lg font-display">
                    {t(`nav.${k}` as any)}
                  </Link>
                ))}
              </nav>
              <div className="mt-8 space-y-3">
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Language</div>
                <div className="flex gap-2">
                  {(["en", "ar"] as const).map((l) => (
                    <button key={l} onClick={() => setLang(l)} className={`flex-1 py-2 text-sm rounded-lg ${lang === l ? "bg-ink text-cream" : "bg-blush/60"}`}>
                      {l === "en" ? "English" : "العربية"}
                    </button>
                  ))}
                </div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mt-4">Currency</div>
                <div className="grid grid-cols-3 gap-2">
                  {(Object.keys(CURRENCIES) as CurrencyCode[]).map((c) => (
                    <button key={c} onClick={() => setCode(c)} className={`py-2 text-xs rounded-lg ${code === c ? "bg-ink text-cream" : "bg-blush/60"}`}>{c}</button>
                  ))}
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
