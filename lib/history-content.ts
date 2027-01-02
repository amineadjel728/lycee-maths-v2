export type HistoryActId =
  | "mathematiques"
  | "constantine"
  | "sadek-hamani"
  | "lycee";

export type HistoryStep = {
  id: string;
  eraAr: string;
  eraFr: string;
  eraEn: string;
  titleAr: string;
  titleFr: string;
  titleEn: string;
  bodyAr: string;
  bodyFr: string;
  bodyEn: string;
  formulaOrQuote: string;
  captionAr: string;
  captionFr: string;
  captionEn: string;
  marginaliaAr: string;
  marginaliaFr: string;
  marginaliaEn: string;
};

export type HistoryAct = {
  id: HistoryActId;
  roman: string;
  shortAr: string;
  shortFr: string;
  shortEn: string;
  tagAr: string;
  tagFr: string;
  tagEn: string;
  titleAr: string;
  titleFr: string;
  titleEn: string;
  leadAr: string;
  leadFr: string;
  leadEn: string;
  accent: string;
  secondaryAccent: string;
  stageBg: string;
  pageBg: string;
  plateBg: string;
  isLightPaper: boolean;
  steps: HistoryStep[];
};

export const HISTORY_ACTS: HistoryAct[] = [
  {
    id: "mathematiques",
    roman: "I",
    shortAr: "الرياضيات",
    shortFr: "Maths",
    shortEn: "Math",
    tagAr: "الفصل الأول · اللغة الكونية",
    tagFr: "Acte I · Le Langage Universel",
    tagEn: "Act I · The Universal Language",
    titleAr: "تاريخ الرياضيات",
    titleFr: "L’Histoire des Mathématiques",
    titleEn: "History of Mathematics",
    leadAr:
      "من أولى قياسات الأرض والنجوم إلى المبرهنات التي تحكم علوم العصر الحديث، صقلت كل حضارة فنّ البرهان.",
    leadFr:
      "Des premières mesures de la terre aux théorèmes qui gouvernent la science moderne, chaque époque a affiné l’art de démontrer.",
    leadEn:
      "From the earliest measurements of earth and sky to the theorems powering modern science, every era refined the art of proof.",
    accent: "#38BDF8",
    secondaryAccent: "#F3D689",
    stageBg: "from-[#06101E] via-[#0B1D36] to-[#0E2949]",
    pageBg: "bg-[#0D1E35] text-[#FAF7F0]",
    plateBg: "bg-[#081526]",
    isLightPaper: false,
    steps: [
      {
        id: "maths-1",
        eraAr: "العصور القديمة · الهندسة والتناغم",
        eraFr: "Antiquité · Géométrie & Harmonie",
        eraEn: "Antiquity · Geometry & Harmony",
        titleAr: "قياس العالم بقوة البرهان",
        titleFr: "Mesurer le monde par la démonstration",
        titleEn: "Measuring the world through proof",
        bodyAr:
          "مع إقليدس، تحولت الهندسة من مجرد حسابات عملية إلى بناء منطقي متماسك ينطلق من بديهيات قليلة ليؤسس للبرهان الصارم والنسب الذهبية.",
        bodyFr:
          "Avec Euclide, la géométrie cesse d’être un simple recueil de recettes pratiques : quelques axiomes suffisent pour bâtir un édifice logique indestructible, où le nombre d’or régit l’espace.",
        bodyEn:
          "With Euclid, geometry ceased to be mere practical rules: a handful of axioms built an unshakable logical edifice where the golden ratio shapes space itself.",
        formulaOrQuote: "φ = (1 + √5) / 2 ≈ 1.618",
        captionAr: "رسم الحلزون الذهبي والمستطيلات المتناسبة",
        captionFr: "Construction de la spirale d’or et des rectangles semblables",
        captionEn: "Drawing the golden spiral and harmonic rectangles",
        marginaliaAr: "« لا يوجد طريق ملكي إلى الهندسة » — إقليدس",
        marginaliaFr: "« Il n’y a pas de voie royale en géométrie » — Euclide",
        marginaliaEn: "“There is no royal road to geometry.” — Euclid",
      },
      {
        id: "maths-2",
        eraAr: "القرن 9 – 12 م · العصر الذهبي للجبر",
        eraFr: "IXe – XIIe siècle · L’Âge d’Or de l’Algèbre",
        eraEn: "9th – 12th Century · The Golden Age of Algebra",
        titleAr: "الخوارزمي وقوة الرمز والخوارزمية",
        titleFr: "Al-Khwarizmi et la puissance du symbole",
        titleEn: "Al-Khwarizmi and the power of abstraction",
        bodyAr:
          "بتأسيس علم الجبر كفرع مستقل، حرر العلماء التفكير الرياضي من الحالات الجزئية لتصبح المعادلة الواحدة مفتاحاً لحل ما لا نهاية من المسائل.",
        bodyFr:
          "En fondant l’algèbre (Al-Jabr) comme discipline autonome, les savants libèrent le raisonnement du cas particulier : une équation résout d’un seul geste une infinité de problèmes.",
        bodyEn:
          "By founding Algebra (Al-Jabr) as an autonomous discipline, scholars freed reasoning from isolated cases: one equation solves an infinity of problems at once.",
        formulaOrQuote: "ax² + bx + c = 0 · Al-Jabr",
        captionAr: "من هندسة المساحات إلى الحل الجبري العام",
        captionFr: "De la géométrie des aires à la résolution symbolique",
        captionEn: "From geometric squares to general symbolic equations",
        marginaliaAr: "من اسمه اشتُقّت كلمة « خوارزمية »",
        marginaliaFr: "Son nom a donné le mot « algorithme »",
        marginaliaEn: "His name gave the world the word “algorithm”",
      },
      {
        id: "maths-3",
        eraAr: "القرن 17 – 19 م · ترويض اللانهاية",
        eraFr: "XVIIe – XIXe siècle · L’Infini maîtrisé",
        eraEn: "17th – 19th Century · Taming the Infinite",
        titleAr: "التحليل، المنحنيات وجمال أويلر",
        titleFr: "Analyse, courbes et beauté d’Euler",
        titleEn: "Calculus, curves, and Euler’s elegance",
        bodyAr:
          "مكّن حساب التفاضل والتكامل من وصف الحركة والمدارات وتوتر الجسور، قبل أن تجتمع خمسة ثوابت كونية في متطابقة أويلر الشهيرة.",
        bodyFr:
          "Le calcul différentiel et intégral permet de décrire le mouvement, les orbites et la tension des câbles. Cinq constantes fondamentales se réunissent alors dans une identité d’une pureté absolue.",
        bodyEn:
          "Differential and integral calculus unlocked motion, orbits, and bridge tension—culminating in Euler’s identity uniting five fundamental constants.",
        formulaOrQuote: "e^(iπ) + 1 = 0",
        captionAr: "الدائرة المثلثية المركبة وتقارب المتتاليات",
        captionFr: "Le cercle trigonométrique complexe et la convergence",
        captionEn: "The complex unit circle and analytic convergence",
        marginaliaAr: "خمسة ثوابت كونية في سطر واحد: e, i, π, 1, 0",
        marginaliaFr: "5 constantes universelles réunies : e, i, π, 1, 0",
        marginaliaEn: "5 universal constants in one line: e, i, π, 1, 0",
      },
      {
        id: "maths-4",
        eraAr: "القرن 20 – 21 م · التجريد والعصر الرقمي",
        eraFr: "XXe – XXIe siècle · Abstraction & Numérique",
        eraEn: "20th – 21st Century · Abstraction & Digital Age",
        titleAr: "الأساس الخفي للعالم المعاصر",
        titleFr: "Le socle invisible du monde contemporain",
        titleEn: "The invisible foundation of our modern world",
        bodyAr:
          "نظرية الأعداد للتشفير، الجبر الخطي للذكاء الاصطناعي والاحتمالات للفيزياء: إتقان الرياضيات اليوم يعني امتلاك مفاتيح صناعة المستقبل.",
        bodyFr:
          "Théorie des nombres pour la cryptographie, algèbre linéaire pour l’intelligence artificielle, probabilités pour la physique : maîtriser les mathématiques aujourd’hui, c’est bâtir son siècle.",
        bodyEn:
          "Number theory for cryptography, linear algebra for AI, probability for physics: mastering mathematics today means holding the keys to the future.",
        formulaOrQuote: "∀n ∈ ℕ, P(n) ⇒ P(n+1)",
        captionAr: "من البرهان بالتراجع إلى الخوارزميات الحديثة",
        captionFr: "Du raisonnement par récurrence aux algorithmes modernes",
        captionEn: "From mathematical induction to modern algorithms",
        marginaliaAr: "كل شاشة وكل قمر صناعي يعمل بلغة الرياضيات",
        marginaliaFr: "Chaque algorithme repose sur une preuve rigoureuse",
        marginaliaEn: "Every modern breakthrough rests on rigorous proof",
      },
    ],
  },
  {
    id: "constantine",
    roman: "II",
    shortAr: "قسنطينة",
    shortFr: "Constantine",
    shortEn: "Constantine",
    tagAr: "الفصل الثاني · مدينة العلم والجسور",
    tagFr: "Acte II · La Cité du Savoir",
    tagEn: "Act II · City of Scholarship",
    titleAr: "قسنطينة والرياضيات",
    titleFr: "Constantine & les Mathématiques",
    titleEn: "Constantine & Mathematics",
    leadAr:
      "على صخرتها الشامخة فوق وادي الرمال، تجمع قسنطينة بين ذاكرة علمية عريقة، عمارة هندسية بديعة وجرأة جسورها المعلقة.",
    leadFr:
      "Perchée sur son rocher au-dessus du Rhumel, Constantine unit une mémoire savante séculaire, une géométrie architecturale d’exception et l’audace technique de ses ponts.",
    leadEn:
      "Perched high above the Rhumel gorges, Constantine unites centuries of scholarship, geometric artistry, and the daring engineering of its suspension bridges.",
    accent: "#2DD4BF",
    secondaryAccent: "#F3D689",
    stageBg: "from-[#061C21] via-[#0A2F35] to-[#0D4243]",
    pageBg: "bg-[#0C2B30] text-[#FAF7F0]",
    plateBg: "bg-[#071D22]",
    isLightPaper: false,
    steps: [
      {
        id: "const-1",
        eraAr: "القرن الرابع عشر · ابن القنفذ القسنطيني",
        eraFr: "XIVe siècle · Ibn al-Qunfudh al-Qusantini",
        eraEn: "14th Century · Ibn al-Qunfudh al-Qusantini",
        titleAr: "إرث علماء الرياضيات والفلك بقسنطينة",
        titleFr: "L’héritage des mathématiciens constantinois",
        titleEn: "Constantine’s legacy of mathematicians",
        bodyAr:
          "برز العالم القسنطيني أحمد بن القنفذ في القرن الرابع عشر بمؤلفاته في الحساب والفلك وشروحه لرسائل ابن البناء، مجسداً عراقة الصلة بين قسنطينة والعلوم الدقيقة.",
        bodyFr:
          "Né à Constantine au XIVe siècle, le savant Ahmad ibn al-Qunfudh al-Qusantini laisse une œuvre majeure en arithmétique, astronomie et commentaires des traités d’Ibn al-Banna.",
        bodyEn:
          "Born in 14th-century Constantine, scholar Ahmad ibn al-Qunfudh left lasting works in arithmetic, astronomy, and commentaries on Ibn al-Banna’s mathematical treatises.",
        formulaOrQuote: "Ibn al-Qunfudh · XIVe siècle",
        captionAr: "الدوائر الفلكية وحساب المواقيت",
        captionFr: "Cercles astronomiques et calculs de mesure du temps",
        captionEn: "Astronomical rings and celestial timekeeping",
        marginaliaAr: "قسنطينة: حاضرة الفلك والحساب في المغرب الأوسط",
        marginaliaFr: "Foyer d’arithmétique et d’astronomie du Maghreb central",
        marginaliaEn: "A medieval beacon of arithmetic and astronomy",
      },
      {
        id: "const-2",
        eraAr: "العمارة · قصر أحمد باي",
        eraFr: "Architecture · Palais d’Ahmed Bey",
        eraEn: "Architecture · Ahmed Bey Palace",
        titleAr: "الهندسة المنحوتة في الرخام والزليج",
        titleFr: "La géométrie sculptée dans le marbre et le zellige",
        titleEn: "Geometry sculpted in marble and zellige",
        bodyAr:
          "في أروقة قصر أحمد باي، يخضع كل قوس مفصص وكل نجمة ثمانية لقوانين التناظر الهندسي الدقيق D₈؛ فالفن القسنطيني رياضيات تُرى بالعين.",
        bodyFr:
          "Dans les galeries du Palais d’Ahmed Bey, chaque arc polylobé et chaque rosace octogonale Khatam obéit aux lois exactes de la symétrie diédrale D₈ : une mathématique rendue visible.",
        bodyEn:
          "Across the galleries of Ahmed Bey Palace, every polylobed arch and octagonal Khatam star obeys exact dihedral symmetry D₈—mathematics made visible.",
        formulaOrQuote: "Symétrie diédrale D₈ · Palais du Bey",
        captionAr: "التكوين الهندسي للأقواس والزخارف الثمانية",
        captionFr: "Déploiement géométrique des arcades et rosaces octogonales",
        captionEn: "Geometric unfolding of polylobed arches and stars",
        marginaliaAr: "زخرفة النجمة الثمانية: 8 محاور تناظر متكاملة",
        marginaliaFr: "Étoile Khatam : 8 axes de symétrie parfaits",
        marginaliaEn: "Khatam star: 8 exact axes of symmetry",
      },
      {
        id: "const-3",
        eraAr: "هندسة الجسور · أخاديد وادي الرمال",
        eraFr: "Génie des Ponts · Gorges du Rhumel",
        eraEn: "Bridge Engineering · Rhumel Gorges",
        titleAr: "منحنى السلسلة المعلق بين ضفتين",
        titleFr: "La chaînette suspendue entre deux rives",
        titleEn: "The catenary suspended between cliffs",
        bodyAr:
          "لعبور أخاديد الرمال الشاهقة، ترسم كوابل الجسور المعلقة منحنى السلسلة الزائدي في توازن ميكانيكي ورياضي يجعل من قسنطينة درساً حياً في التحليل.",
        bodyFr:
          "Pour franchir le vertige des gorges, les câbles des ponts suspendus épousent naturellement la courbe hyperbolique de la chaînette : une leçon d’analyse à ciel ouvert.",
        bodyEn:
          "Spanning the dizzying Rhumel gorges, the cables of Constantine’s suspension bridges trace the hyperbolic catenary—an open-air lesson in mathematical analysis.",
        formulaOrQuote: "y = a · cosh(x / a)",
        captionAr: "رسم ديناميكي للكوابل والحمّالات فوق الصخرة",
        captionFr: "Tracé dynamique des câbles et suspentes au-dessus du rocher",
        captionEn: "Dynamic trace of cables above the Rhumel rock",
        marginaliaAr: "جسر سيدي مسيد: توازن القوى في معادلة زائدة",
        marginaliaFr: "36.365° N, 6.614° E · La ville des ponts suspendus",
        marginaliaEn: "36.365° N, 6.614° E · City of Suspension Bridges",
      },
    ],
  },
  {
    id: "sadek-hamani",
    roman: "III",
    shortAr: "الصادق حماني",
    shortFr: "Sadek Hamani",
    shortEn: "Sadek Hamani",
    tagAr: "الفصل الثالث · رمز التربية والتعليم",
    tagFr: "Acte III · Une Figure de Transmission",
    tagEn: "Act III · A Legacy of Education",
    titleAr: "الصادق حماني",
    titleFr: "Sadek Hamani",
    titleEn: "Sadek Hamani",
    leadAr:
      "تسمية صرح علمي ليست مجرد عنوان، بل هي وفاء لرسالة الصادق حماني وتقاليد التربية الرفيعة التي عُرفت بها قسنطينة.",
    leadFr:
      "Donner un nom à une école n’est jamais un hasard : derrière celui de Sadek Hamani vit l’idéal d’une éducation exigeante, enracinée dans la tradition culturelle de Constantine.",
    leadEn:
      "Naming a school is never incidental: behind Sadek Hamani lives the ideal of rigorous education rooted in Constantine’s scholarly heritage.",
    accent: "#C49A45",
    secondaryAccent: "#B85D3B",
    stageBg: "from-[#1A140C] via-[#2A1F11] to-[#3B2B15]",
    pageBg: "bg-[#F6EFE0] text-[#1D160C]",
    plateBg: "bg-[#1A140C]",
    isLightPaper: true,
    steps: [
      {
        id: "sadek-1",
        eraAr: "الجذور · الحركة الإصلاحية بقسنطينة",
        eraFr: "Racines · La Constantine réformiste",
        eraEn: "Roots · Reformist Constantine",
        titleAr: "التعليم كركيزة للنهوض وبناء الإنسان",
        titleFr: "L’éducation comme levier d’émancipation",
        titleEn: "Education as the pillar of renewal",
        bodyAr:
          "ينتمي الصادق حماني إلى المدرسة الإصلاحية القسنطينية التي آمنت بأن نهضة الأوطان تبدأ من القسم الدراسي ومن ترسيخ العلم والأخلاق في نفوس الناشئة.",
        bodyFr:
          "Issu de la lignée intellectuelle constantinoise marquée par l’esprit de l’école badisienne, Sadek Hamani s’inscrit dans une génération convaincue que la renaissance d’un pays commence dans la salle de classe.",
        bodyEn:
          "Shaped by Constantine’s reformist intellectual tradition, Sadek Hamani belonged to a generation convinced that a nation’s renewal begins inside the classroom.",
        formulaOrQuote: "Savoir · Rigueur · Transmission",
        captionAr: "خيط الذاكرة التربوية القسنطينية",
        captionFr: "Fil d’encre dorée de la mémoire éducative constantinoise",
        captionEn: "Golden thread of Constantine’s educational memory",
        marginaliaAr: "صفحة من أرشيف الذاكرة التربوية لقسنطينة",
        marginaliaFr: "Folio d’archive · Lignée éducative de Constantine",
        marginaliaEn: "Archive folio · Constantine’s educational lineage",
      },
      {
        id: "sadek-2",
        eraAr: "العطاء · مدرسة التربية والتعليم",
        eraFr: "Engagement · El Tarbiya wa El Taâlim",
        eraEn: "Dedication · El Tarbiya wa El Taâlim",
        titleAr: "مدير مدرسة التربية والتعليم بقسنطينة",
        titleFr: "Directeur de l’école El Tarbiya wa El Taâlim",
        titleEn: "Director of El Tarbiya wa El Taâlim School",
        bodyAr:
          "على رأس مدرسة التربية والتعليم العريقة بقسنطينة، جسّد الصادق حماني نموذج المربي الحازم والمُلهم الذي كوّن أجيالاً متشبعة بالانضباط وحب المعرفة.",
        bodyFr:
          "À la direction de l’emblématique école El Tarbiya wa El Taâlim de Constantine, Sadek Hamani incarne une pédagogie exigeante et bienveillante, formant des générations attachées à la méthode.",
        bodyEn:
          "Leading Constantine’s renowned El Tarbiya wa El Taâlim school, Sadek Hamani embodied demanding yet inspiring mentorship, shaping generations devoted to discipline and inquiry.",
        formulaOrQuote: "« التربية والتعليم » · Constantine",
        captionAr: "قوس التوريث العلمي بين الأجيال",
        captionFr: "L’arche de la transmission : du maître aux générations futures",
        captionEn: "The arch of transmission across generations",
        marginaliaAr: "التربية قبل التلقين، والمنهج قبل الحفظ",
        marginaliaFr: "Former l’esprit autant que transmettre le savoir",
        marginaliaEn: "Forming character alongside rigorous knowledge",
      },
      {
        id: "sadek-3",
        eraAr: "الامتداد · من المتوسطة إلى القطب الجهوي",
        eraFr: "Héritage · Du CEM au Pôle Régional",
        eraEn: "Heritage · From Middle School to Regional Hub",
        titleAr: "اسم يواصل إلهام الأجيال الجديدة",
        titleFr: "Un nom qui traverse les générations",
        titleEn: "A name inspiring new generations",
        bodyAr:
          "بعد أن ارتبط اسمه بذاكرة أجيال من تلاميذ متوسطة الصادق حماني بحي الدقسي عبد السلام، ها هو اليوم يحمل مشعل ثانوية جهوية رائدة في الرياضيات.",
        bodyFr:
          "Après avoir marqué la mémoire de milliers de collégiens au CEM Sadek Hamani de la Cité Daksi Abdeslam, son nom accompagne désormais l’ambition scientifique d’un lycée régional d’excellence.",
        bodyEn:
          "After marking the memory of generations at Sadek Hamani Middle School in Cité Daksi Abdeslam, his name now guides a regional center of excellence in mathematics.",
        formulaOrQuote: "Cité Daksi Abdeslam · Constantine",
        captionAr: "الانتقال نحو ميلاد الثانوية الجهوية للرياضيات",
        captionFr: "Transition vers la naissance du lycée d’excellence",
        captionEn: "Transition toward the birth of the regional high school",
        marginaliaAr: "وفاء للماضي وانفتاح على المستقبل",
        marginaliaFr: "D’une mémoire locale à un rayonnement régional",
        marginaliaEn: "From local memory to regional excellence",
      },
    ],
  },
  {
    id: "lycee",
    roman: "IV",
    shortAr: "الثانوية",
    shortFr: "Le Lycée",
    shortEn: "The School",
    tagAr: "الفصل الرابع · تاريخ يُكتب اليوم",
    tagFr: "Acte IV · L’Histoire en Train de s’Écrire",
    tagEn: "Act IV · History in the Making",
    titleAr: "الثانوية الجهوية للرياضيات",
    titleFr: "Le Lycée Régional des Mathématiques",
    titleEn: "Regional High School of Mathematics",
    leadAr:
      "بدأت رحلة الصرح العلمي يوم 3 أكتوبر 2024 بحي الدقسي عبد السلام لتفتح أفقاً جديداً لنوابغ الشرق والجنوب الشرقي الجزائري.",
    leadFr:
      "Inauguré le 3 octobre 2024 à la Cité Daksi Abdeslam, notre établissement ouvre un nouveau chapitre pour les talents scientifiques de l’Est et du Sud-Est algérien.",
    leadEn:
      "Inaugurated on October 3, 2024 in Cité Daksi Abdeslam, our school opens a new chapter for scientific talents from Eastern and South-Eastern Algeria.",
    accent: "#0F766E",
    secondaryAccent: "#C49A45",
    stageBg: "from-[#0E2438] via-[#13354A] to-[#0F4C4A]",
    pageBg: "bg-[#FFFDF8] text-[#0B192C]",
    plateBg: "bg-[#F7F3E9]",
    isLightPaper: true,
    steps: [
      {
        id: "lycee-1",
        eraAr: "3 أكتوبر 2024 · التدشين الرسمي",
        eraFr: "3 Octobre 2024 · Inauguration Officielle",
        eraEn: "October 3, 2024 · Official Inauguration",
        titleAr: "ميلاد قطب وطني للتميز الرياضي",
        titleFr: "Naissance d’un pôle régional d’excellence",
        titleEn: "Birth of a regional center of excellence",
        bodyAr:
          "على خطى ثانوية الرياضيات بالقبة، افتتحت الثانوية الجهوية الصادق حماني أبوابها رسمياً بقسنطينة لتوفير تأطير علمي رفيع لنخب التلاميذ في جميع المواد.",
        bodyFr:
          "Dans la lignée du lycée national de Kouba, le Lycée Régional Sadek Hamani ouvre officiellement ses portes à Constantine pour offrir un encadrement scientifique exigeant dans toutes les disciplines.",
        bodyEn:
          "Following the footsteps of Kouba’s national mathematics high school, Sadek Hamani Regional High School officially opened in Constantine to offer high-level mentorship across all subjects.",
        formulaOrQuote: "3 Octobre 2024 · Cité Daksi Abdeslam",
        captionAr: "الانطلاقة الرسمية للتقليد الأكاديمي الجديد",
        captionFr: "Première pierre d’une nouvelle tradition académique",
        captionEn: "First milestone of a new academic tradition",
        marginaliaAr: "صفحة جديدة في تاريخ التعليم الثانوي بالشرق",
        marginaliaFr: "Une page neuve pour les sciences dans l’Est algérien",
        marginaliaEn: "A fresh chapter for sciences in Eastern Algeria",
      },
      {
        id: "lycee-2",
        eraAr: "الدفعة التأسيسية · الشرق والجنوب الشرقي",
        eraFr: "Promotion Fondatrice · Est & Sud-Est",
        eraEn: "Founding Class · East & South-East",
        titleAr: "نخبة التلاميذ من 22 ولاية في صرح واحد",
        titleFr: "Des talents réunis de 22 wilayas de l’Est et du Sud-Est",
        titleEn: "Young minds united from 22 Eastern & South-Eastern wilayas",
        bodyAr:
          "اجتمع تلاميذ وتلميذات متفوقون بعد شهادة التعليم المتوسط من الساحل والهضاب والأوراس والجنوب الشرقي في مجتمع علمي واحد يجمعه النظام الداخلي والنوادي العلمية.",
        bodyFr:
          "Sélectionnés après le BEM sur moyenne pondérée, filles et garçons du littoral, des Hauts Plateaux, des Aurès et du Sud-Est forment une communauté soudée autour de l’internat et des clubs.",
        bodyEn:
          "Selected after the national BEM exam by weighted average, students from the coast, plateaus, Aures, and South-East build a close-knit community around boarding life and scientific clubs.",
        formulaOrQuote: "22 Wilayas · Est & Sud-Est Algérien",
        captionAr: "التقاء المواهب الجهوية في قسنطينة",
        captionFr: "Convergence des talents régionaux vers Constantine",
        captionEn: "Regional talents converging on Constantine",
        marginaliaAr: "المعدل الموزون = (الرياضيات × 2 + معدل BEM) ÷ 3",
        marginaliaFr: "Formule BEM : (Maths × 2 + Moyenne BEM) / 3",
        marginaliaEn: "BEM Formula: (Math × 2 + BEM Avg) / 3",
      },
      {
        id: "lycee-3",
        eraAr: "أولى التتويجات · ومستقبل يُصنع الآن",
        eraFr: "Premiers Lauriers · La Dynamique est Lancée",
        eraEn: "Early Laurels · Momentum in Motion",
        titleAr: "المرتبة الأولى ما بين الثانويات… والقادم أجمل",
        titleFr: "1re place au concours inter-lycées — et la suite",
        titleEn: "1st place in the Wilaya finals — and counting",
        bodyAr:
          "بعد تتويجها بالمرتبة الأولى في نهائي مسابقة ما بين الثانويات بولاية قسنطينة، تواصل الثانوية تحضير دفعاتها للأولمبياد وللبكالوريا وللمدارس العليا للعلوم والهندسة.",
        bodyFr:
          "Déjà couronné de la 1re place à la finale de wilaya du concours inter-lycées de Constantine, le lycée prépare ses promotions aux Olympiades, au Baccalauréat d’excellence et aux grandes écoles.",
        bodyEn:
          "Already crowned 1st place at the Constantine wilaya inter-school finals, the school prepares its students for Olympiads, Baccalaureate honors, and leading engineering schools.",
        formulaOrQuote: "★ N°1 Inter-Lycées · Promotion en marche",
        captionAr: "مسار التميز يتسارع مع كل دفعة جديدة",
        captionFr: "La frise vivante des premières victoires",
        captionEn: "Living timeline of the school’s first victories",
        marginaliaAr: "اقلب الصفحة الأخيرة لاكتشاف الفصل الخامس…",
        marginaliaFr: "Tournez la dernière page pour le Chapitre V…",
        marginaliaEn: "Turn to the final page for Chapter V…",
      },
    ],
  },
];
