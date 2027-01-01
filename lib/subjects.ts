export type LyceeSubject = {
  id: string;
  code: string;
  nameFr: string;
  nameAr: string;
  color: string;
  groupFr: string;
  groupAr: string;
};

export const LYCEE_SUBJECTS: LyceeSubject[] = [
  {
    id: "maths",
    code: "MTH",
    nameFr: "Mathématiques",
    nameAr: "الرياضيات",
    color: "#38BDF8",
    groupFr: "Sciences exactes",
    groupAr: "العلوم الدقيقة",
  },
  {
    id: "physique",
    code: "PHY",
    nameFr: "Sciences Physiques",
    nameAr: "العلوم الفيزيائية",
    color: "#2DD4BF",
    groupFr: "Sciences exactes",
    groupAr: "العلوم الدقيقة",
  },
  {
    id: "snv",
    code: "SNV",
    nameFr: "Sciences de la Nature et de la Vie",
    nameAr: "علوم الطبيعة والحياة",
    color: "#34D399",
    groupFr: "Sciences",
    groupAr: "العلوم",
  },
  {
    id: "arabe",
    code: "ARB",
    nameFr: "Langue et Littérature Arabes",
    nameAr: "اللغة العربية وآدابها",
    color: "#F3D689",
    groupFr: "Langues",
    groupAr: "اللغات",
  },
  {
    id: "francais",
    code: "FRA",
    nameFr: "Langue Française",
    nameAr: "اللغة الفرنسية",
    color: "#93C5FD",
    groupFr: "Langues",
    groupAr: "اللغات",
  },
  {
    id: "anglais",
    code: "ANG",
    nameFr: "Langue Anglaise",
    nameAr: "اللغة الإنجليزية",
    color: "#A78BFA",
    groupFr: "Langues",
    groupAr: "اللغات",
  },
  {
    id: "histgeo",
    code: "H-G",
    nameFr: "Histoire-Géographie",
    nameAr: "التاريخ والجغرافيا",
    color: "#FDBA74",
    groupFr: "Humanités",
    groupAr: "العلوم الإنسانية",
  },
  {
    id: "philo",
    code: "PHI",
    nameFr: "Philosophie",
    nameAr: "الفلسفة",
    color: "#F472B6",
    groupFr: "Humanités",
    groupAr: "العلوم الإنسانية",
  },
  {
    id: "islamique",
    code: "ISL",
    nameFr: "Sciences Islamiques",
    nameAr: "العلوم الإسلامية",
    color: "#FBBF24",
    groupFr: "Humanités",
    groupAr: "العلوم الإنسانية",
  },
  {
    id: "info",
    code: "INF",
    nameFr: "Informatique & Algorithmique",
    nameAr: "الإعلام الآلي والخوارزميات",
    color: "#5EEAD4",
    groupFr: "Numérique",
    groupAr: "الرقمية",
  },
];

export const POLYVALENT_DIFFICULTIES = [
  { id: "comprehension", fr: "Compréhension", ar: "فهم الدرس" },
  { id: "methode", fr: "Méthode", ar: "منهجية الإجابة" },
  { id: "calcul", fr: "Calcul / Formules", ar: "حساب / قوانين" },
  { id: "theoreme", fr: "Notions / Cours", ar: "مفاهيم / مبرهنات" },
  { id: "redaction", fr: "Rédaction / Expression", ar: "تحرير وتعبير" },
] as const;
