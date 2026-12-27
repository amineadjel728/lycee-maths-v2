"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  AhmedBeyArchCrown,
  FloatingMathField,
  KhatamPatternOverlay,
  LyceeEmblem,
} from "@/components/constantine-motifs";

type Locale = "fr" | "ar";

const DEMO_ROLES = [
  { labelFr: "Élève", labelAr: "تلميذ", email: "eleve@lycee-demo.dz", color: "#5EEAD4" },
  { labelFr: "Parent", labelAr: "ولي أمر", email: "parent@lycee-demo.dz", color: "#F3D689" },
  { labelFr: "Professeur", labelAr: "أستاذ", email: "prof@lycee-demo.dz", color: "#93C5FD" },
  { labelFr: "Direction", labelAr: "إدارة", email: "admin@lycee-demo.dz", color: "#FDBA74" },
] as const;

const COPY = {
  fr: {
    back: "Retour à l’accueil",
    eyebrow: "Portail Privé · Accès Cloisonné (RLS)",
    title: "Connexion à l’Espace Membre",
    subtitle:
      "Élèves, parents, enseignants et direction accèdent à leur espace dédié à partir d’un identifiant fourni uniquement par l’établissement.",
    emailLabel: "Adresse email institutionnelle",
    passwordLabel: "Mot de passe",
    submit: "Accéder à mon espace",
    submitting: "Vérification sécurisée...",
    noSignupTitle: "Inscriptions publiques désactivées",
    noSignupText:
      "Pour protéger les données des élèves mineurs, aucun compte ne peut être créé librement. En cas de perte d’accès, rapprochez-vous du secrétariat.",
    demoTitle: "Comptes de démonstration (clic pour pré-remplir l’email)",
    errorDefault: "Identifiants incorrects ou compte non activé.",
  },
  ar: {
    back: "العودة إلى الرئيسية",
    eyebrow: "بوابة خاصة · حماية معزولة للبيانات",
    title: "تسجيل الدخول إلى فضاء الأعضاء",
    subtitle:
      "يدخل التلاميذ والأولياء والأساتذة والإدارة إلى فضائهم الخاص عبر الحساب الممنوح من طرف المؤسسة فقط.",
    emailLabel: "البريد الإلكتروني المؤسساتي",
    passwordLabel: "كلمة المرور",
    submit: "الدخول إلى فضائي",
    submitting: "جارٍ التحقق الآمن...",
    noSignupTitle: "التسجيل الحر معطَّل",
    noSignupText:
      "حمايةً لبيانات التلاميذ القُصَّر، يتم إنشاء الحسابات حصرياً من طرف إدارة الثانوية.",
    demoTitle: "حسابات التجربة (انقر لملء البريد الإلكتروني)",
    errorDefault: "بيانات الدخول غير صحيحة أو الحساب غير مفعَّل.",
  },
} as const;

