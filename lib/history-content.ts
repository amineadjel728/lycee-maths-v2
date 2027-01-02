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
  highlightsAr: string[];
  highlightsFr: string[];
  highlightsEn: string[];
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
    accent: "#173F5F",
    secondaryAccent: "#8C6223",
    steps: [
      {
        id: "maths-1",
        eraAr: "العصور القديمة · الهندسة والبرهان",
        eraFr: "Antiquité · Géométrie & Démonstration",
        eraEn: "Antiquity · Geometry & Proof",
        titleAr: "قياس العالم بقوة البرهان الإقليدي",
        titleFr: "Mesurer le monde par la démonstration",
        titleEn: "Measuring the world through proof",
        bodyAr:
          "بدأت الرياضيات كأداة عملية لمسح الأراضي الزراعية ورصد الفصول في بابل ومصر القديمة، قبل أن تشهد نقلة نوعية مع إقليدس في كتابه «الأصول». لأول مرة، لم يعد يكفي التحقق بالتجربة: خمس مسلّمات بسيطة صارت أساساً لبناء مئات المبرهنات البرهانية الدقيقة حول الأشكال والنسب والأعداد الأولية.",
        bodyFr:
          "Nées des besoins pratiques d’arpentage et d’astronomie en Mésopotamie et en Égypte, les mathématiques changent de nature avec les Éléments d’Euclide. Il ne suffit plus de constater : à partir de quelques axiomes simples, la démonstration déductive bâtit un édifice logique valable partout et pour toujours.",
        bodyEn:
          "Born from surveying and astronomy in Babylon and ancient Egypt, mathematics transformed with Euclid’s Elements. Observation alone was no longer enough: starting from a handful of axioms, deductive proof erected a timeless logical framework for geometry and prime numbers.",
        highlightsAr: [
          "كتاب «الأصول» لإقليدس (حوالي 300 ق.م): 13 مقالة شكّلت مرجع الهندسة لأكثر من ألفي عام.",
          "البرهان على لانهائية الأعداد الأولية واكتشاف الأعداد غير الناطقة مثل √2.",
          "النسبة الذهبية φ وظهورها في الهندسة والتناسب المعماري والطبيعة.",
        ],
        highlightsFr: [
          "Les Éléments d’Euclide (~300 av. J.-C.) : 13 livres de référence pendant plus de 2 000 ans.",
          "Première démonstration de l’infinité des nombres premiers et découverte des irrationnels (√2).",
          "Étude du nombre d’or φ et des polyèdres réguliers par l’école pythagoricienne.",
        ],
        highlightsEn: [
          "Euclid’s Elements (~300 BCE): 13 books serving as the gold standard for over 2,000 years.",
          "First proof of infinitely many prime numbers and discovery of irrationals like √2.",
          "Geometric study of the golden ratio φ and the regular Platonic solids.",
        ],
        formulaOrQuote: "φ = (1 + √5) / 2 ≈ 1.618",
        captionAr: "رسم الحلزون الذهبي والمستطيلات المتناسبة",
        captionFr: "Construction de la spirale d’or et des rectangles semblables",
        captionEn: "Construction of the golden spiral and harmonic rectangles",
        marginaliaAr: "« لا يوجد طريق ملكي إلى الهندسة » — إقليدس",
        marginaliaFr: "« Il n’y a pas de voie royale en géométrie » — Euclide",
        marginaliaEn: "“There is no royal road to geometry.” — Euclid",
      },
      {
        id: "maths-2",
        eraAr: "القرن 9 – 12 م · العصر الذهبي للجبر",
        eraFr: "IXe – XIIe siècle · L’Âge d’Or de l’Algèbre",
        eraEn: "9th – 12th Century · The Golden Age of Algebra",
        titleAr: "الخوارزمي وميلاد الجبر والخوارزميات",
        titleFr: "Al-Khwarizmi, l’algèbre et l’algorithme",
        titleEn: "Al-Khwarizmi, algebra, and algorithms",
        bodyAr:
          "في «بيت الحكمة» ببغداد، وضع محمد بن موسى الخوارزمي كتاب «المختصر في حساب الجبر والمقابلة»، فأسس الجبر كعلم مستقل عن الهندسة. كما ساهم علماء الحضارة الإسلامية — من الكرجي وعمر الخيام إلى ابن الهيثم ومدارس المغرب والأندلس — في نشر النظام العشري الهندي-العربي وتطوير طرق البرهان بالتراجع وحساب المثلثات.",
        bodyFr:
          "À la Maison de la Sagesse de Bagdad, Al-Khwarizmi publie le traité fondateur d’Al-Jabr, qui affranchit l’algèbre de la géométrie : une même équation résout désormais une infinité de problèmes. D’Al-Karaji à Omar Khayyam et aux savants du Maghreb, le calcul décimal, la trigonométrie et les prémices de la récurrence transforment la science.",
        bodyEn:
          "At Baghdad’s House of Wisdom, Al-Khwarizmi authored the foundational treatise on Al-Jabr, establishing algebra as an autonomous discipline. Alongside Al-Karaji, Omar Khayyam, and Maghrebi scholars, this era spread decimal positional notation, advanced trigonometry, and early inductive proofs.",
        highlightsAr: [
          "حوالي 820 م: صدور «الكتاب المختصر في حساب الجبر والمقابلة» وحل معادلات الدرجة الثانية.",
          "نشر الأرقام الهندية-العربية والنظام العشري ومفهوم الصفر نحو حوض المتوسط وأوروبا.",
          "عمر الخيام يصنف معادلات الدرجة الثالثة هندسياً، والكرجي يمهد للبرهان بالتراجع.",
        ],
        highlightsFr: [
          "~820 : traité d’Al-Jabr d’Al-Khwarizmi et résolution systématique du second degré.",
          "Diffusion du système décimal positionnel et du zéro dans tout le bassin méditerranéen.",
          "Omar Khayyam résout des cubiques par intersections de coniques ; Al-Karaji ébauche la récurrence.",
        ],
        highlightsEn: [
          "~820 CE: Al-Khwarizmi’s Al-Jabr introduces systematic quadratic equation solving.",
          "Spread of Hindu-Arabic numerals, positional notation, and zero across the Mediterranean.",
          "Omar Khayyam solves cubics via conic sections; Al-Karaji pioneers early induction.",
        ],
        formulaOrQuote: "ax² + bx + c = 0 · Al-Jabr",
        captionAr: "من هندسة المساحات إلى الحل الجبري العام",
        captionFr: "De la géométrie des aires à la résolution symbolique",
        captionEn: "From geometric squares to general symbolic equations",
        marginaliaAr: "من اسمه اشتُقّت كلمة « خوارزمية » (Algorithm)",
        marginaliaFr: "Son nom latinisé a donné le mot « algorithme »",
        marginaliaEn: "His Latinized name gave the world the word “algorithm”",
      },
      {
        id: "maths-3",
        eraAr: "القرن 17 – 19 م · ترويض اللانهاية",
        eraFr: "XVIIe – XIXe siècle · L’Infini maîtrisé",
        eraEn: "17th – 19th Century · Taming the Infinite",
        titleAr: "التحليل الرياضي، المنحنيات وجمال أويلر",
        titleFr: "Analyse, calcul infinitésimal et beauté d’Euler",
        titleEn: "Calculus, curves, and Euler’s elegance",
        bodyAr:
          "بوصل الجبر بالهندسة عبر الإحداثيات الديكارتية، ثم ابتكار حساب التفاضل والتكامل مع نيوتن ولايبنتز، صار بوسع الرياضيات وصف الحركة المتغيرة، المدارات الكوكبية وتوتر الجسور المعلقة. وجاء ليونهارد أويلر وكارل فريدريش غاوس ليمنحا التحليل والأعداد المركبة لغتهما الحديثة الدقيقة.",
        bodyFr:
          "En reliant algèbre et géométrie par les coordonnées cartésiennes, puis en inventant le calcul différentiel et intégral (Newton et Leibniz), les mathématiques deviennent capables de modéliser le mouvement, les orbites et la mécanique des ponts. Euler, Gauss et Cauchy donnent ensuite à l’analyse et aux complexes toute leur rigueur.",
        bodyEn:
          "By uniting algebra and geometry through Cartesian coordinates and inventing calculus (Newton and Leibniz), mathematics unlocked motion, planetary orbits, and structural mechanics. Euler, Gauss, and Cauchy then gave analysis and complex numbers their modern rigor.",
        highlightsAr: [
          "القرن 17: الهندسة التحليلية لديكارت وحساب التفاضل والتكامل لنيوتن ولايبنتز.",
          "القرن 18: أويلر يعمّم ترميز الدوال f(x) والعدد e ويكتب متطابقته الخالدة e^(iπ)+1=0.",
          "القرن 19: كوشي وفايرشتراس يضبطان تعريف النهايات والاستمرارية بدقة صارمة.",
        ],
        highlightsFr: [
          "XVIIe s. : géométrie analytique de Descartes et calcul infinitésimal (Newton, Leibniz).",
          "XVIIIe s. : Euler impose la notation f(x), le nombre e et relie cinq constantes dans e^(iπ)+1=0.",
          "XIXe s. : Cauchy et Weierstrass fondent la rigueur moderne des limites et de la continuité.",
        ],
        highlightsEn: [
          "17th c.: Descartes’ analytic geometry and Newton–Leibniz differential calculus.",
          "18th c.: Euler popularizes f(x), e, and unites five constants in e^(iπ)+1=0.",
          "19th c.: Cauchy and Weierstrass establish modern rigor for limits and continuity.",
        ],
        formulaOrQuote: "e^(iπ) + 1 = 0",
        captionAr: "الدائرة المثلثية المركبة وتقارب المتتاليات",
        captionFr: "Le cercle trigonométrique complexe et la convergence",
        captionEn: "The complex unit circle and analytic convergence",
        marginaliaAr: "خمسة ثوابت كونية في سطر واحد: e, i, π, 1, 0",
        marginaliaFr: "Cinq constantes universelles réunies : e, i, π, 1, 0",
        marginaliaEn: "Five universal constants in one line: e, i, π, 1, 0",
      },
      {
        id: "maths-4",
        eraAr: "القرن 20 – 21 م · التجريد والعصر الرقمي",
        eraFr: "XXe – XXIe siècle · Abstraction & Numérique",
        eraEn: "20th – 21st Century · Abstraction & Digital Age",
        titleAr: "الأساس الخفي لعلوم وتكنولوجيا القرن 21",
        titleFr: "Le socle invisible du monde contemporain",
        titleEn: "The invisible foundation of the modern era",
        bodyAr:
          "في القرن العشرين، أسّس المنطق الرياضي وآلة تورينغ لعلم الحاسوب، بينما أصبحت البنى الجبرية والاحتمالات ركيزة للفيزياء الحديثة والاتصالات. واليوم، خلف كل معاملة مشفرة أو نموذج ذكاء اصطناعي أو قمر صناعي، تقف نظرية الأعداد، الجبر الخطي والتحسين الرياضي.",
        bodyFr:
          "Au XXe siècle, la logique mathématique et les travaux d’Alan Turing donnent naissance à l’informatique théorique, tandis que les probabilités et l’algèbre linéaire irriguent toute la physique. Aujourd’hui, cryptographie, imagerie médicale, satellites et intelligence artificielle reposent directement sur les mathématiques.",
        bodyEn:
          "In the 20th century, mathematical logic and Alan Turing’s work birthed computer science, while probability and linear algebra transformed physics. Today, cryptography, medical imaging, satellites, and artificial intelligence all rest directly on mathematics.",
        highlightsAr: [
          "1936: آلان تورينغ يضع الأساس النظري للحوسبة الحديثة والخوارزميات القابلة للحساب.",
          "التشفير الرقمي (RSA): يعتمد كلياً على صعوبة تحليل الأعداد الأولية الكبيرة.",
          "الذكاء الاصطناعي الحديث: مبني على المصفوفات، الاشتقاق الجزئي ونظرية الاحتمالات.",
        ],
        highlightsFr: [
          "1936 : Alan Turing pose les bases théoriques de l’ordinateur et de la calculabilité.",
          "Cryptographie (RSA) : la sécurité bancaire repose sur l’arithmétique des nombres premiers.",
          "Intelligence artificielle : calcul matriciel, gradients et probabilités au cœur des réseaux.",
        ],
        highlightsEn: [
          "1936: Alan Turing establishes the theoretical foundations of modern computing.",
          "Cryptography (RSA): digital security relies directly on prime number arithmetic.",
          "Modern AI: driven by linear algebra, gradients, and probability theory.",
        ],
        formulaOrQuote: "∀n ∈ ℕ, P(n) ⇒ P(n+1)",
        captionAr: "من البرهان بالتراجع إلى الخوارزميات الحديثة",
        captionFr: "Du raisonnement par récurrence aux algorithmes modernes",
        captionEn: "From mathematical induction to modern algorithms",
        marginaliaAr: "كل تطور تكنولوجي معاصر يبدأ بمعادلة وبرهان",
        marginaliaFr: "Derrière chaque révolution technologique se cache une preuve",
        marginaliaEn: "Behind every modern breakthrough stands a rigorous proof",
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
    accent: "#0E5A54",
    secondaryAccent: "#93542A",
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
          "لم تكن قسنطينة مجرد عاصمة تاريخية، بل كانت منارة علمية بارزة في المغرب الأوسط. في القرن الرابع عشر، أبدع العالم القسنطيني أبو العباس أحمد بن القنفذ (1339–1407) في الحساب والفلك والتاريخ، ووضع شروحاً مرجعية لكتاب «تلخيص أعمال الحساب» لابن البناء، تتلمذ عليها طلبة العلوم في شمال إفريقيا والأندلس.",
        bodyFr:
          "Carrefour intellectuel du Maghreb central, Constantine a formé des générations de savants. Au XIVe siècle, Ahmad ibn al-Qunfudh al-Qusantini (1339–1407) s’illustre en arithmétique, astronomie et chronologie. Son célèbre commentaire du Talkhis d’Ibn al-Banna devient un manuel de référence pour l’enseignement du calcul et de l’algèbre.",
        bodyEn:
          "A historic intellectual crossroads of the central Maghreb, Constantine nurtured generations of scholars. In the 14th century, Ahmad ibn al-Qunfudh al-Qusantini (1339–1407) excelled in arithmetic and astronomy, authoring renowned commentaries on Ibn al-Banna’s Talkhis studied across North Africa.",
        highlightsAr: [
          "ابن القنفذ القسنطيني (1339–1407): فقيه، مؤرخ، فلكي ورياضي من أعلام قسنطينة.",
          "شرحه الشهير «حط النقاب عن وجوه أعمال الحساب» على تلخيص ابن البناء.",
          "إسهامات في حساب المواقيت، الأسطرلاب، التقويم الفلكي وعلم الفرائض (المواريث).",
        ],
        highlightsFr: [
          "Ibn al-Qunfudh (1339–1407) : mathématicien, astronome et historien né à Constantine.",
          "Auteur du commentaire Hatt al-Niqab sur le traité arithmétique d’Ibn al-Banna.",
          "Travaux majeurs en calcul astronomique, astrolabe et mathématiques des partages.",
        ],
        highlightsEn: [
          "Ibn al-Qunfudh (1339–1407): Constantine-born mathematician, astronomer, and historian.",
          "Author of Hatt al-Niqab, an influential commentary on Ibn al-Banna’s arithmetic.",
          "Notable treatises on celestial timekeeping, the astrolabe, and applied arithmetic.",
        ],
        formulaOrQuote: "Ibn al-Qunfudh · 1339 – 1407",
        captionAr: "الدوائر الفلكية وحساب المواقيت",
        captionFr: "Cercles astronomiques et calculs de mesure du temps",
        captionEn: "Astronomical rings and celestial timekeeping",
        marginaliaAr: "قسنطينة: حاضرة الفلك والحساب في المغرب الأوسط",
        marginaliaFr: "Foyer d’arithmétique et d’astronomie du Maghreb central",
        marginaliaEn: "A medieval beacon of arithmetic and astronomy",
      },
      {
        id: "const-2",
        eraAr: "1826 – 1835 · قصر أحمد باي",
        eraFr: "1826 – 1835 · Palais d’Ahmed Bey",
        eraEn: "1826 – 1835 · Ahmed Bey Palace",
        titleAr: "الهندسة المنحوتة في الرخام والزليج",
        titleFr: "La géométrie sculptée dans le marbre et le zellige",
        titleEn: "Geometry sculpted in marble and zellige",
        bodyAr:
          "في قلب المدينة العتيقة، يقدّم قصر أحمد باي تحفة حيّة في الهندسة المستوية والتبليط الرياضي. تتكرر النجمة الثمانية (الخاتم) والأقواس المفصصة وأعمدة الرخام وفق قوانين صارمة للتناظر الدوراني والانعكاسي تنتمي إلى الزمرة الزوجية D₈؛ فالحرفيون القدماء طبّقوا بالمسطرة والبركار ما ندرسه اليوم في التحويلات النقطية.",
        bodyFr:
          "Au cœur de la vieille ville, le Palais d’Ahmed Bey offre une véritable leçon de géométrie plane et de pavage. Rosaces octogonales Khatam, arcs polylobés et colonnades obéissent aux règles strictes des symétries de rotation et de réflexion (groupe diédral D₈) : les maîtres artisans traçaient à la règle et au compas des transformations géométriques d’une précision remarquable.",
        bodyEn:
          "In the heart of the old city, Ahmed Bey Palace is a living textbook of plane geometry and tessellation. Octagonal Khatam stars, polylobed arches, and marble galleries follow strict rotational and reflective symmetries of the dihedral group D₈, crafted with straightedge and compass.",
        highlightsAr: [
          "بُني القصر بين 1826 و1835 ويمتد على مساحة تفوق 5600 م² بأروقة وحدائق متناظرة.",
          "التبليط بالزليج يعتمد على التناظر الثماني (دوران بزاوية 45° و8 محاور تناظر).",
          "الأقواس المفصصة تجمع بين الانسيابية الجمالية وتوزيع الأحمال المعمارية.",
        ],
        highlightsFr: [
          "Édifié entre 1826 et 1835 sur plus de 5 600 m² de patios, jardins et galeries.",
          "Pavages de zellige régis par la symétrie d’ordre 8 (rotations de 45° et 8 axes).",
          "Arcs polylobés alliant harmonie visuelle et équilibre des poussées architecturales.",
        ],
        highlightsEn: [
          "Built between 1826 and 1835 across over 5,600 m² of courtyards and galleries.",
          "Zellige tilework governed by 8-fold symmetry (45° rotations and 8 reflection axes).",
          "Polylobed arches uniting ornamental harmony with structural load distribution.",
        ],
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
        titleAr: "منحنى السلسلة المعلق فوق الصخرة",
        titleFr: "La chaînette suspendue au-dessus du Rhumel",
        titleEn: "The catenary suspended above the Rhumel",
        bodyAr:
          "لعبور أخاديد وادي الرمال التي يفوق عمقها 175 متراً، أصبحت قسنطينة «مدينة الجسور المعلقة». في جسر سيدي مسيد (1912) وجسر ملاح سليمان، لا تتخذ الكوابل الحاملة شكلاً عشوائياً: فهي ترسم بدقة منحنى السلسلة الزائدي y = a·cosh(x/a) تحت وزنها الذاتي، في التقاء بديع بين التحليل الرياضي والميكانيكا.",
        bodyFr:
          "Pour franchir les vertigineuses gorges du Rhumel (plus de 175 m de profondeur), Constantine est devenue la « ville des ponts suspendus ». Sur Sidi M’Cid (1912) ou la passerelle Mellah Slimane, les câbles porteurs dessinent naturellement la courbe hyperbolique de la chaînette y = a·cosh(x/a), alliance spectaculaire entre analyse mathématique et génie civil.",
        bodyEn:
          "To cross the dramatic 175-meter-deep Rhumel gorges, Constantine became the “City of Suspension Bridges.” On Sidi M’Cid (1912) and Mellah Slimane, suspended cables naturally trace the hyperbolic catenary y = a·cosh(x/a), turning the city skyline into applied calculus.",
        highlightsAr: [
          "جسر سيدي مسيد المعلق (دُشّن في 1912): يرتفع بنحو 175 متراً فوق مجرى وادي الرمال.",
          "جسر سيدي راشد الحجري وقنطرة ملاح سليمان المعلقة للمشاة في قلب الصخرة.",
          "منحنى السلسلة (Catenary) يُنمذج بالـدالة الزائدية cosh(x) ويضمن توازن قوى الشد.",
        ],
        highlightsFr: [
          "Pont suspendu de Sidi M’Cid (1912) : culmine à près de 175 m au-dessus du Rhumel.",
          "Viaduc de Sidi Rached et passerelle suspendue Mellah Slimane au cœur du rocher.",
          "Équation de la chaînette (cosh) : équilibre exact des tensions dans un câble suspendu.",
        ],
        highlightsEn: [
          "Sidi M’Cid Suspension Bridge (1912): towers roughly 175 m above the Rhumel gorge.",
          "Sidi Rached stone viaduct and Mellah Slimane footbridge spanning the cliffs.",
          "Catenary equation (cosh): exact mechanical balance of tension along hanging cables.",
        ],
        formulaOrQuote: "y = a · cosh(x / a)",
        captionAr: "رسم ديناميكي للكوابل والحمّالات فوق الصخرة",
        captionFr: "Tracé dynamique des câbles et suspentes au-dessus du rocher",
        captionEn: "Dynamic trace of cables above the Rhumel rock",
        marginaliaAr: "قسنطينة: 36.365° شمالاً، 6.614° شرقاً — مدينة الجسور",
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
    accent: "#5C3A1B",
    secondaryAccent: "#9A6B22",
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
          "في النصف الأول من القرن العشرين، عاشت قسنطينة نهضة فكرية وتربوية استثنائية ارتبطت بحركة الإصلاح وبجمعية العلماء المسلمين الجزائريين بقيادة الإمام عبد الحميد بن باديس. في هذا المناخ الملتزم، نشأت مدرسة تربوية ترى أن تحرير العقول وبناء الأوطان يبدآن من مقاعد الدراسة ومن إتقان العلم واللغة والأخلاق.",
        bodyFr:
          "Dans la première moitié du XXe siècle, Constantine connaît un essor intellectuel et éducatif majeur, porté par le mouvement réformiste et l’esprit de l’école badisienne. Dans ce creuset exigeant, toute une génération d’éducateurs fait de l’école libre le socle de la dignité, de la maîtrise des savoirs et de la formation citoyenne.",
        bodyEn:
          "In the first half of the 20th century, Constantine experienced an extraordinary intellectual revival led by its reformist educational movement. In this climate, a dedicated generation of educators treated the classroom as the cornerstone of dignity, discipline, and scientific awakening.",
        highlightsAr: [
          "قسنطينة عاصمة للنهضة التربوية ومهد المدارس الحرة الحديثة في الجزائر.",
          "الجمع بين الأصالة الثقافية، الانضباط التربوي والانفتاح على العلوم الحديثة.",
          "جيل من المربين كرّس حياته لتكوين إطارات ومفكري المستقبل.",
        ],
        highlightsFr: [
          "Constantine, foyer historique des écoles libres modernes et du renouveau éducatif.",
          "Alliance entre rigueur morale, maîtrise de la langue et ouverture aux sciences.",
          "Une génération d’enseignants dédiée à l’élévation intellectuelle de la jeunesse.",
        ],
        highlightsEn: [
          "Constantine as a historic hub of modern schools and educational renewal.",
          "Blending moral rigor, linguistic mastery, and openness to modern sciences.",
          "A generation of mentors committed to uplifting youth through learning.",
        ],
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
          "تولّى الصادق حماني إدارة مدرسة «التربية والتعليم» العريقة بقسنطينة، وهي واحدة من أبرز المؤسسات التي طبعت الذاكرة التربوية للشرق الجزائري. عُرف بحزمه الهادئ، إخلاصه لمهنة التدريس، وحرصه على أن يكون التلميذ متفوقاً في منهجيته وأخلاقه على حد سواء، فبقيت بصمته راسخة في وجدان أجيال من القسنطينيين.",
        bodyFr:
          "À la tête de l’emblématique école « El Tarbiya wa El Taâlim » de Constantine, Sadek Hamani incarne l’exigence bienveillante et la vocation éducative dans ce qu’elle a de plus noble. Son sens de la discipline, son dévouement envers les élèves et la qualité de l’encadrement qu’il a impulsé ont marqué durablement la mémoire collective constantinoise.",
        bodyEn:
          "Serving as Director of Constantine’s celebrated “El Tarbiya wa El Taâlim” school, Sadek Hamani embodied principled yet compassionate mentorship. His dedication to methodical instruction and character formation left an enduring mark on generations of students across Constantine.",
        highlightsAr: [
          "مدرسة «التربية والتعليم»: مؤسسة رائدة حملت شعار التكوين الشامل للعقل والسلوك.",
          "قيادة تربوية قائمة على القدوة، الصرامة العلمية ومرافقة التلاميذ عن قرب.",
          "إشعاع تربوي ساهم في تخريج أجيال من الأساتذة، الأطباء والمهندسين.",
        ],
        highlightsFr: [
          "École « El Tarbiya wa El Taâlim » : institution phare de la formation intellectuelle et civique.",
          "Direction fondée sur l’exemplarité, la méthode et l’exigence envers chaque élève.",
          "Héritage vivant transmis à des générations de professeurs, médecins et ingénieurs.",
        ],
        highlightsEn: [
          "“El Tarbiya wa El Taâlim”: a flagship institution for holistic academic formation.",
          "Leadership built on integrity, discipline, and close guidance of every student.",
          "A lasting legacy that nurtured generations of teachers, doctors, and engineers.",
        ],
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
        titleAr: "اسم يواصل إلهام الأجيال الجديدة بحي الدقسي",
        titleFr: "Un nom qui traverse les générations à Daksi",
        titleEn: "A name inspiring new generations in Daksi",
        bodyAr:
          "لعقود طويلة، ارتبط اسم «الصادق حماني» بحي الدقسي عبد السلام عبر متوسطته الشهيرة التي تخرّج منها آلاف التلاميذ. ومع تحويل الصرح وتطويره ليحتضن الثانوية الجهوية للرياضيات سنة 2024، انتقل هذا الاسم المرموق من ذاكرة حيٍّ عريق إلى رمز للتميز العلمي في كامل الشرق والجنوب الشرقي الجزائري.",
        bodyFr:
          "Pendant des décennies, le nom de Sadek Hamani a accompagné la scolarité de milliers de collégiens au CEM de la Cité Daksi Abdeslam. En devenant en 2024 le siège du Lycée Régional des Mathématiques, ce lieu chargé de souvenirs scolaires prolonge fidèlement sa vocation : cultiver l’effort, la rigueur et l’ambition scientifique.",
        bodyEn:
          "For decades, Sadek Hamani’s name was cherished by thousands of middle-school students in Cité Daksi Abdeslam. In 2024, as the campus became home to the Regional High School of Mathematics, that local heritage expanded into a beacon of scientific excellence for Eastern and South-Eastern Algeria.",
        highlightsAr: [
          "حي الدقسي عبد السلام (قسنطينة): موقع تربوي عريق تحوّل إلى قطب جهوي للرياضيات.",
          "استمرارية رمزية بين مدرسة «التربية والتعليم» وثانوية الامتياز العلمي المعاصرة.",
          "تخليد اسم مربٍّ قسنطيني أصيل يربط التلاميذ بتاريخ مدينتهم.",
        ],
        highlightsFr: [
          "Cité Daksi Abdeslam : ancrage historique réhabilité pour accueillir un pôle régional.",
          "Continuité vivante entre la tradition d’El Tarbiya wa El Taâlim et l’excellence moderne.",
          "Un patronage qui relie chaque nouvelle promotion à l’histoire éducative de Constantine.",
        ],
        highlightsEn: [
          "Cité Daksi Abdeslam: a historic campus revitalized to host a regional center of excellence.",
          "Living continuity between El Tarbiya wa El Taâlim and modern STEM ambition.",
          "A patronage connecting every incoming class to Constantine’s educational roots.",
        ],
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
    accent: "#132944",
    secondaryAccent: "#0F6A62",
    steps: [
      {
        id: "lycee-1",
        eraAr: "3 أكتوبر 2024 · التدشين الرسمي",
        eraFr: "3 Octobre 2024 · Inauguration Officielle",
        eraEn: "October 3, 2024 · Official Inauguration",
        titleAr: "ميلاد القطب الجهوي للتميز العلمي بقسنطينة",
        titleFr: "Naissance d’un pôle régional d’excellence",
        titleEn: "Birth of a regional center of excellence",
        bodyAr:
          "في إطار الاستراتيجية الوطنية لتعزيز تعليم الرياضيات والعلوم الدقيقة، وعلى خطى الثانوية الوطنية للرياضيات بالقبة، دُشّنت الثانوية الجهوية للرياضيات الصادق حماني رسمياً يوم 3 أكتوبر 2024. توفر المؤسسة بيئة بيداغوجية متكاملة تشمل جميع مواد المنهاج الوطني، مخابر علمية حديثة وتأطيراً نخبوياً.",
        bodyFr:
          "Dans le cadre de la stratégie nationale de promotion des mathématiques et dans la lignée du lycée national de Kouba, le Lycée Régional des Mathématiques Sadek Hamani est officiellement inauguré le 3 octobre 2024 à Constantine. Il offre un environnement complet : enseignement exigeant dans toutes les matières du programme, laboratoires équipés et accompagnement rapproché.",
        bodyEn:
          "As part of Algeria’s national strategy to strengthen STEM education and inspired by Kouba’s national mathematics high school, Sadek Hamani Regional High School was officially inaugurated on October 3, 2024. It offers rigorous instruction across all national subjects, modern laboratories, and dedicated mentorship.",
        highlightsAr: [
          "التدشين الرسمي: 3 أكتوبر 2024 بحي الدقسي عبد السلام بولاية قسنطينة.",
          "تكوين متكامل يغطي جميع المواد العشر للبرنامج الوطني، مع تعمّق متميز في الرياضيات.",
          "إقامة داخلية مجهزة بالكامل ومخابر فيزياء وعلوم وإعلام آلي.",
        ],
        highlightsFr: [
          "Inauguration officielle : 3 octobre 2024 à la Cité Daksi Abdeslam (Constantine).",
          "Formation polyvalente couvrant les 10 matières du programme, portée par l’excellence en maths.",
          "Internat complet, laboratoires scientifiques et salles d’informatique dédiées.",
        ],
        highlightsEn: [
          "Official inauguration: October 3, 2024 in Cité Daksi Abdeslam, Constantine.",
          "Well-rounded curriculum spanning all 10 national subjects with deep math rigor.",
          "Full boarding facilities, science laboratories, and dedicated computing rooms.",
        ],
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
        eraAr: "الدفعة التأسيسية · 22 ولاية",
        eraFr: "Promotion Fondatrice · 22 Wilayas",
        eraEn: "Founding Class · 22 Wilayas",
        titleAr: "تلاقي نخب الشرق والجنوب الشرقي الجزائري",
        titleFr: "Des talents réunis de 22 wilayas de l’Est et du Sud-Est",
        titleEn: "Top students united across 22 wilayas",
        bodyAr:
          "تستقطب الثانوية التلاميذ المتفوقين في شهادة التعليم المتوسط (BEM) من 22 ولاية تمتد من الساحل المتوسطي والهضاب العليا والأوراس إلى غاية الجنوب الشرقي. يتم القبول وفق الترتيب بالمعدل الموزون، فتتحول الحياة في الإقامة الداخلية والنوادي العلمية إلى عائلة مترابطة يجمعها شغف المعرفة.",
        bodyFr:
          "L’établissement réunit les meilleurs lauréats du BEM issus de 22 wilayas, du littoral méditerranéen aux Hauts Plateaux, aux Aurès et au Sud-Est algérien. Sélectionnés sur moyenne pondérée, les élèves partagent bien plus que des cours : une véritable vie de campus animée par l’internat, l’entraide et de nombreux clubs scientifiques et culturels.",
        bodyEn:
          "The school welcomes top BEM graduates from 22 wilayas stretching from the Mediterranean coast and High Plateaus to the Aures and South-Eastern Algeria. Selected by weighted average, students build a vibrant campus life around boarding camaraderie and scientific and cultural clubs.",
        highlightsAr: [
          "صيغة الانتقاء الرسمية: (علامة الرياضيات في BEM × 2 + معدل BEM) ÷ 3.",
          "إشعاع جهوي يضم 22 ولاية من الشرق والجنوب الشرقي في صرح تعليمي واحد.",
          "حياة مدرسية غنية بالنوادي: الأولمبياد، الروبوتيك، الفلك، الشطرنج، اللغات والإعلام.",
        ],
        highlightsFr: [
          "Formule officielle : (Note Maths BEM × 2 + Moyenne BEM) / 3.",
          "Rayonnement sur 22 wilayas de l’Est et du Sud-Est réunies à Constantine.",
          "Vie associative dynamique : clubs Olympiades, Robotique, Astronomie, Échecs, Débat et Média.",
        ],
        highlightsEn: [
          "Official admission formula: (BEM Math Score × 2 + BEM Average) / 3.",
          "Regional catchment spanning 22 Eastern and South-Eastern wilayas.",
          "Thriving club life: Olympiads, Robotics, Astronomy, Chess, Debate, and Science Media.",
        ],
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
        eraAr: "أولى التتويجات · وطموح بلا حدود",
        eraFr: "Premiers Lauriers · Ambition d’Avenir",
        eraEn: "Early Laurels · Looking Ahead",
        titleAr: "المرتبة الأولى ما بين الثانويات… والبداية فقط",
        titleFr: "1re place au concours inter-lycées — et la suite",
        titleEn: "1st place in the Wilaya finals — just the beginning",
        bodyAr:
          "منذ عامها الأول، أكّدت الثانوية مكانتها بانتزاع تلاميذها المرتبة الأولى في نهائي مسابقة ما بين الثانويات بولاية قسنطينة. واليوم، تتجه أنظار الدفعات نحو الأولمبياد الوطنية والدولية للرياضيات، التميز في البكالوريا بجميع المواد، والالتحاق بكبرى المدارس العليا للذكاء الاصطناعي والرياضيات والهندسة.",
        bodyFr:
          "Dès sa première année, l’établissement confirme son élan en remportant la 1re place à la finale de wilaya du concours inter-lycées de Constantine. Porté par cette dynamique, le lycée prépare désormais ses promotions aux Olympiades nationales et internationales, au Baccalauréat d’excellence et aux grandes écoles nationales de mathématiques, d’ingénierie et d’IA.",
        bodyEn:
          "In its very first year, the school proved its promise by winning 1st place at the Constantine wilaya inter-high-school finals. Building on that momentum, its students now train for national and international Olympiads, Baccalaureate honors, and top schools of mathematics, engineering, and AI.",
        highlightsAr: [
          "★ المرتبة الأولى ولائياً في نهائي مسابقة ما بين الثانويات بقسنطينة.",
          "تحضير منتظم للأولمبياد الوطنية والعالمية للرياضيات والمسابقات العلمية.",
          "جسر مباشر نحو المدارس العليا للرياضيات، الذكاء الاصطناعي والهندسة.",
        ],
        highlightsFr: [
          "★ 1re place à la finale de wilaya du concours inter-lycées de Constantine.",
          "Préparation continue aux Olympiades nationales et internationales de mathématiques.",
          "Tremplin vers les écoles supérieures de mathématiques, d’IA et d’ingénierie.",
        ],
        highlightsEn: [
          "★ 1st place at the Constantine wilaya inter-high-school finals.",
          "Ongoing preparation for national and international Mathematics Olympiads.",
          "Springboard to elite schools of mathematics, artificial intelligence, and engineering.",
        ],
        formulaOrQuote: "★ N°1 Inter-Lycées · Promotion en marche",
        captionAr: "مسار التميز يتسارع مع كل دفعة جديدة",
        captionFr: "La frise vivante des premières victoires",
        captionEn: "Living timeline of the school’s first victories",
        marginaliaAr: "اقلب الصفحة الأخيرة لاكتشاف الفصل الخامس…",
        marginaliaFr: "Tournez la dernière page pour le Chapitre V…",
        marginaliaEn: "Turn to the final folio for Chapter V…",
      },
    ],
  },
];
