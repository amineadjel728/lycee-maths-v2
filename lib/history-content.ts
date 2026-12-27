export type HistoryActId = "mathematiques" | "constantine" | "sadek-hamani" | "lycee";

export type HistoryStep = {
  id: string;
  eraFr: string;
  eraAr: string;
  titleFr: string;
  titleAr: string;
  bodyFr: string;
  bodyAr: string;
  formulaOrQuote: string;
  captionFr: string;
  captionAr: string;
};

export type HistoryAct = {
  id: HistoryActId;
  roman: string;
  tagFr: string;
  tagAr: string;
  titleFr: string;
  titleAr: string;
  leadFr: string;
  leadAr: string;
  accent: string;
  secondaryAccent: string;
  bgGradient: string;
  isLightFinale?: boolean;
  steps: HistoryStep[];
};

export const HISTORY_ACTS: HistoryAct[] = [
  {
    id: "mathematiques",
    roman: "I",
    tagFr: "Acte I · Le Langage Universel",
    tagAr: "الفصل الأول · اللغة الكونية",
    titleFr: "L’Histoire des Mathématiques",
    titleAr: "تاريخ الرياضيات",
    leadFr:
      "Des premières mesures de la terre aux théorèmes qui gouvernent l’informatique moderne, chaque époque a affiné l’art de démontrer.",
    leadAr:
      "من أولى قياسات الأرض والنجوم إلى المبرهنات التي تحكم علوم العصر الحديث، صقلت كل حضارة فنّ البرهان.",
    accent: "#38BDF8",
    secondaryAccent: "#F3D689",
    bgGradient: "from-[#071324] via-[#0C213D] to-[#102E52]",
    steps: [
      {
        id: "maths-1",
        eraFr: "Antiquité · Géométrie & Harmonie",
        eraAr: "العصور القديمة · الهندسة والتناغم",
        titleFr: "Mesurer le monde par la démonstration",
        titleAr: "قياس العالم بقوة البرهان",
        bodyFr:
          "Avec Euclide, la géométrie cesse d’être un simple recueil de recettes pratiques : quelques axiomes suffisent pour bâtir un édifice logique indestructible, où le nombre d’or et les proportions régissent l’espace.",
        bodyAr:
          "مع إقليدس، تحولت الهندسة من مجرد حسابات عملية إلى بناء منطقي متماسك ينطلق من بديهيات قليلة ليؤسس للبرهان الصارم والنسب الذهبية.",
        formulaOrQuote: "φ = (1 + √5) / 2 ≈ 1,618",
        captionFr: "Construction de la spirale d’or et des triangles semblables",
        captionAr: "رسم الحلزون الذهبي والمثلثات المتشابهة",
      },
      {
        id: "maths-2",
        eraFr: "IXe – XIIe siècle · L’Âge d’Or de l’Algèbre",
        eraAr: "القرن 9 – 12 م · العصر الذهبي للجبر",
        titleFr: "Al-Khwarizmi et la puissance du symbole",
        titleAr: "الخوارزمي وقوة الرمز والخوارزمية",
        bodyFr:
          "En fondant l’algèbre (Al-Jabr) comme discipline autonome, les savants du monde arabo-musulman libèrent le raisonnement du cas particulier : une équation résout d’un seul geste une infinité de problèmes.",
        bodyAr:
          "بتأسيس علم الجبر كفرع مستقل، حرر العلماء التفكير الرياضي من الحالات الجزئية لتصبح المعادلة الواحدة مفتاحاً لحل ما لا نهاية من المسائل.",
        formulaOrQuote: "ax² + bx + c = 0  ·  Al-Jabr",
        captionFr: "De la géométrie des aires à la résolution symbolique",
        captionAr: "من هندسة المساحات إلى الحل الجبري العام",
      },
      {
        id: "maths-3",
        eraFr: "XVIIe – XIXe siècle · L’Infini maîtrisé",
        eraAr: "القرن 17 – 19 م · ترويض اللانهاية",
        titleFr: "Analyse, courbes et beauté d’Euler",
        titleAr: "التحليل، المنحنيات وجمال أويلر",
        bodyFr:
          "Le calcul différentiel et intégral permet de décrire le mouvement, les orbites et la tension des câbles. Cinq constantes fondamentales finissent même par se réunir dans une seule identité d’une pureté absolue.",
        bodyAr:
          "مكّن حساب التفاضل والتكامل من وصف الحركة والمدارات وتوتر الجسور، قبل أن تجتمع خمسة ثوابت كونية في متطابقة أويلر الشهيرة.",
        formulaOrQuote: "e^(iπ) + 1 = 0",
        captionFr: "Le cercle trigonométrique complexe et la convergence",
        captionAr: "الدائرة المثلثية المركبة وتقارب المتتاليات",
      },
      {
        id: "maths-4",
        eraFr: "XXe – XXIe siècle · Abstraction & Numérique",
        eraAr: "القرن 20 – 21 م · التجريد والعصر الرقمي",
        titleFr: "Le socle invisible du monde contemporain",
        titleAr: "الأساس الخفي للعالم المعاصر",
        bodyFr:
          "Théorie des nombres pour la cryptographie, algèbre linéaire pour l’intelligence artificielle, probabilités pour la physique : maîtriser les mathématiques aujourd’hui, c’est choisir d’être bâtisseur de son siècle.",
        bodyAr:
          "نظرية الأعداد للتشفير، الجبر الخطي للذكاء الاصطناعي والاحتمالات للفيزياء: إتقان الرياضيات اليوم يعني امتلاك مفاتيح صناعة المستقبل.",
        formulaOrQuote: "∀n ∈ ℕ,  P(n) ⇒ P(n+1)",
        captionFr: "Du raisonnement par récurrence aux algorithmes modernes",
        captionAr: "من البرهان بالتراجع إلى الخوارزميات الحديثة",
      },
    ],
  },
  {
    id: "constantine",
    roman: "II",
    tagFr: "Acte II · La Cité du Savoir",
    tagAr: "الفصل الثاني · مدينة العلم والجسور",
    titleFr: "Constantine & les Mathématiques",
    titleAr: "قسنطينة والرياضيات",
    leadFr:
      "Perchée sur son rocher au-dessus du Rhumel, Constantine unit une mémoire savante séculaire, une géométrie architecturale d’exception et l’audace technique de ses ponts.",
    leadAr:
      "على صخرتها الشامخة فوق وادي الرمال، تجمع قسنطينة بين ذاكرة علمية عريقة، عمارة هندسية بديعة وجرأة جسورها المعلقة.",
    accent: "#2DD4BF",
    secondaryAccent: "#F3D689",
    bgGradient: "from-[#071F24] via-[#0B3337] to-[#0D4645]",
    steps: [
      {
        id: "const-1",
        eraFr: "XIVe siècle · Ibn al-Qunfudh al-Qusantini",
        eraAr: "القرن الرابع عشر · ابن القنفذ القسنطيني",
        titleFr: "L’héritage des mathématiciens constantinois",
        titleAr: "إرث علماء الرياضيات والفلك بقسنطينة",
        bodyFr:
          "Né à Constantine au XIVe siècle, le savant Ahmad ibn al-Qunfudh al-Qusantini laisse une œuvre remarquable en arithmétique, calcul astronomique et commentaires des traités d’Ibn al-Banna, rayonnant bien au-delà de sa cité.",
        bodyAr:
          "برز العالم القسنطيني أحمد بن القنفذ في القرن الرابع عشر بمؤلفاته في الحساب والفلك وشروحه لرسائل ابن البناء، مجسداً عراقة الصلة بين قسنطينة والعلوم الدقيقة.",
        formulaOrQuote: "Ibn al-Qunfudh · XIVe siècle",
        captionFr: "Cercles astronomiques et calculs de mesure du temps",
        captionAr: "الدوائر الفلكية وحساب المواقيت",
      },
      {
        id: "const-2",
        eraFr: "Architecture · Palais d’Ahmed Bey",
        eraAr: "العمارة · قصر أحمد باي",
        titleFr: "La géométrie sculptée dans le marbre et le zellige",
        titleAr: "الهندسة المنحوتة في الرخام والزليج",
        bodyFr:
          "Dans les galeries du Palais d’Ahmed Bey, chaque arc polylobé et chaque rosace octogonale Khatam obéit aux lois exactes de la symétrie diédrale D₈ : l’art constantinois est une mathématique rendue visible.",
        bodyAr:
          "في أروقة قصر أحمد باي، يخضع كل قوس مفصص وكل نجمة ثمانية لقوانين التناظر الهندسي الدقيق D₈؛ فالفن القسنطيني رياضيات تُرى بالعين.",
        formulaOrQuote: "Symétrie diédrale D₈ · Arcs polylobés",
        captionFr: "Déploiement géométrique des arcades et rosaces octogonales",
        captionAr: "التكوين الهندسي للأقواس والزخارف الثمانية",
      },
      {
        id: "const-3",
        eraFr: "Génie des Ponts · Gorges du Rhumel",
        eraAr: "هندسة الجسور · أخاديد وادي الرمال",
        titleFr: "La chaînette suspendue entre deux rives",
        titleAr: "منحنى السلسلة المعلق بين ضفتين",
        bodyFr:
          "Pour franchir le vertige des gorges, les câbles des ponts suspendus épousent naturellement la courbe hyperbolique de la chaînette : un équilibre de forces qui fait de Constantine une leçon d’analyse à ciel ouvert.",
        bodyAr:
          "لعبور أخاديد الرمال الشاهقة، ترسم كوابل الجسور المعلقة منحنى السلسلة الزائدي في توازن ميكانيكي ورياضي يجعل من قسنطينة درساً حياً في التحليل.",
        formulaOrQuote: "y = a · cosh(x / a)",
        captionFr: "Tracé dynamique des câbles et suspentes au-dessus du rocher",
        captionAr: "رسم ديناميكي للكوابل والحمّالات فوق الصخرة",
      },
    ],
  },
  {
    id: "sadek-hamani",
    roman: "III",
    tagFr: "Acte III · Une Figure de Transmission",
    tagAr: "الفصل الثالث · رمز التربية والتعليم",
    titleFr: "Sadek Hamani",
    titleAr: "الصادق حماني",
    leadFr:
      "Donner un nom à une école n’est jamais un hasard : derrière celui de Sadek Hamani vit l’idéal d’une éducation exigeante, enracinée dans la tradition culturelle de Constantine.",
    leadAr:
      "تسمية صرح علمي ليست مجرد عنوان، بل هي وفاء لرسالة الصادق حماني وتقاليد التربية الرفيعة التي عُرفت بها مدينة قسنطينة.",
    accent: "#F3D689",
    secondaryAccent: "#D97757",
    bgGradient: "from-[#16120B] via-[#261D10] to-[#362712]",
    steps: [
      {
        id: "sadek-1",
        eraFr: "Racines · La Constantine réformiste",
        eraAr: "الجذور · الحركة الإصلاحية بقسنطينة",
        titleFr: "L’éducation comme levier d’émancipation",
        titleAr: "التعليم كركيزة للنهوض وبناء الإنسان",
        bodyFr:
          "Issu de la lignée intellectuelle constantinoise marquée par le mouvement réformiste et l’esprit de l’école badisienne, Sadek Hamani s’inscrit dans une génération convaincue que la renaissance d’un pays commence dans la salle de classe.",
        bodyAr:
          "ينتمي الصادق حماني إلى المدرسة الإصلاحية القسنطينية التي آمنت بأن نهضة الأوطان تبدأ من القسم الدراسي ومن ترسيخ العلم والأخلاق في نفوس الناشئة.",
        formulaOrQuote: "Savoir · Rigueur · Transmission",
        captionFr: "Fil d’encre dorée de la mémoire éducative constantinoise",
        captionAr: "خيط الذاكرة التربوية القسنطينية",
      },
      {
        id: "sadek-2",
        eraFr: "Engagement · El Tarbiya wa El Taâlim",
        eraAr: "العطاء · مدرسة التربية والتعليم",
        titleFr: "Directeur de l’école El Tarbiya wa El Taâlim",
        titleAr: "مدير مدرسة التربية والتعليم بقسنطينة",
        bodyFr:
          "À la direction de l’emblématique école El Tarbiya wa El Taâlim de Constantine, Sadek Hamani incarne un modèle de pédagogie exigeante et bienveillante, formant des générations d’élèves attachés à la méthode et au respect du savoir.",
        bodyAr:
          "على رأس مدرسة التربية والتعليم العريقة بقسنطينة، جسّد الصادق حماني نموذج المربي الحازم والمُلهم الذي كوّن أجيالاً متشبعة بالانضباط وحب المعرفة.",
        formulaOrQuote: "« التربية والتعليم » · Constantine",
        captionFr: "L’arche de la transmission : du maître aux générations futures",
        captionAr: "قوس التوريث العلمي بين الأجيال",
      },
      {
        id: "sadek-3",
        eraFr: "Héritage · Du CEM au Pôle Régional",
        eraAr: "الامتداد · من المتوسطة إلى القطب الجهوي",
        titleFr: "Un nom qui traverse les générations",
        titleAr: "اسم يواصل إلهام الأجيال الجديدة",
        bodyFr:
          "Après avoir marqué la mémoire de milliers de collégiens au CEM Sadek Hamani de la Cité Daksi Abdeslam, son nom accompagne désormais l’ambition scientifique d’un lycée régional d’excellence dédié aux mathématiques.",
        bodyAr:
          "بعد أن ارتبط اسمه بذاكرة أجيال من تلاميذ متوسطة الصادق حماني بحي الدقسي عبد السلام، ها هو اليوم يحمل مشعل ثانوية جهوية رائدة في الرياضيات.",
        formulaOrQuote: "De l’héritage d’hier aux chercheurs de demain",
        captionFr: "Transition vers la naissance du lycée d’excellence",
        captionAr: "الانتقال نحو ميلاد الثانوية الجهوية للرياضيات",
      },
    ],
  },
  {
    id: "lycee",
    roman: "IV",
    tagFr: "Acte IV · L’Histoire en Train de s’Écrire",
    tagAr: "الفصل الرابع · تاريخ يُكتب اليوم",
    titleFr: "Le Lycée Régional des Mathématiques",
    titleAr: "الثانوية الجهوية للرياضيات",
    leadFr:
      "Inauguré le 3 octobre 2024 à la Cité Daksi Abdeslam, notre établissement ouvre un nouveau chapitre pour les talents scientifiques de tout l’Est et du Sud-Est algérien.",
    leadAr:
      "بدأت رحلة الصرح العلمي يوم 3 أكتوبر 2024 بحي الدقسي عبد السلام لتفتح أفقاً جديداً لنوابغ الشرق والجنوب الشرقي الجزائري.",
    accent: "#0F766E",
    secondaryAccent: "#C49A45",
    bgGradient: "from-[#FAF7F0] via-[#F5EFE2] to-[#ECE4D2]",
    isLightFinale: true,
    steps: [
      {
        id: "lycee-1",
        eraFr: "3 Octobre 2024 · Inauguration Officielle",
        eraAr: "3 أكتوبر 2024 · التدشين الرسمي",
        titleFr: "Naissance d’un pôle national d’excellence",
        titleAr: "ميلاد قطب وطني للتميز الرياضي",
        bodyFr:
          "Dans la lignée du lycée national des mathématiques de Kouba, le Lycée Régional Sadek Hamani ouvre officiellement ses portes à Constantine pour offrir aux meilleurs élèves un encadrement scientifique de haut niveau.",
        bodyAr:
          "على خطى ثانوية الرياضيات بالقبة، افتتحت الثانوية الجهوية الصادق حماني أبوابها رسمياً بقسنطينة لتوفير تأطير علمي رفيع لنخب التلاميذ.",
        formulaOrQuote: "3 Octobre 2024 · Cité Daksi Abdeslam",
        captionFr: "Première pierre d’une nouvelle tradition académique",
        captionAr: "الانطلاقة الرسمية للتقليد الأكاديمي الجديد",
      },
      {
        id: "lycee-2",
        eraFr: "Promotion Fondatrice · Est & Sud-Est",
        eraAr: "الدفعة التأسيسية · الشرق والجنوب الشرقي",
        titleFr: "112 pionniers venus de près de vingt wilayas",
        titleAr: "112 تلميذاً رائداً من نحو عشرين ولاية",
        bodyFr:
          "Sélectionnés après le BEM sur moyenne pondérée, filles et garçons venus du littoral, des Hauts Plateaux, des Aurès et du Sud-Est forment une communauté soudée autour de l’internat, des clubs scientifiques et de l’entraide.",
        bodyAr:
          "اجتمع تلاميذ وتلميذات متفوقون بعد شهادة التعليم المتوسط من الساحل والهضاب والأوراس والجنوب الشرقي في مجتمع علمي واحد يجمعه النظام الداخلي والنوادي العلمية.",
        formulaOrQuote: "112 élèves · Est & Sud-Est Algérien",
        captionFr: "Convergence des talents régionaux vers Constantine",
        captionAr: "التقاء المواهب الجهوية في قسنطينة",
      },
      {
        id: "lycee-3",
        eraFr: "Premiers Lauriers · & La Suite à Écrire",
        eraAr: "أولى التتويجات · ومستقبل يُصنع الآن",
        titleFr: "1re place au concours inter-lycées — et demain ?",
        titleAr: "المرتبة الأولى ما بين الثانويات… والقادم أجمل",
        bodyFr:
          "Déjà couronné de la 1re place à la finale de wilaya du concours inter-lycées de Constantine, le lycée prépare aujourd’hui ses promotions aux Olympiades, au Baccalauréat d’excellence et aux grandes écoles scientifiques.",
        bodyAr:
          "بعد تتويجها بالمرتبة الأولى في نهائي مسابقة ما بين الثانويات بولاية قسنطينة، تواصل الثانوية تحضير دفعاتها للأولمبياد وللبكالوريا وللمدارس العليا للعلوم والهندسة.",
        formulaOrQuote: "★ N°1 Inter-Lycées · Promotion en marche",
        captionFr: "Les pages suivantes s’écrivent chaque jour dans nos salles",
        captionAr: "الصفحات القادمة تُكتب كل يوم داخل أقسامنا",
      },
    ],
  },
];
