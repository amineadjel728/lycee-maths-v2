"use client";

import FloatingAiStudio from "@/components/portal/floating-ai-studio";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { LyceeEmblem } from "@/components/constantine-motifs";
import {
  ParentView,
  StudentView,
  type UserProfile,
} from "@/components/portal/student-parent-views";
import { AdminView, TeacherView } from "@/components/portal/staff-views";

const ROLE_LABELS = {
  student: { fr: "Espace Élève", ar: "فضاء التلميذ", color: "#5EEAD4" },
  parent: { fr: "Espace Parent", ar: "فضاء الولي", color: "#F3D689" },
  teacher: { fr: "Espace Enseignant", ar: "فضاء الأستاذ", color: "#93C5FD" },
  admin: { fr: "Direction & Vie Scolaire", ar: "الإدارة والحياة المدرسية", color: "#FDBA74" },
} as const;

export default function PortalPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [locale, setLocale] = useState<"fr" | "ar">("fr");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const supabase = createClient();

    async function loadUser() {
      const { data: authData } = await supabase.auth.getUser();
      if (!authData.user) {
        router.replace("/login");
        return;
      }

      const { data: prof } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", authData.user.id)
        .maybeSingle();

      if (!active) return;

      if (!prof) {
        router.replace("/login");
        return;
      }

      const typedProf = prof as UserProfile;
      setProfile(typedProf);
      setLocale(typedProf.locale === "ar" ? "ar" : "fr");
      setLoading(false);
    }

    loadUser();
    return () => {
      active = false;
    };
  }, [router]);

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/login");
  }

  if (loading || !profile) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF7F0] text-sm text-[#0B192C]">
        Vérification de votre session sécurisée...
      </div>
    );
  }

  const isRtl = locale === "ar";
  const roleInfo = ROLE_LABELS[profile.role];

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      style={{
        fontFamily: isRtl
          ? "var(--font-sans-ar), system-ui, sans-serif"
          : "var(--font-sans-fr), system-ui, sans-serif",
      }}
      className="min-h-screen bg-[#FAF7F0] text-[#0B192C]"
    >
      {/* Barre supérieure du portail */}
      <header className="sticky top-0 z-40 border-b border-[#C49A45]/30 bg-[#0B192C] text-[#FAF7F0] shadow-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-3.5">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-3">
              <LyceeEmblem className="h-9 w-9 shrink-0" />
              <div className="leading-tight">
                <p className="text-sm font-semibold text-[#FAF7F0]">
                  {profile.full_name}
                </p>
                <p
                  className="font-mono text-[11px] font-semibold"
                  style={{ color: roleInfo.color }}
                >
                  {isRtl ? roleInfo.ar : roleInfo.fr}
                </p>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="rounded-lg border border-[#C49A45]/35 px-3 py-1.5 text-xs text-[#E8C87D] transition-colors hover:border-[#E8C87D]"
            >
              {isRtl ? "الموقع العمومي" : "Site public"}
            </Link>

            <button
              type="button"
              onClick={() => setLocale(locale === "fr" ? "ar" : "fr")}
              className="rounded-lg border border-[#14B8A6]/45 bg-[#0F766E]/20 px-3 py-1.5 text-xs font-medium text-[#5EEAD4]"
            >
              {locale === "fr" ? "العربية" : "FR"}
            </button>

            <button
              type="button"
              onClick={handleSignOut}
              className="rounded-lg bg-[#B85D3B] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#9D4A2C]"
            >
              {isRtl ? "خروج" : "Déconnexion"}
            </button>
          </div>
        </div>
      </header>

      {/* Contenu adapté automatiquement au rôle */}
      <main className="mx-auto max-w-6xl px-6 py-10">
        {profile.role === "student" && <StudentView profile={profile} locale={locale} />}
        {profile.role === "parent" && <ParentView profile={profile} locale={locale} />}
        {profile.role === "teacher" && <TeacherView profile={profile} locale={locale} />}
        {profile.role === "admin" && <AdminView profile={profile} locale={locale} />}
      </main>
      <FloatingAiStudio profile={profile} locale={locale} />
    </div>
  );
}