export default function LoginPage() {
  const router = useRouter();
  const [locale, setLocale] = useState<Locale>("fr");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const t = COPY[locale];
  const isRtl = locale === "ar";

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError) {
        setError(t.errorDefault);
        return;
      }

      router.push("/portal");
      router.refresh();
    } catch {
      setError(t.errorDefault);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      style={{
        fontFamily: isRtl
          ? "var(--font-sans-ar), system-ui, sans-serif"
          : "var(--font-sans-fr), system-ui, sans-serif",
      }}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-gradient-to-br from-[#081424] via-[#0B1E36] to-[#0D2C3A] text-[#FAF7F0]"
    >
      <KhatamPatternOverlay
        color="#C49A45"
        accentColor="#14B8A6"
        opacity={0.07}
        patternId="khatam-login-bg"
      />
      <FloatingMathField tone="dark" />

      {/* En-tête */}
      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg border border-[#C49A45]/35 bg-[#0B192C]/70 px-3.5 py-2 text-xs font-medium text-[#E8C87D] backdrop-blur-sm transition-colors hover:border-[#E8C87D]"
        >
          <span aria-hidden="true">{isRtl ? "→" : "←"}</span>
          <span>{t.back}</span>
        </Link>

        <button
          type="button"
          onClick={() => setLocale(locale === "fr" ? "ar" : "fr")}
          className="rounded-lg border border-[#14B8A6]/45 bg-[#0F766E]/20 px-3 py-1.5 text-xs font-medium text-[#5EEAD4] transition-colors hover:bg-[#0F766E]/35"
        >
          {locale === "fr" ? "العربية" : "FR"}
        </button>
      </header>

      {/* Carte centrale sous arche du Palais d'Ahmed Bey */}
      <main className="relative z-10 mx-auto flex w-full max-w-md flex-1 items-center px-6 py-8">
        <div className="w-full overflow-hidden rounded-3xl border border-[#C49A45]/40 bg-[#FAF7F0] text-[#0B192C] shadow-[0_30px_80px_-20px_rgba(3,10,20,0.85)]">
          <div className="bg-gradient-to-br from-[#0B192C] via-[#122946] to-[#0F4C4A] px-5 pt-5 text-center text-[#FAF7F0]">
            <AhmedBeyArchCrown stroke="#F3D689" accent="#14B8A6" className="h-14 w-full" />
            <div className="-mt-4 flex justify-center">
              <div className="rounded-2xl border border-[#C49A45]/50 bg-[#0B192C] p-2 shadow-lg">
                <LyceeEmblem className="h-10 w-10" />
              </div>
            </div>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#5EEAD4]">
              {t.eyebrow}
            </p>
            <h1
              style={{
                fontFamily: isRtl
                  ? "var(--font-serif-ar), Georgia, serif"
                  : "var(--font-serif-fr), Georgia, serif",
              }}
              className="mt-1 pb-5 text-2xl font-semibold text-[#FAF7F0]"
            >
              {t.title}
            </h1>
          </div>

          <div className="p-7">
            <p className="text-xs leading-relaxed text-[#475569]">{t.subtitle}</p>

            {/* Raccourcis email des 4 comptes démo */}
            <div className="mt-5 rounded-xl border border-[#C49A45]/30 bg-white p-3.5">
              <p className="text-[11px] font-semibold text-[#0B192C]">{t.demoTitle}</p>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {DEMO_ROLES.map((r) => (
                  <button
                    key={r.email}
                    type="button"
                    onClick={() => setEmail(r.email)}
                    className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all ${
                      email === r.email
                        ? "border-[#0B192C] bg-[#0B192C] text-[#FAF7F0]"
                        : "border-[#0B192C]/12 bg-[#FAF7F0] text-[#0B192C] hover:border-[#C49A45]"
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: r.color }}
                    />
                    <span>{isRtl ? r.labelAr : r.labelFr}</span>
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleLogin} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#0B192C]">
                  {t.emailLabel}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="eleve@lycee-demo.dz"
                  className="mt-1.5 w-full rounded-xl border border-[#0B192C]/15 bg-white px-4 py-2.5 text-sm text-[#0B192C] focus:border-[#0F766E] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0B192C]">
                  {t.passwordLabel}
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="mt-1.5 w-full rounded-xl border border-[#0B192C]/15 bg-white px-4 py-2.5 text-sm text-[#0B192C] focus:border-[#0F766E] focus:outline-none"
                />
              </div>

              {error && (
                <div className="rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn-prestige-shimmer w-full rounded-xl bg-gradient-to-r from-[#0B192C] via-[#132C4A] to-[#0F766E] px-5 py-3 text-sm font-semibold text-[#FAF7F0] shadow-lg transition-transform hover:-translate-y-0.5 disabled:opacity-60"
              >
                {loading ? t.submitting : t.submit}
              </button>
            </form>

            {/* Rappel sécurité */}
            <div className="mt-5 rounded-xl border border-[#0F766E]/25 bg-[#0F766E]/8 p-3.5 text-[11px] leading-relaxed text-[#0B192C]/80">
              <p className="font-semibold text-[#0F766E]">{t.noSignupTitle}</p>
              <p className="mt-0.5">{t.noSignupText}</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="relative z-10 py-4 text-center text-[11px] text-[#FAF7F0]/55">
        Lycée Régional des Mathématiques Sadek Hamani · Constantine
      </footer>
    </div>
  );
}
