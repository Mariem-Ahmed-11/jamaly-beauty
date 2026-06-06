import { createFileRoute } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import heroImg from "@/assets/hero.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About — Jamaly" }] }),
  component: AboutPage,
});

function AboutPage() {
  const { lang } = useI18n();
  return (
    <div>
      <section className="py-24 lg:py-32 bg-gradient-to-b from-blush/40 to-transparent">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="text-xs uppercase tracking-[0.3em] text-rose-gold mb-4">{lang === "ar" ? "قصتنا" : "Our Story"}</div>
          <h1 className="font-display text-5xl md:text-7xl leading-tight">{lang === "ar" ? "جمال يحتفي بكِ." : "Beauty that honors you."}</h1>
        </div>
      </section>
      <section className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center pb-24">
        <img src={heroImg} className="rounded-3xl shadow-luxury" alt="" />
        <div className="space-y-5 text-muted-foreground leading-relaxed">
          <p>{lang === "ar"
            ? "وُلدت جمالي من إيمان بسيط: كل امرأة تستحق جمالاً مصاغاً لها، لا لها أن تتكيّف معه."
            : "Jamaly was born from a simple belief: every woman deserves beauty crafted for her, not the other way around."}</p>
          <p>{lang === "ar"
            ? "نحن دار جمال معاصرة، نمزج تركيبات فاخرة بحس فني، ونحتفي بتفرّد المرأة العربية والعالمية."
            : "We are a contemporary beauty house, blending luxurious formulas with artistry, celebrating the individuality of the modern woman — from Cairo to Riyadh to Paris."}</p>
        </div>
      </section>
    </div>
  );
}
