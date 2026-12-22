(function () {
  const GALLERIES = {
    coralia: [
      "assets/coralia/pool-orangers-1.jpg",
      "assets/coralia/residence-gardens.jpg",
      "assets/coralia/terrace.jpg",
      "assets/coralia/living-terrace.jpg",
      "assets/coralia/living-salon-2.jpg",
      "assets/coralia/living-yellow.jpg",
      "assets/coralia/living-tv.jpg",
      "assets/coralia/kitchen.jpg",
      "assets/coralia/bedroom-master.jpg",
      "assets/coralia/bedroom-guest.jpg",
      "assets/coralia/bathroom.jpg",
      "assets/coralia/bathroom-2.jpg",
      "assets/coralia/hallway.jpg"
    ],
    duplex: [
      "assets/duplex/pool-residence.jpg",
      "assets/duplex/living-mezzanine.jpg",
      "assets/duplex/terrace-garden.jpg",
      "assets/duplex/bedroom-suite-2.jpg",
      "assets/duplex/bedroom-3beds.jpg",
      "assets/duplex/bedroom-pool-view.jpg",
      "assets/duplex/kitchen-wide.jpg",
      "assets/duplex/living-modern.jpg",
      "assets/duplex/salon-marocain.jpg",
      "assets/duplex/bathroom-shower.jpg",
      "assets/duplex/pool-evening.jpg",
      "assets/duplex/garage-underground.jpg"
    ]
  };

  const I18N = {
    fr: {
      brandSub: "Résidences Corporate Longue Durée",
      btnCall: "Appeler : +212 666 67 81 68",
      btnPdf: "Télécharger PDF",
      btnCtaTop: "Demander un dossier",
      eyebrow: "Portefeuille B2B · Marrakech Nord & Sud",
      heroTitle: "Logements Clé en Main pour Entreprises & Cadres en Mission",
      heroSub: "Deux résidences sécurisées sur les axes stratégiques de Marrakech (Boulevard Mohammed VI & Palmeraie Gates). Bail société longue durée, facturation conforme et disponibilité immédiate.",
      heroBtnExplore: "Découvrir les 2 biens",
      heroBtnQualify: "Réserver / Demande Corporate",
      kpi1: "Couverture Marrakech",
      kpi2Val: "Bail Société",
      kpi2: "Quittance & Facture",
      kpi3: "Meublé & Équipé",
      kpi4Val: "Immédiat",
      kpi4: "Prêt à emménager",
      summaryTitle: "Aperçu Rapide du Portefeuille",
      coraliaZoneShort: "Bd Mohammed VI · 2 Terrasses · 2 Piscines · Garage",
      duplexZoneShort: "Bd Amerchich · Garage Sous-Sol + Terrasse + Piscine",
      saleLineLabel: "Conditions Corporate",
      saleLineSub: "Bail société 12+ mois · Quittance / Facture",
      secPropsTitle: "Nos Résidences Corporate Disponibles",
      secPropsSub: "Deux emplacements complémentaires (Sud & Nord Marrakech) pour loger vos cadres durablement.",
      coraliaBadge: "Sud Marrakech · Bd Mohammed VI",
      coraliaZone: "Agdal / Bd Mohammed VI · Résidence Coralia Les Orangers",
      coraliaTitle: "Appartement Standing & 2 Terrasses",
      coraliaRooms: "2 Chambres",
      coraliaBaths: "2 Salles de bains",
      coraliaTerrace: "2 Terrasses",
      coraliaGarage: "Garage Privé",
      coraliaPoolLabel: "2 Piscines (Adultes & Enfants)",
      poolLabel: "Piscine & Jardin",
      coraliaDesc: "Appartement lumineux au 3ème étage avec double salon climatisé, cuisine moderne équipée et 2 terrasses. Idéal pour cadres en mission près de l'Agdal, l'Ourika, les hôtels ou l'aéroport.",
      coraliaH1: "Résidence fermée, sécurisée 24/7 avec 2 piscines (adultes & enfants)",
      coraliaH2: "Chambres avec parquet, TVs et climatisation réversible",
      coraliaH3: "Aménagement bureau / 2ème chambre adaptable sur demande",
      duplexBadge: "Nord Marrakech · Palmeraie Gates",
      duplexZone: "Boulevard Amerchich · Palmeraie Gates",
      duplexTitle: "Duplex Exécutif Double Hauteur",
      duplexRooms: "2 Chambres (Étage)",
      duplexBaths: "1 SDB + 1 WC",
      duplexLiving: "Double Salon + Terrasse",
      duplexParking: "Garage Sous-Sol",
      duplexDesc: "Duplex haut standing avec terrasse à 5–10 min de Guéliz et proche de la zone industrielle Sidi Ghanem & route de Casablanca. Cuisine suréquipée (lave-vaisselle, lave-linge, hotte, four), double salon et suite parentale.",
      duplexH1: "Garage souterrain sécurisé, terrasse & piscine dans résidence fermée",
      duplexH2: "Séparation parfaite espace réception (RDC) / chambres (étage)",
      duplexH3: "Idéal Directeur de site, Médecin ou Expatrié longue durée",
      btnSelect: "Demander ce bien",
      btnMaps: "Localisation Maps",
      btnVideo: "Visite Vidéo (2)",
      vidDuplex: "Visite Intérieure Duplex (50s)",
      vidDuplexDesc: "Double salon, escalier en marbre, chambres à l'étage et salle de bain.",
      vidPool: "Piscine & Résidence (13s)",
      vidPoolDesc: "Espaces verts, piscines de la résidence et architecture extérieure.",
      videoSecTitle: "Visite Vidéo Directe (Duplex Palmeraie Gates)",
      videoSecSub: "Découvrez les volumes intérieurs et les piscines de la résidence en vidéo avant votre visite sur place.",
      locTitle: "Localisation Exacte sur Marrakech",
      locSub: "Axe Sud (Bd Mohammed VI / Agdal) et Axe Nord (Palmeraie Gates / Bd Amerchich).",
      btnOpenMaps: "Ouvrir Google Maps",
      directLines: "Ligne directe :",
      visitsLine: "Visites sur place (M. Zakaria) :",
      perMonth: "par mois · syndic inclus",
      negotiable: "Prix négociable · Vente directe",
      guarTitle: "Pourquoi les Entreprises Choisissent ce Portefeuille",
      guarSub: "Un processus pensé pour les DRH, DAF et décideurs pressés.",
      g1Title: "Bail Société & Conformité",
      g1Desc: "Contrat au nom de l'entreprise avec mention de l'occupant, état des lieux illustré et quittance/facturation.",
      g2Title: "Axe Nord & Sud Couvert",
      g2Desc: "Choisissez selon votre chantier ou bureau : Bd Mohammed VI (Sud) ou Palmeraie Gates / Guéliz (Nord).",
      g3Title: "Zéro Travaux · Clé en Main",
      g3Desc: "Entièrement meublés, climatisés et équipés. Possibilité d'ajouter coin bureau & fibre optique avant l'entrée.",
      g4Title: "Stabilité & Visite 24h",
      g4Desc: "Engagement longue durée garanti (12 à 24 mois+) avec paiement trimestriel ou semestriel simplifié.",
      funnelBadge: "Qualification Express · Réponse Rapide",
      funnelTitle: "Réserver une Visite ou Recevoir le Dossier",
      funnelSub: "Remplissez ces champs en 30 secondes. Notre système génère automatiquement votre fiche structurée et ouvre votre échange prioritaire sur WhatsApp.",
      lblIntent: "Objet de la demande",
      lblProperty: "Bien concerné",
      lblCompany: "Nom complet & Société / Fonction",
      lblPhone: "Téléphone / WhatsApp",
      lblDuration: "Durée & Rythme de paiement",
      lblMoveIn: "Date d'entrée souhaitée",
      lblNotes: "Besoins spécifiques (bureau, fibre, négociation, facture...)",
      btnSubmit: "Générer & Envoyer sur WhatsApp",
      resReady: "Votre fiche qualifiée est prête :",
      btnOpenWa: "Ouvrir WhatsApp maintenant",
      btnCopy: "Copier le message",
      coraliaProx1: "4 min Al Mazar / Carrefour",
      coraliaProx2: "6 min Aéroport",
      coraliaProx3: "10 min Hivernage",
      duplexProx1: "5 min Guéliz",
      duplexProx2: "8 min Sidi Ghanem",
      duplexProx3: "Accès Route de Casa",
      calcTitle: "Simulateur d'Économies Entreprise (vs Hôtel 4★)",
      calcSub: "Comparez immédiatement le coût d'hébergement de vos cadres à l'hôtel avec nos résidences corporate.",
      calcLblProp: "Résidence choisie",
      calcLblStaff: "Nombre de cadres (2 ch. dispo)",
      calcLblMonths: "Durée de la mission",
      calcHotel: "Coût estimé Hôtel 4★ (1 100 MAD/nuit/pers)",
      calcCorp: "Coût Résidence Corporate",
      calcPerPerson: "Coût par cadre / mois",
      calcSaved: "Économie nette pour l'entreprise",
      faqTitle: "Questions Fréquentes des Entreprises",
      faqSub: "Tout ce que les DRH et DAF vérifient avant de signer un bail société.",
      faq1Q: "Le contrat est-il établi au nom de la société avec quittance / facture ?",
      faq1A: "Oui. Le bail est signé directement au nom de votre entreprise (personne morale) avec mention du ou des collaborateurs occupants, accompagné d'un état des lieux illustré et de quittances conformes pour votre comptabilité.",
      faq2Q: "Quelles sont les modalités de paiement et de caution ?",
      faq2A: "Paiement par virement bancaire mensuel, trimestriel ou semestriel selon vos procédures internes, avec un dépôt de garantie de 2 mois restituable en fin de bail.",
      faq3Q: "Peut-on équiper un espace bureau et la fibre optique avant l'arrivée ?",
      faq3A: "Oui. Les deux logements sont clé en main et nous pouvons installer ou configurer un coin bureau ergonomique et la fibre optique avant l'entrée de votre cadre.",
      faq4Q: "Quel est le délai pour visiter et emménager ?",
      faq4A: "Les deux biens sont disponibles immédiatement. Une visite physique ou vidéo en direct peut être organisée sous 24 heures via WhatsApp ou appel direct.",
      optCalcCoralia: "Appartement Coralia (12 000 MAD / mois)",
      optCalcDuplex: "Duplex Palmeraie Gates (≈ 13 000 MAD / mois)",
      optStaff1: "1 Cadre / Directeur",
      optStaff2: "2 Cadres / Ingénieurs",
      optM6: "6 mois",
      optM12: "12 mois",
      optM24: "24 mois",
      optRentCorp: "Location Société (Logement de fonction)",
      optRentExec: "Location Longue Durée (Cadre / Expatrié)",
      optPropDuplex: "Duplex Palmeraie Gates (135 m² - 1 300 $/m)",
      optPropCoralia: "Appartement Coralia (96 m² - 12 000 MAD/m)",
      optPropPack: "Pack 2 Biens (Nord + Sud Marrakech)",
      optDur24: "12–24 mois · Paiement Trimestriel / Semestriel",
      optDur12: "12 mois · Paiement Mensuel (Virement)",
      optDur6: "6 à 12 mois",
      floatCall: "Appeler"
    },
    ar: {
      brandSub: "إقامات الشركات طويلة الأمد",
      btnCall: "اتصل: 68 81 67 666 212+",
      btnPdf: "تحميل ملف PDF",
      btnCtaTop: "طلب ملف أو زيارة",
      eyebrow: "محفظة B2B · شمال وجنوب مراكش",
      heroTitle: "سكن جاهز للشركات والأطر العليا بمراكش",
      heroSub: "إقامتان محروستان على أهم المحاور الاستراتيجية بمراكش (شارع محمد السادس وبالميراي غيتس). عقد باسم الشركة طويل الأمد، وصل أو فاتورة رسمية، وتسليم فوري.",
      heroBtnExplore: "اكتشف العقارين",
      heroBtnQualify: "حجز / طلب للشركات",
      kpi1: "تغطية شمال وجنوب مراكش",
      kpi2Val: "عقد شركة",
      kpi2: "وصل وفاتورة رسمية",
      kpi3: "مفروش ومجهز بالكامل",
      kpi4Val: "جاهز فوراً",
      kpi4: "تسليم فوري للمفتاح",
      summaryTitle: "نظرة سريعة على العقارين",
      coraliaZoneShort: "شارع محمد السادس · تراسان · مسبحان · كراج",
      duplexZoneShort: "شارع أمرشيش · كراج تحت أرضي + تيراس + مسبح",
      saleLineLabel: "شروط الشركات",
      saleLineSub: "عقد 12+ شهراً · وصل / فاتورة",
      secPropsTitle: "العقارات المتاحة لكراء الشركات",
      secPropsSub: "موقعان متكاملان (جنوب وشمال مراكش) لتأمين سكن مستقر لأطركم ومهندسيكم.",
      coraliaBadge: "جنوب مراكش · شارع محمد السادس",
      coraliaZone: "أكدال / شارع محمد السادس · إقامة Coralia Les Orangers",
      coraliaTitle: "شقة راقية بتراسين (2)",
      coraliaRooms: "غرفتا نوم",
      coraliaBaths: "حمامان",
      coraliaTerrace: "تراسان (2)",
      coraliaGarage: "كراج خاص",
      coraliaPoolLabel: "مسبحان (للكبار والصغار)",
      poolLabel: "مسبح وحدائق",
      coraliaDesc: "شقة مشرقة في الطابق الثالث بصالون مزدوج مكيف ومطبخ حديث مجهز وتراسين (2). مثالية للأطر والمهندسين قرب أكدال، أوريكا، الفنادق الكبرى والمطار.",
      coraliaH1: "إقامة مغلقة ومؤمنة 24/7 مع مسبحين (للكبار وللأطفال)",
      coraliaH2: "غرف بأرضية باركي، شاشات تلفاز وتكييف هواء",
      coraliaH3: "إمكانية تكييف الغرفة الثانية كمكتب عمل حسب طلب الشركة",
      duplexBadge: "شمال مراكش · بالميراي غيتس",
      duplexZone: "شارع أمرشيش · Palmeraie Gates",
      duplexTitle: "دوبلكس فاخر بسقف مزدوج",
      duplexRooms: "غرفتا نوم (بالطابق العلوي)",
      duplexBaths: "حمام + مرحاض مستقل",
      duplexLiving: "صالون مزدوج + تيراس",
      duplexParking: "كراج تحت أرضي",
      duplexDesc: "دوبلكس راقٍ بتيراس على بُعد 5–10 دقائق من جليز وقريب من الحي الصناعي سيدي غانم وطريق الدار البيضاء. مطبخ مجهز بالكامل (غسالة صحون، غسالة ملابس، شفاط، فرن) ومسبح.",
      duplexH1: "كراج تحت أرضي مؤمن، تيراس، ومسبح داخل إقامة محروسة",
      duplexH2: "فصل تام بين فضاء الاستقبال (الأرضي) وغرف النوم (العلوي)",
      duplexH3: "مثالي لمديري المشاريع، الأطباء، والأجانب بعقود طويلة",
      btnSelect: "اختيار هذا العقار",
      btnMaps: "الموقع على الخريطة",
      btnVideo: "جولة فيديو (2)",
      vidDuplex: "جولة داخل الدوبلكس (50 ثانية)",
      vidDuplexDesc: "الصالون المزدوج، الدرج الرخامي، الغرف بالطابق العلوي والحمام.",
      vidPool: "المسبح والإقامة (13 ثانية)",
      vidPoolDesc: "المساحات الخضراء، مسبح الإقامة والواجهة الخارجية.",
      videoSecTitle: "جولة فيديو مباشرة (دوبلكس Palmeraie Gates)",
      videoSecSub: "شاهد الدوبلكس من الداخل والمسبح بالفيديو قبل حجز موعد الزيارة.",
      locTitle: "الموقع الجغرافي الدقيق بمراكش",
      locSub: "المحور الجنوبي (شارع محمد السادس / أكدال) والمحور الشمالي (بالميراي غيتس / شارع أمرشيش).",
      btnOpenMaps: "فتح خرائط Google",
      directLines: "الهاتف المباشر:",
      visitsLine: "تنسيق الزيارات الميدانية (سي زكرياء):",
      perMonth: "شهرياً · شامل للسانيك",
      negotiable: "سعر قابل للتفاوض · بيع مباشر",
      guarTitle: "لماذا تفضل الشركات التعامل معنا؟",
      guarSub: "نظام واضح ومختصر يلبي متطلبات مدراء الموارد البشرية والشركات.",
      g1Title: "عقد باسم الشركة ووثائق قانونية",
      g1Desc: "عقد كراء رسمي باسم الشركة مع تحديد المستفيد، محضر معاينة بالصور، ووصل أو فاتورة.",
      g2Title: "تغطية شمال وجنوب مراكش",
      g2Desc: "اختر الموقع الأقرب لمشروعك: شارع محمد السادس (الجنوب) أو بالميراي غيتس/جليز (الشمال).",
      g3Title: "جاهز 100% دون أي أشغال",
      g3Desc: "تجهيز كامل وتكييف، مع إمكانية إضافة ركن مكتب وألياف بصرية قبل الدخول.",
      g4Title: "استقرار طويل الأمد وزيارة خلال 24 ساعة",
      g4Desc: "عقود مستقرة لمدة 12 إلى 24 شهراً مع مرونة في الأداء كل 3 أو 6 أشهر.",
      funnelBadge: "تأهيل سريع · رد فوري",
      funnelTitle: "احجز زيارة أو اطلب ملف الشركة",
      funnelSub: "املأ هذه الخانات في 30 ثانية. يجهز النظام طلبك تلقائياً ويحوّلك مباشرة إلى واتساب بأولوية الرد.",
      lblIntent: "نوع الطلب",
      lblProperty: "العقار المطلوب",
      lblCompany: "الاسم الكامل واسم الشركة / الصفة",
      lblPhone: "رقم الهاتف / واتساب",
      lblDuration: "المدة وطريقة الأداء",
      lblMoveIn: "تاريخ الدخول المتوقع",
      lblNotes: "متطلبات إضافية (مكتب، ألياف بصرية، فاتورة، تفاوض...)",
      btnSubmit: "تجهيز الطلب والإرسال عبر واتساب",
      resReady: "تم تجهيز بطاقة طلبك بنجاح:",
      btnOpenWa: "فتح واتساب الآن",
      btnCopy: "نسخ نص الطلب",
      coraliaProx1: "4 د المزار / كارفور",
      coraliaProx2: "6 د المطار",
      coraliaProx3: "10 د هيفرناج",
      duplexProx1: "5 د جليز",
      duplexProx2: "8 د سيدي غانم",
      duplexProx3: "طريق الدار البيضاء",
      calcTitle: "حاسبة توفير الشركة (مقارنة بالفندق 4★)",
      calcSub: "احسب فوراً المبلغ الذي توفره شركتك مقارنة بإقامة الموظفين في الفنادق.",
      calcLblProp: "العقار المختار",
      calcLblStaff: "عدد الأطر / المهندسين (غرفتان)",
      calcLblMonths: "مدة المهمة",
      calcHotel: "تكلفة الفندق التقديرية (1,100 درهم/ليلة/فرد)",
      calcCorp: "تكلفة السكن الوظيفي لدينا",
      calcPerPerson: "التكلفة للفرد / شهر",
      calcSaved: "صافي التوفير للشركة",
      faqTitle: "الأسئلة الشائعة للشركات",
      faqSub: "كل ما يهم مدراء الموارد البشرية والمالية قبل توقيع العقد.",
      faq1Q: "هل يُحرّر العقد باسم الشركة مع وصل أو فاتورة رسمية؟",
      faq1A: "نعم. يتم توقيع عقد الكراء مباشرة باسم الشركة مع ذكر أسماء المستفيدين، مرفقاً بمحضر معاينة مصوّر ووصلات/فواتير قانونية للمحاسبة.",
      faq2Q: "ما هي شروط الأداء والضمان؟",
      faq2A: "الأداء عبر تحويل بنكي شهرياً أو كل 3 أو 6 أشهر حسب نظام شركتكم، مع ضمان شهرين يُسترجع عند نهاية العقد.",
      faq3Q: "هل يمكن تجهيز ركن مكتب والإنترنت السريع قبل الدخول؟",
      faq3A: "نعم، العقاران جاهزان للمفتاح ويمكننا تركيب ركن مكتب مريح والألياف البصرية قبل وصول موظفيكم.",
      faq4Q: "كم يستغرق حجز الزيارة والتسليم؟",
      faq4A: "العقاران متاحان فوراً، ويمكن تنظيم زيارة ميدانية أو عبر الفيديو خلال 24 ساعة عبر واتساب أو الهاتف.",
      optCalcCoralia: "شقة كوراليا (12,000 درهم / شهر)",
      optCalcDuplex: "دوبلكس بالميراي غيتس (≈ 13,000 درهم / شهر)",
      optStaff1: "إطار واحد / مدير",
      optStaff2: "إطاران / مهندسان",
      optM6: "6 أشهر",
      optM12: "12 شهراً",
      optM24: "24 شهراً",
      optRentCorp: "كراء شركة (سكن وظيفي)",
      optRentExec: "كراء طويل الأمد (إطار / مقيم أجنبي)",
      optPropDuplex: "دوبلكس بالميراي غيتس (135 م² - 1,300 $/شهر)",
      optPropCoralia: "شقة كوراليا (96 م² - 12,000 درهم/شهر)",
      optPropPack: "العقاران معاً (شمال وجنوب مراكش)",
      optDur24: "12–24 شهراً · أداء كل 3 أو 6 أشهر",
      optDur12: "12 شهراً · أداء شهري (تحويل بنكي)",
      optDur6: "6 إلى 12 شهراً",
      floatCall: "اتصل الآن"
    },
    en: {
      brandSub: "Long-Term Corporate Housing",
      btnCall: "Call: +212 666 67 81 68",
      btnPdf: "Download PDF",
      btnCtaTop: "Request Dossier",
      eyebrow: "B2B Portfolio · North & South Marrakech",
      heroTitle: "Turnkey Executive Residences for Companies & Relocated Staff",
      heroSub: "Two gated residences on Marrakech's prime corridors (Boulevard Mohammed VI & Palmeraie Gates). Long-term corporate lease, compliant invoicing, and immediate move-in.",
      heroBtnExplore: "View Both Properties",
      heroBtnQualify: "Book / Corporate Inquiry",
      kpi1: "Marrakech Coverage",
      kpi2Val: "Corporate Lease",
      kpi2: "Invoice & Receipts",
      kpi3: "Fully Furnished",
      kpi4Val: "Immediate",
      kpi4: "Move-in Ready",
      summaryTitle: "Quick Portfolio Overview",
      coraliaZoneShort: "Bd Mohammed VI · 2 Terraces · 2 Pools · Garage",
      duplexZoneShort: "Bd Amerchich · Underground Garage + Terrace + Pool",
      saleLineLabel: "Corporate Terms",
      saleLineSub: "12+ months lease · Official invoice/receipt",
      secPropsTitle: "Available Corporate Residences",
      secPropsSub: "Two complementary locations (South & North Marrakech) for long-term staff housing.",
      coraliaBadge: "South Marrakech · Bd Mohammed VI",
      coraliaZone: "Agdal / Bd Mohammed VI · Résidence Coralia Les Orangers",
      coraliaTitle: "Executive Apartment & 2 Terraces",
      coraliaRooms: "2 Bedrooms",
      coraliaBaths: "2 Bathrooms",
      coraliaTerrace: "2 Terraces",
      coraliaGarage: "Private Garage",
      coraliaPoolLabel: "2 Pools (Adults & Kids)",
      poolLabel: "Pool & Gardens",
      coraliaDesc: "Bright 3rd-floor apartment with air-conditioned double living room, modern equipped kitchen, and 2 terraces. Ideal for executives near Agdal, Ourika, luxury hotels, or the airport.",
      coraliaH1: "24/7 gated residence with 2 swimming pools (adults & kids)",
      coraliaH2: "Parquet bedrooms, smart TVs, and reversible A/C",
      coraliaH3: "2nd bedroom easily adaptable as a home office on request",
      duplexBadge: "North Marrakech · Palmeraie Gates",
      duplexZone: "Boulevard Amerchich · Palmeraie Gates",
      duplexTitle: "High-Ceiling Executive Duplex",
      duplexRooms: "2 Bedrooms (Upstairs)",
      duplexBaths: "1 Bath + 1 Guest WC",
      duplexLiving: "Double Living + Terrace",
      duplexParking: "Underground Garage",
      duplexDesc: "High-standing duplex with terrace 5–10 min from Guéliz and near Sidi Ghanem business district & Casablanca road. Full kitchen (dishwasher, washer, hood, oven), double salon, and master suite.",
      duplexH1: "Secure underground garage, terrace & pool in a gated residence",
      duplexH2: "Clear separation between reception level & upstairs bedrooms",
      duplexH3: "Ideal for Project Directors, Doctors, or Long-Term Expats",
      btnSelect: "Select This Property",
      btnMaps: "Google Maps",
      btnVideo: "Video Tour (2)",
      vidDuplex: "Duplex Interior Tour (50s)",
      vidDuplexDesc: "Double living room, marble staircase, upstairs bedrooms, and bathroom.",
      vidPool: "Pool & Residence (13s)",
      vidPoolDesc: "Landscaped gardens, residence pools, and exterior architecture.",
      videoSecTitle: "Direct Video Walkthrough (Palmeraie Gates Duplex)",
      videoSecSub: "Tour the interior volumes and residence pools on video before booking an on-site viewing.",
      locTitle: "Exact Locations in Marrakech",
      locSub: "South Corridor (Bd Mohammed VI / Agdal) & North Corridor (Palmeraie Gates / Bd Amerchich).",
      btnOpenMaps: "Open Google Maps",
      directLines: "Direct call:",
      visitsLine: "On-site viewings (Mr. Zakaria):",
      perMonth: "per month · syndic included",
      negotiable: "Negotiable · Direct sale",
      guarTitle: "Why Companies Choose This Portfolio",
      guarSub: "Streamlined for HR Directors, CFOs, and relocation managers.",
      g1Title: "Corporate Lease & Invoicing",
      g1Desc: "Lease signed in the company's name with occupant details, photo inventory, and official receipts.",
      g2Title: "North & South Marrakech",
      g2Desc: "Pick the axis closest to your operations: Bd Mohammed VI (South) or Palmeraie Gates / Guéliz (North).",
      g3Title: "Zero Setup · Turnkey",
      g3Desc: "Fully furnished, air-conditioned, and equipped. Desk setup & fiber internet available before move-in.",
      g4Title: "Long-Term Stability & 24h Viewing",
      g4Desc: "Guaranteed multi-month/year corporate lease stability with quarterly or semi-annual payment terms.",
      funnelBadge: "Express Screening · Fast Response",
      funnelTitle: "Schedule a Viewing or Request Dossier",
      funnelSub: "Complete in 30 seconds. Our system builds a structured brief and opens a priority WhatsApp thread.",
      lblIntent: "Request Type",
      lblProperty: "Selected Property",
      lblCompany: "Full Name & Company / Role",
      lblPhone: "Phone / WhatsApp",
      lblDuration: "Duration & Payment Terms",
      lblMoveIn: "Target Move-in Date",
      lblNotes: "Specific requirements (desk, fiber, invoice, negotiation...)",
      btnSubmit: "Generate & Send via WhatsApp",
      resReady: "Your qualified dossier is ready:",
      btnOpenWa: "Open WhatsApp Now",
      btnCopy: "Copy Message",
      coraliaProx1: "4 min Al Mazar / Carrefour",
      coraliaProx2: "6 min Airport",
      coraliaProx3: "10 min Hivernage",
      duplexProx1: "5 min Guéliz",
      duplexProx2: "8 min Sidi Ghanem",
      duplexProx3: "Casablanca Rd Access",
      calcTitle: "Corporate Savings Calculator (vs 4★ Hotel)",
      calcSub: "Instantly compare hotel accommodation costs for your executives against our corporate residences.",
      calcLblProp: "Selected Residence",
      calcLblStaff: "Number of Executives (2BR)",
      calcLblMonths: "Assignment Duration",
      calcHotel: "Estimated 4★ Hotel Cost (1,100 MAD/night/person)",
      calcCorp: "Corporate Residence Total",
      calcPerPerson: "Cost per executive / month",
      calcSaved: "Net Company Savings",
      faqTitle: "Corporate & HR Frequently Asked Questions",
      faqSub: "Everything HR and Finance teams check before signing a company lease.",
      faq1Q: "Is the lease signed in the company's name with official receipts?",
      faq1A: "Yes. The lease is issued directly to your legal entity with occupant details, a photo-documented inventory, and official receipts/invoicing.",
      faq2Q: "What are the payment and security deposit terms?",
      faq2A: "Bank transfer monthly, quarterly, or semi-annually to fit your finance workflow, with a refundable 2-month security deposit.",
      faq3Q: "Can a home office desk and fiber internet be set up before move-in?",
      faq3A: "Yes. Both residences are turnkey and we can arrange a work desk and fiber optic internet prior to arrival.",
      faq4Q: "How quickly can we schedule a viewing and move in?",
      faq4A: "Both properties are available immediately. An in-person or live video tour can be arranged within 24 hours.",
      optCalcCoralia: "Coralia Apartment (12,000 MAD / mo)",
      optCalcDuplex: "Palmeraie Gates Duplex (≈ 13,000 MAD / mo)",
      optStaff1: "1 Executive / Director",
      optStaff2: "2 Executives / Engineers",
      optM6: "6 months",
      optM12: "12 months",
      optM24: "24 months",
      optRentCorp: "Company Lease (Corporate Housing)",
      optRentExec: "Long-Term Lease (Executive / Expat)",
      optPropDuplex: "Palmeraie Gates Duplex (135 m² - $1,300/mo)",
      optPropCoralia: "Coralia Apartment (96 m² - 12,000 MAD/mo)",
      optPropPack: "2-Property Bundle (North & South Marrakech)",
      optDur24: "12–24 months · Quarterly / Semi-Annual",
      optDur12: "12 months · Monthly Bank Transfer",
      optDur6: "6 to 12 months",
      floatCall: "Call Now"
    }
  };

  let currentLang = "fr";
  let currentMode = "rent";
  const indices = { coralia: 0, duplex: 0 };

  function getRuntimeConfig() {
    const base = window.PORTAL_CONFIG || {};
    return {
      WHATSAPP_NUMBER: localStorage.getItem("me_wa") || base.WHATSAPP_NUMBER || "212600000000",
      WEBHOOK_URL: localStorage.getItem("me_webhook") || base.WEBHOOK_URL || ""
    };
  }

  function renderGallery(prop) {
    const list = GALLERIES[prop];
    const idx = indices[prop];
    const imgEl = document.getElementById(prop + "MainImg");
    const counterEl = document.getElementById(prop + "Counter");
    const thumbsEl = document.getElementById(prop + "Thumbs");
    if (!imgEl || !thumbsEl) return;

    imgEl.onload = () => {
      imgEl.classList.toggle("is-portrait", imgEl.naturalHeight > imgEl.naturalWidth);
    };
    imgEl.src = list[idx];
    counterEl.textContent = (idx + 1) + " / " + list.length;

    thumbsEl.innerHTML = "";
    list.forEach((src, i) => {
      const t = document.createElement("img");
      t.src = src;
      t.alt = prop + " photo " + (i + 1);
      t.className = "thumb" + (i === idx ? " active" : "");
      t.addEventListener("click", () => {
        indices[prop] = i;
        renderGallery(prop);
      });
      thumbsEl.appendChild(t);
    });
  }

  function updatePricingMode() {
    const dict = I18N[currentLang];
    const cMain = document.getElementById("coraliaPriceMain");
    const cAlt = document.getElementById("coraliaPriceAlt");
    const dMain = document.getElementById("duplexPriceMain");
    const dAlt = document.getElementById("duplexPriceAlt");
    const sC = document.getElementById("summaryPriceCoralia");
    const sD = document.getElementById("summaryPriceDuplex");

    if (currentMode === "rent") {
      if (currentLang === "ar") {
        cMain.textContent = "12,000 درهم";
        cAlt.textContent = dict.perMonth;
        dMain.textContent = "1,300 دولار / شهر";
        dAlt.textContent = "≈ 13,000 درهم/شهر";
        sC.textContent = "12,000 درهم/شهر";
        sD.textContent = "1,300 دولار/شهر";
      } else {
        cMain.textContent = "12 000 MAD";
        cAlt.textContent = dict.perMonth;
        dMain.textContent = currentLang === "en" ? "$1,300 / mo" : "1 300 $ / mois";
        dAlt.textContent = currentLang === "en" ? "≈ 13,000 MAD/mo" : "≈ 13 000 MAD/mois";
        sC.textContent = currentLang === "en" ? "12,000 MAD/mo" : "12 000 MAD/m";
        sD.textContent = currentLang === "en" ? "$1,300/mo" : "1 300 $/m";
      }
    } else {
      cMain.textContent = currentLang === "ar" ? "2,200,000 درهم" : "2 200 000 MAD";
      cAlt.textContent = dict.negotiable;
      dMain.textContent = currentLang === "ar" ? "2,300,000 درهم" : "2 300 000 MAD";
      dAlt.textContent = dict.negotiable;
      sC.textContent = currentLang === "ar" ? "2,200,000 درهم" : "2 200 000 MAD";
      sD.textContent = currentLang === "ar" ? "2,300,000 درهم" : "2 300 000 MAD";
    }
  }

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.body.dir = lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === lang);
    });

    updatePricingMode();
    if (document.getElementById("calcProp")) {
      const monthly = Number(document.getElementById("calcProp").value || 12000);
      const staff = Number(document.getElementById("calcStaff").value || 2);
      const months = Number(document.getElementById("calcMonths").value || 12);
      const hotelTotal = 1100 * 30 * staff * months;
      const corpTotal = monthly * months;
      const unit = lang === "ar" ? " درهم" : " MAD";
      const fmt = (n) => n.toLocaleString("fr-FR") + unit;
      document.getElementById("calcHotelCost").textContent = fmt(hotelTotal);
      document.getElementById("calcCorpCost").textContent = fmt(corpTotal);
      document.getElementById("calcPerCapita").textContent = fmt(Math.round(monthly / staff));
      document.getElementById("calcTotalSaved").textContent = "+" + fmt(hotelTotal - corpTotal);
    }
  }

  function updateLiveScore() {
    const intent = document.getElementById("intent").value;
    const duration = document.getElementById("duration").value;
    const badge = document.getElementById("liveScoreBadge");
    const hint = document.getElementById("liveScoreHint");

    if (intent.includes("Société") || duration.includes("Trimestriel") || intent.includes("Achat")) {
      badge.textContent = currentLang === "ar" ? "ملف أولوية قصوى A+" : "Dossier Prioritaire A+";
      badge.style.background = "#16a34a";
      hint.textContent = currentLang === "ar"
        ? "ملفكم مؤهل لزيارة فورية خلال 24 ساعة مع أولوية التفاوض وإعداد العقد."
        : "Votre profil bénéficie d'une visite prioritaire sous 24h et d'un traitement accéléré du bail/dossier.";
    } else {
      badge.textContent = currentLang === "ar" ? "ملف قياسي مؤهل" : "Demande Qualifiée";
      badge.style.background = "#b45309";
      hint.textContent = currentLang === "ar"
        ? "سيتم الرد عليكم بمواعيد المعاينة المتاحة."
        : "Réponse rapide avec les créneaux de visite disponibles.";
    }
  }

  // Init galleries & language
  renderGallery("coralia");
  renderGallery("duplex");
  const urlLang = new URLSearchParams(window.location.search).get("lang");
  applyLanguage(["fr", "ar", "en"].includes(urlLang) ? urlLang : "fr");
  updateLiveScore();

  // Event bindings
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentMode = btn.dataset.mode;
      document.querySelectorAll(".mode-btn").forEach((b) => b.classList.toggle("active", b === btn));
      updatePricingMode();
    });
  });

  document.querySelectorAll(".prev-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = btn.dataset.prop;
      const len = GALLERIES[p].length;
      indices[p] = (indices[p] - 1 + len) % len;
      renderGallery(p);
    });
  });

  document.querySelectorAll(".next-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = btn.dataset.prop;
      const len = GALLERIES[p].length;
      indices[p] = (indices[p] + 1) % len;
      renderGallery(p);
    });
  });

  // Lightbox
  const lightbox = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  ["coraliaMainImg", "duplexMainImg"].forEach((id) => {
    document.getElementById(id).addEventListener("click", (e) => {
      lightboxImg.src = e.target.src;
      lightbox.classList.add("open");
    });
  });
  document.getElementById("closeLightbox").addEventListener("click", () => lightbox.classList.remove("open"));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.classList.remove("open");
  });

  // Video Walkthrough Modal
  const videoModal = document.getElementById("videoModal");
  const videoPlayer = document.getElementById("duplexVideoPlayer");
  document.querySelectorAll(".open-video-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      videoModal.classList.add("open");
      videoPlayer.play().catch(() => {});
    });
  });
  document.querySelectorAll(".video-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".video-tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
      videoPlayer.src = btn.dataset.video;
      videoPlayer.play().catch(() => {});
    });
  });
  function closeVideoModal() {
    videoPlayer.pause();
    videoModal.classList.remove("open");
  }
  document.getElementById("closeVideo").addEventListener("click", closeVideoModal);
  videoModal.addEventListener("click", (e) => {
    if (e.target === videoModal) closeVideoModal();
  });

  // Pre-select property button
  document.querySelectorAll(".select-prop-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sel = document.getElementById("property");
      if (btn.dataset.select === "coralia") {
        sel.selectedIndex = 1;
      } else {
        sel.selectedIndex = 0;
      }
      if (currentMode === "sale") {
        document.getElementById("intent").selectedIndex = 2;
      }
      updateLiveScore();
      document.getElementById("qualification").scrollIntoView({ behavior: "smooth" });
    });
  });

  document.getElementById("intent").addEventListener("change", updateLiveScore);
  document.getElementById("duration").addEventListener("change", updateLiveScore);

  // Corporate ROI Calculator
  function updateCorporateCalc() {
    const monthly = Number(document.getElementById("calcProp").value || 12000);
    const staff = Number(document.getElementById("calcStaff").value || 2);
    const months = Number(document.getElementById("calcMonths").value || 12);
    const hotelTotal = 1100 * 30 * staff * months;
    const corpTotal = monthly * months;
    const saved = hotelTotal - corpTotal;
    const perCapita = Math.round(monthly / staff);
    const unit = currentLang === "ar" ? " درهم" : " MAD";
    const fmt = (n) => n.toLocaleString("fr-FR") + unit;
    document.getElementById("calcHotelCost").textContent = fmt(hotelTotal);
    document.getElementById("calcCorpCost").textContent = fmt(corpTotal);
    document.getElementById("calcPerCapita").textContent = fmt(perCapita);
    document.getElementById("calcTotalSaved").textContent = "+" + fmt(saved);
  }
  ["calcProp", "calcStaff", "calcMonths"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("change", updateCorporateCalc);
  });
  updateCorporateCalc();

  // Form submit -> Automated Qualification + UTM Attribution + Webhook + WhatsApp
  document.getElementById("qualifyForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const cfg = getRuntimeConfig();
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get("utm_source") || "direct";
    const utmCampaign = params.get("utm_campaign") || "";
    const intent = document.getElementById("intent").value;
    const prop = document.getElementById("property").value;
    const company = document.getElementById("company").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const duration = document.getElementById("duration").value;
    const moveIn = document.getElementById("moveIn").value || "Flexible / Dès que possible";
    const notes = document.getElementById("notes").value.trim() || "RAS";
    const priority = (intent.includes("Société") || duration.includes("Trimestriel") || intent.includes("Achat"))
      ? "PRIORITÉ A+"
      : "STANDARD";

    const message = [
      "🏢 *NOUVELLE DEMANDE QUALIFIÉE (" + priority + ")*",
      "• *Objet :* " + intent,
      "• *Bien :* " + prop,
      "• *Contact / Société :* " + company,
      "• *Téléphone :* " + phone,
      "• *Durée / Modalité :* " + duration,
      "• *Date d'entrée :* " + moveIn,
      "• *Précisions :* " + notes,
      utmSource !== "direct" ? ("• *Source :* " + utmSource + (utmCampaign ? " / " + utmCampaign : "")) : ""
    ].filter(Boolean).join("\n");

    // Optional CRM Webhook dispatch
    if (cfg.WEBHOOK_URL) {
      try {
        fetch(cfg.WEBHOOK_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            page: "corporate",
            timestamp: new Date().toISOString(),
            priority,
            intent,
            property: prop,
            company,
            phone,
            duration,
            moveIn,
            notes,
            utm_source: utmSource,
            utm_campaign: utmCampaign,
            summary: message
          })
        }).catch(() => {});
      } catch (_) {}
    }

    const cleanWa = cfg.WHATSAPP_NUMBER.replace(/[^0-9]/g, "");
    const waUrl = "https://wa.me/" + cleanWa + "?text=" + encodeURIComponent(message);

    document.getElementById("generatedText").textContent = message;
    document.getElementById("waDirectLink").href = waUrl;
    document.getElementById("resultPanel").classList.add("visible");
    document.getElementById("setupNotice").style.display = cleanWa === "212600000000" ? "block" : "none";

    if (cleanWa !== "212600000000") {
      window.open(waUrl, "_blank");
    }
  });

  document.getElementById("copySummaryBtn").addEventListener("click", () => {
    const text = document.getElementById("generatedText").textContent;
    navigator.clipboard.writeText(text).then(() => {
      const btn = document.getElementById("copySummaryBtn");
      const old = btn.textContent;
      btn.textContent = "✓ Copié";
      setTimeout(() => (btn.textContent = old), 1800);
    });
  });

  // Owner setup modal (?setup=1)
  const setupModal = document.getElementById("setupModal");
  function openSetup() {
    const cfg = getRuntimeConfig();
    document.getElementById("cfgWa").value = cfg.WHATSAPP_NUMBER;
    document.getElementById("cfgWebhook").value = cfg.WEBHOOK_URL;
    setupModal.classList.add("open");
  }
  if (new URLSearchParams(window.location.search).get("setup") === "1") {
    openSetup();
  }
  document.getElementById("openSetupLink").addEventListener("click", (e) => {
    e.preventDefault();
    openSetup();
  });
  document.getElementById("closeSetup").addEventListener("click", () => setupModal.classList.remove("open"));
  document.getElementById("saveCfgBtn").addEventListener("click", () => {
    const wa = document.getElementById("cfgWa").value.trim().replace(/[^0-9]/g, "");
    const wh = document.getElementById("cfgWebhook").value.trim();
    if (wa) localStorage.setItem("me_wa", wa);
    localStorage.setItem("me_webhook", wh);
    setupModal.classList.remove("open");
    alert("Configuration enregistrée !");
  });
})();
