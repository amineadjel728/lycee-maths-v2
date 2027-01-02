export type Locale = "ar" | "fr" | "en";

/**
 * Colle ici l'URL complète de la page Facebook officielle du lycée
 * Exemple : "https://www.facebook.com/LyceeMathsConstantine"
 * Dès qu'elle est renseignée, le fil officiel des publications s'affiche en direct sur le site.
 */
export const FACEBOOK_PAGE_URL =
  process.env.NEXT_PUBLIC_FACEBOOK_PAGE_URL?.trim() ||
  "https://www.facebook.com/profile.php?id=61566256792577";


export type ClubItem = {
  id: string;
  accent: string;
  icon: string;
  nameAr: string;
  nameFr: string;
  nameEn: string;
  tagAr: string;
  tagFr: string;
  tagEn: string;
  descAr: string;
  descFr: string;
  descEn: string;
};

/**
 * Liste des clubs du lycée (modifiable en quelques secondes selon la page Facebook officielle)
 */
export const LYCEE_CLUBS: ClubItem[] = [
  {
    id: "olympiads",
    accent: "#38BDF8",
    icon: "∑",
    nameAr: "نادي أولمبياد الرياضيات",
    nameFr: "Club Olympiades & Résolution",
    nameEn: "Math Olympiad Club",
    tagAr: "رياضيات عليا",
    tagFr: "Compétitions",
    tagEn: "Competitions",
    descAr:
      "تدريب أسبوعي على مسائل الأولمبياد الوطنية والدولية في الجبر، الهندسة، التركيبات ونظرية الأعداد.",
    descFr:
      "Entraînement hebdomadaire aux problèmes d’olympiades nationales et internationales (algèbre, géométrie, combinatoire, arithmétique).",
    descEn:
      "Weekly training on national and international Olympiad problems in algebra, geometry, combinatorics, and number theory.",
  },
  {
    id: "robotics",
    accent: "#14B8A6",
    icon: "⚙",
    nameAr: "نادي الروبوتيك والذكاء الاصطناعي",
    nameFr: "Club Robotique & Intelligence Artificielle",
    nameEn: "Robotics & AI Club",
    tagAr: "تكنولوجيا",
    tagFr: "Tech & Code",
    tagEn: "Tech & Code",
    descAr:
      "البرمجة، الخوارزميات، مشاريع Arduino وبناء نماذج ذكية لتوظيف الرياضيات في الهندسة.",
    descFr:
      "Algorithmique, programmation, prototypage électronique et projets d’intelligence artificielle appliquée.",
    descEn:
      "Algorithms, programming, electronics prototyping, and applied artificial intelligence projects.",
  },
  {
    id: "astronomy",
    accent: "#F3D689",
    icon: "✦",
    nameAr: "نادي الفلك والفيزياء التجريبية",
    nameFr: "Club Astronomie & Physique",
    nameEn: "Astronomy & Physics Club",
    tagAr: "علوم دقيقة",
    tagFr: "Sciences",
    tagEn: "Sciences",
    descAr:
      "رصد سماوي، تجارب مخبرية ومحاضرات في الفيزياء الفلكية امتداداً لإرث ابن القنفذ القسنطيني.",
    descFr:
      "Observations astronomiques, expériences de laboratoire et conférences dans la lignée d’Ibn al-Qunfudh.",
    descEn:
      "Stargazing sessions, lab experiments, and astrophysics talks inspired by Constantine’s astronomical heritage.",
  },
  {
    id: "chess",
    accent: "#D97757",
    icon: "♞",
    nameAr: "نادي الشطرنج والألعاب الذهنية",
    nameFr: "Club Échecs & Logique",
    nameEn: "Chess & Logic Club",
    tagAr: "استراتيجية",
    tagFr: "Stratégie",
    tagEn: "Strategy",
    descAr:
      "تنمية التركيز، التفكير الاستراتيجي ودورات تنافسية داخلية لتلاميذ النظامين الداخلي والنصف داخلي.",
    descFr:
      "Développement de la concentration, stratégie et tournois internes ouverts aux internes et demi-pensionnaires.",
    descEn:
      "Sharpening focus and strategic thinking through campus tournaments for boarding and day students.",
  },
  {
    id: "languages",
    accent: "#A78BFA",
    icon: "◈",
    nameAr: "نادي اللغات والمناظرة",
    nameFr: "Club Langues, Éloquence & Débat",
    nameEn: "Languages & Debate Club",
    tagAr: "تواصل",
    tagFr: "Éloquence",
    tagEn: "Debate",
    descAr:
      "إتقان الخطابة، المناظرة العلمية باللغات العربية، الفرنسية والإنجليزية، والانفتاح الثقافي.",
    descFr:
      "Art oratoire, débats scientifiques en arabe, français et anglais, et préparation aux prises de parole publiques.",
    descEn:
      "Public speaking and scientific debates in Arabic, French, and English to build confident communicators.",
  },
  {
    id: "media",
    accent: "#34D399",
    icon: "◎",
    nameAr: "نادي الإعلام والمجلة العلمية",
    nameFr: "Club Média & Revue Scientifique",
    nameEn: "Media & Science Magazine Club",
    tagAr: "إبداع",
    tagFr: "Culture & Média",
    tagEn: "Culture & Media",
    descAr:
      "تغطية فعاليات الثانوية، التصوير، التصميم الجرافيكي وإصدار نشرات علمية من إعداد التلاميذ.",
    descFr:
      "Couverture des événements du lycée, photographie, design graphique et rédaction de bulletins scientifiques.",
    descEn:
      "Event coverage, photography, graphic design, and student-edited science newsletters.",
  },
];
