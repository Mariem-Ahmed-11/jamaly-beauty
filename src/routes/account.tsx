import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { User, Mail, Lock } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/account")({
  head: () => ({ meta: [{ title: "Account — Jamaly" }] }),
  component: AccountPage,
});

function AccountPage() {
  const { lang } = useI18n();
  const [tab, setTab] = useState<"login" | "register">("login");
  const navigate = useNavigate();
  const { register, login } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  return (
    <div className="min-h-[80vh] grid lg:grid-cols-2">
      <div className="hidden lg:block bg-gradient-to-br from-blush via-blush-deep to-rose-gold/40 relative overflow-hidden">
        <div className="absolute inset-0 grid place-items-center p-12">
          <div className="text-center">
            <div className="font-display text-7xl mb-4">Jamaly</div>
            <div className="font-display text-5xl text-ink/60" lang="ar" dir="rtl">جمالي</div>
            <p className="mt-8 max-w-sm mx-auto text-ink/70">{lang === "ar" ? "انضمي إلى مجتمعنا واحصلي على خصومات حصرية." : "Join our community for exclusive perks and early access."}</p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md">
          <div className="flex justify-center gap-1 mb-8 p-1 bg-blush/40 rounded-full">
            <button onClick={() => setTab("login")} className={`flex-1 py-2.5 text-sm uppercase tracking-widest rounded-full transition ${tab === "login" ? "bg-ink text-cream" : ""}`}>
              {lang === "ar" ? "تسجيل الدخول" : "Sign In"}
            </button>
            <button onClick={() => setTab("register")} className={`flex-1 py-2.5 text-sm uppercase tracking-widest rounded-full transition ${tab === "register" ? "bg-ink text-cream" : ""}`}>
              {lang === "ar" ? "حساب جديد" : "Register"}
            </button>
          </div>

          <form className="space-y-4" onSubmit={async (e) => {
            e.preventDefault();
            setLoading(true);
            try {
              if (tab === 'register') {
                await register(name || undefined, email, password);
                  window.alert(lang === 'ar' ? 'تم إنشاء الحساب' : 'Account created');
                  navigate({ to: '/' });
              } else {
                  await login(email, password);
                  window.alert(lang === 'ar' ? 'تم تسجيل الدخول' : 'Signed in');
                  navigate({ to: '/' });
              }
            } catch (err: any) {
              window.alert(err?.message || 'Error');
            } finally { setLoading(false); }
          }}>
            {tab === "register" && (
              <Field icon={User} value={name} onChange={(e: any) => setName(e.target.value)} placeholder={lang === "ar" ? "الاسم الكامل" : "Full name"} />
            )}
            <Field icon={Mail} type="email" value={email} onChange={(e: any) => setEmail(e.target.value)} placeholder={lang === "ar" ? "البريد الإلكتروني" : "Email"} />
            <Field icon={Lock} type="password" value={password} onChange={(e: any) => setPassword(e.target.value)} placeholder={lang === "ar" ? "كلمة المرور" : "Password"} />
            <button disabled={loading} className="w-full bg-ink text-cream py-3.5 rounded-full text-sm uppercase tracking-widest font-medium hover:bg-rose-gold transition">
              {loading ? (lang === 'ar' ? '...انتظار' : '...loading') : (tab === "login" ? (lang === "ar" ? "دخول" : "Sign In") : (lang === "ar" ? "إنشاء حساب" : "Create Account"))}
            </button>
          </form>

          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 border-t" />
            <span className="text-xs text-muted-foreground uppercase tracking-widest">{lang === "ar" ? "أو" : "Or"}</span>
            <div className="flex-1 border-t" />
          </div>

          <div className="space-y-3">
            <button className="w-full border py-3 rounded-full text-sm font-medium hover:bg-blush/40 transition">Continue with Google</button>
            <button className="w-full border py-3 rounded-full text-sm font-medium hover:bg-blush/40 transition">Continue with Apple</button>
          </div>

          <p className="mt-8 text-xs text-center text-muted-foreground">
            <Link to="/" className="hover:text-rose-gold">← {lang === "ar" ? "العودة" : "Back to shop"}</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function Field({ icon: Icon, ...props }: any) {
  return (
    <div className="relative">
      <Icon className="size-4 absolute start-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
      <input {...props} className="w-full ps-11 pe-5 py-3.5 rounded-xl border border-border bg-white outline-none focus:border-rose-gold transition" />
    </div>
  );
}
