(function () {
  const GALLERY = [
    "assets/terrain/parcelle-panneau.jpg",
    "assets/terrain/cadre-villas.jpg",
    "assets/terrain/villas-avenue.jpg",
    "assets/terrain/aerial-parcelle.jpg",
    "assets/terrain/aerial-coralia.jpg",
    "assets/terrain/villa-mitoyenne.jpg"
  ];

  const I18N = {
    fr: {
      brandSub: "Foncier & Promotion Immobilière",
      btnCall: "Appeler : +212 666 67 81 68",
      btnPdf: "Dossier PDF",
      btnCtaTop: "Visiter / Offre",
      eyebrow: "Vente Directe · Parcelle Titrée + Plan Cadastral · Bd Mohammed VI",
      heroTitle: "Terrain Villa Titré 300 m² — Lotissement Coralia, Agdal Marrakech",
      heroSub: "Opportunité foncière rare dans un secteur résidentiel et touristique déjà viabilisé et construit (Lotissement Coralia / Bd du Moyen-Orient & Bd Mohammed VI). Parcelle villa en bande (~15 × 20 m), 1 façade sur rue pavée face aux résidences avec piscine et villas de luxe.",
      heroBtnExplore: "Voir le dossier technique",
      heroBtnQualify: "Demander visite / Plan",
      kpi1: "Lot Villa En Bande",
      kpi2: "MAD · Négociable",
      kpi3Val: "Titré + Plan",
      kpi3: "Plan Cadastral prêt",
      kpi4: "Al Mazar & Bd Mohd VI",
      summaryTitle: "Fiche Financière & Cadastrale",
      sumTotalLabel: "Prix Total (300 m² × 7 700 MAD)",
      sumTotalSub: "≈ 215 000 € · Marge de négociation directe",
      sumZoneLabel: "Typologie & Orientation",
      sumZoneSub: "Villa en bande · 1 Façade NNO sur rue résidentielle",
      sumZoneVal: "En Bande",
      sumLegalLabel: "Statut Juridique",
      sumLegalSub: "Titre Foncier (ANCFCC) + Plan Cadastral disponible",
      sumLegalVal: "Titré 100%",
      secPropsTitle: "Vues Aériennes, Environnement & Potentiel Constructible",
      secPropsSub: "Explorez la parcelle, la vue satellite exacte sur le corridor Coralia / Bd Mohammed VI et les villas voisines déjà livrées.",
      terrainBadge: "Coralia · Bd Mohammed VI",
      terrainZone: "Lotissement Coralia · Bd du Moyen-Orient / Bd Mohammed VI",
      terrainTitle: "Terrain Villa En Bande Titré · 300 m²",
      specType: "Villa En Bande",
      specFacade: "1 Façade (NNO)",
      specTitre: "Titre Foncier",
      specPlan: "Plan Cadastral",
      specRoad: "Rue Pavée Viabilisée",
      terrainDesc: "Parcelle rectangulaire d'environ 15 × 20 m idéalement implantée entre deux villas en bande, face aux résidences sécurisées Coralia Marrakech Lux et à deux pas de villas de standing exploitées en location saisonnière (6 suites). Quartier calme, sécurisé, raccordements disponibles à proximité immédiate.",
      btnMaps: "Localisation Maps",
      btnVideo: "Vidéos Terrain (2)",
      btnSelect: "Visiter / Faire une offre",
      invZone: "Promoteurs, Constructeurs & Particuliers",
      invTitle: "Pourquoi Construire ou Investir Ici ?",
      h1: "Secteur Coralia / Bd Mohammed VI Ultra-Demandé : À ~750 m du Bd Mohammed VI et 5 min d'Al Mazar Mall / Carrefour · 10 min Aéroport Menara & Guéliz.",
      h2: "Preuve de Marché Immédiate : Les villas construites sur la même rangée (dont Villa Perle 6 Suites) affichent une forte rentabilité locative saisonnière ou résidentielle.",
      h3: "Sécurité Juridique Totale : Terrain titré (ANCFCC) avec Plan Cadastral disponible — éligible au crédit foncier/construction, MRE et acheteurs étrangers.",
      projTitle: "Proximité Stratégique :",
      p1: "Boulevard du Moyen-Orient : 150 m · Boulevard Mohammed VI : ~750 m",
      p2: "Centre Commercial Al Mazar & Carrefour : 2,5 km (5 min)",
      p3: "Aéroport Marrakech-Menara & Hivernage : 8 à 12 min",
      btnPdfFull: "Télécharger Dossier PDF",
      btnNegotiate: "Négocier en Direct",
      videoSecTitle: "Visite Vidéo de la Parcelle & du Quartier",
      videoSecSub: "Découvrez l'environnement réel, les villas mitoyennes construites et la largeur de la voirie.",
      vid1Title: "Tour Complet de la Parcelle 300 m² (48s)",
      vid1Desc: "Vue sur les limites du terrain, les constructions mitoyennes et la façade sur rue.",
      vid2Title: "Avenue & Villas du Lotissement Coralia (68s)",
      vid2Desc: "Villas finies sur l'avenue, voirie pavée et cadre résidentiel alentour.",
      locTitle: "Localisation Satellite Exacte (31.580941, -7.993636)",
      locSub: "Lotissement Coralia · Immédiatement au sud du Bd du Moyen-Orient et à l'ouest du Bd Mohammed VI, Agdal Marrakech.",
      btnOpenMaps: "Ouvrir Google Maps",
      funnelBadge: "Acquéreurs & Promoteurs",
      funnelTitle: "Recevoir le Plan Cadastral ou Faire une Offre",
      funnelSub: "Indiquez votre profil (particulier bâtisseur, promoteur ou investisseur) pour recevoir le plan cadastral et visiter le terrain avec le propriétaire.",
      badgePro: "Acquéreur Foncier Direct",
      hintPro: "Négociation ouverte avec tout acquéreur sérieux disposant de fonds propres ou financement prêt.",
      directLines: "Ligne directe :",
      visitsLine: "Visites sur place (M. Zakaria) :",
      lblProfile: "Profil acquéreur",
      lblFinancing: "Mode de paiement",
      lblName: "Nom complet / Société",
      lblPhone: "Téléphone / WhatsApp",
      lblOffer: "Proposition / Demande (optionnel)",
      lblNotes: "Notes / Disponibilités",
      btnSubmit: "Envoyer ma demande sur WhatsApp",
      resReady: "Votre fiche est prête :",
      btnOpenWa: "Ouvrir WhatsApp maintenant",
      btnCopy: "Copier",
      floatCall: "Appeler",
      optPart: "Particulier (Construction Villa)",
      optProm: "Promoteur / Constructeur",
      optInv: "Investisseur MRE / Étranger",
      optCash: "Comptant (Fonds propres)",
      optBank: "Crédit Bancaire",
      calcTitle: "Simulateur Projet Villa & Rentabilité (Indicatif)",
      calcSub: "Comparez l'acquisition du terrain (300 m²) + construction sur mesure face au marché locatif et patrimonial du secteur Coralia.",
      calcLblPlan: "Programme envisagé (R+1)",
      optPlanFam: "Villa Familiale / MRE (~240 m² couverts · Standard)",
      optPlanLux: "Villa Standing 5–6 Suites (~280 m² couverts + Piscine)",
      calcLblUse: "Horizon d'exploitation",
      optUseLong: "Location Résidentielle Longue Durée",
      optUseShort: "Location Saisonnière Villa Suites (≈ 60% occ.)",
      calcLand: "Coût Foncier (300 m² · Négociable)",
      calcBuild: "Budget Total Estimé (Terrain + Constr.)",
      calcRent: "Revenu Locatif Annuel Estimatif"
    },
    ar: {
      brandSub: "العقارات والأراضي المحفظة",
      btnCall: "اتصل: 68 81 67 666 212+",
      btnPdf: "ملف PDF",
      btnCtaTop: "طلب زيارة / عرض",
      eyebrow: "بيع مباشر · بقعة محفظة + تصميم مساحي · شارع محمد السادس",
      heroTitle: "بقعة فيلا محفظة 300 م² — تجزئة كوراليا، أكدال مراكش",
      heroSub: "فرصة عقارية نادرة في أرقى منطقة سكنية وسياحية مجهزة ومبنية بالكامل (تجزئة كوراليا / قرب شارع الشرق الأوسط وشارع محمد السادس). بقعة فيلا متصلة (en bande) بواجهة على شارع معبد ومقابلة لإقامات بمسبح وفلل فخمة.",
      heroBtnExplore: "الاطلاع على التفاصيل",
      heroBtnQualify: "طلب زيارة / التصميم",
      kpi1: "بقعة فيلا en bande",
      kpi2: "درهم/م² · قابل للتفاوض",
      kpi3Val: "محفظة + بلان",
      kpi3: "رسم عقاري وتصميم مساحي",
      kpi4: "عن ألمزار ومحمد السادس",
      summaryTitle: "البطاقة المالية والقانونية",
      sumTotalLabel: "الثمن الإجمالي (300 م² × 7,700 درهم)",
      sumTotalSub: "≈ 215,000 يورو · قابل للتفاوض المباشر مع المالك",
      sumZoneLabel: "النوع والواجهة",
      sumZoneSub: "فيلا متصلة (En bande) · واجهة واحدة على شارع داخلي معبد",
      sumZoneVal: "En Bande",
      sumLegalLabel: "الوضعية القانونية",
      sumLegalSub: "رسم عقاري (تحفيظ) + تصميم مساحي (Plan cadastral) جاهز",
      sumLegalVal: "محفظة 100%",
      secPropsTitle: "صور القمر الصناعي والحي المحيط",
      secPropsSub: "شاهد الموقع الدقيق في كوراليا وشارع محمد السادس والفلل المبنية المجاورة.",
      terrainBadge: "كوراليا · شارع محمد السادس",
      terrainZone: "تجزئة كوراليا · شارع الشرق الأوسط / شارع محمد السادس",
      terrainTitle: "بقعة فيلا متصلة محفظة · 300 م²",
      specType: "فيلا En Bande",
      specFacade: "واجهة واحدة",
      specTitre: "رسم عقاري محفظ",
      specPlan: "تصميم مساحي",
      specRoad: "طريق معبد ومجهز",
      terrainDesc: "بقعة منتظمة الشكل (~15 × 20 متر) محصورة بين فلل مبنية في تجزئة كوراليا الراقية، مباشرة مقابل إقامات Coralia Marrakech Lux وبجانب فلل سياحية فاخرة. حي هادئ ومطلوب جداً للاستقرار أو البناء والاستثمار.",
      btnMaps: "الموقع على الخريطة",
      btnVideo: "فيديوهات الأرض (2)",
      btnSelect: "تحديد موعد / تقديم عرض",
      invZone: "للمنعشين العقاريين والمستثمرين والأفراد",
      invTitle: "لماذا هذه البقعة فرصة استثنائية؟",
      h1: "موقع استراتيجي بأكدال: حوالي 750 م عن شارع محمد السادس و5 دقائق من مركز ألمزار وكارفور، و10 دقائق من المطار وجليز.",
      h2: "إقبال كرائي وعقاري مؤكد: الفلل المجاورة في نفس الصف (مثل Villa Perle 6 Suites) تُستغل بعوائد مرتفعة في السكن الراقي والكراء السياحي.",
      h3: "أمان قانوني كامل: ملكية محفظة مع تصميم مساحي جاهز (Plan Cadastral) — صالحة للبناء الفوري أو التمويل البنكي.",
      projTitle: "القرب من المرافق :",
      p1: "شارع الشرق الأوسط: 150 م · شارع محمد السادس: ~750 م",
      p2: "مركز ألمزار التجاري وكارفور: 2.5 كلم (5 دقائق)",
      p3: "مطار مراكش المنارة والحي الشتوي: 8 إلى 12 دقيقة",
      btnPdfFull: "تحميل ملف PDF",
      btnNegotiate: "التفاوض المباشر",
      videoSecTitle: "جولة فيديو للبقعة والحي",
      videoSecSub: "عاين الواقع الحقيقي للبقعة والفلل المجاورة والشارع المعبّد.",
      vid1Title: "جولة كاملة داخل البقعة 300 م² (48 ثانية)",
      vid1Desc: "معاينة حدود الأرض والفلل المبنية بمحاذاة القطعة.",
      vid2Title: "الشارع والفلل بتجزئة كوراليا (68 ثانية)",
      vid2Desc: "الفلل الجاهزة والشارع الداخلي الهادئ.",
      locTitle: "الموقع الفضائي الدقيق (31.580941, -7.993636)",
      locSub: "تجزئة كوراليا · مباشرة جنوب شارع الشرق الأوسط وغرب شارع محمد السادس، أكدال مراكش.",
      btnOpenMaps: "فتح خرائط Google",
      funnelBadge: "المشترون والمنعشون",
      funnelTitle: "طلب التصميم المساحي أو تقديم عرض",
      funnelSub: "املأ النموذج للتواصل المباشر مع المالك وطلب معاينة البقعة والاطلاع على الرسم العقاري والتصميم المساحي.",
      badgePro: "مشتري مباشر بدون وسيط",
      hintPro: "الثمن (7,700 درهم/م²) قابل للتفاوض مع المشتري الجاد.",
      directLines: "الهاتف المباشر:",
      visitsLine: "تنسيق الزيارات الميدانية (سي زكرياء):",
      lblProfile: "صفة المشتري",
      lblFinancing: "طريقة الأداء",
      lblName: "الاسم الكامل / الشركة",
      lblPhone: "الهاتف / واتساب",
      lblOffer: "العرض أو الطلب (اختياري)",
      lblNotes: "ملاحظات / وقت الزيارة",
      btnSubmit: "إرسال الطلب عبر واتساب",
      resReady: "تم تجهيز رسالتك:",
      btnOpenWa: "فتح واتساب الآن",
      btnCopy: "نسخ",
      floatCall: "اتصل",
      optPart: "مشتري فردي (بناء فيلا خاصة)",
      optProm: "منعش عقاري / مقاول",
      optInv: "مستثمر / مغربي بالخارج (MRE)",
      optCash: "أداء نقدي مباشر",
      optBank: "تمويل بنكي",
      calcTitle: "محاكي مشروع الفيلا والعائد التقديري (استرشادي)",
      calcSub: "قارن تكلفة شراء البقعة (300 م²) + البناء على المقاس مع المردود الكرائي لفلل قطاع كوراليا المجاورة.",
      calcLblPlan: "نوع البناء المقترح (R+1)",
      optPlanFam: "فيلا عائلية / MRE (~240 م² مبنية · تشطيب جيد)",
      optPlanLux: "فيلا استثمارية 5–6 أجنحة (~280 م² مبنية + مسبح)",
      calcLblUse: "صيغة الاستغلال",
      optUseLong: "كراء سكني طويل الأمد",
      optUseShort: "كراء سياحي للأجنحة (~60% إشغال سنوي)",
      calcLand: "ثمن البقعة (300 م² · قابل للتفاوض)",
      calcBuild: "الميزانية التقديرية الإجمالية (الأرض + البناء)",
      calcRent: "المدخول الكرائي السنوي التقديري"
    },
    en: {
      brandSub: "Land & Development Opportunities",
      btnCall: "Call: +212 666 67 81 68",
      btnPdf: "PDF Dossier",
      btnCtaTop: "Visit / Offer",
      eyebrow: "Direct Owner · Titled Villa Plot + Cadastral Plan · Bd Mohammed VI",
      heroTitle: "300 m² Titled Villa Land Plot — Coralia, Agdal Marrakech",
      heroSub: "Rare serviced villa plot inside an established luxury residential zone off Bd du Moyen-Orient & Bd Mohammed VI. Row-villa (en bande) 300 m² (~15 × 20 m) single street façade overlooking gated pool residences and finished luxury villas.",
      heroBtnExplore: "Technical specs",
      heroBtnQualify: "Request plan / Visit",
      kpi1: "Villa En Bande Plot",
      kpi2: "MAD/m² · Negotiable",
      kpi3Val: "Titled + Plan",
      kpi3: "Cadastral Plan ready",
      kpi4: "To Al Mazar & Mohd VI",
      summaryTitle: "Financial & Legal Summary",
      sumTotalLabel: "Total Asking (300 m² × 7,700 MAD)",
      sumTotalSub: "≈ €215,000 · Direct negotiation margin",
      sumZoneLabel: "Typology & Frontage",
      sumZoneSub: "Villa en bande · 1 NNW façade on paved street",
      sumZoneVal: "En Bande",
      sumLegalLabel: "Legal Status",
      sumLegalSub: "Full Title Deed (Titre Foncier) + Cadastral Plan",
      sumLegalVal: "100% Titled",
      secPropsTitle: "Aerial Location & Neighborhood Context",
      secPropsSub: "Inspect the exact satellite parcel view inside Coralia off Bd Mohammed VI alongside completed luxury villas.",
      terrainBadge: "Coralia · Bd Mohammed VI",
      terrainZone: "Coralia Development · Bd du Moyen-Orient / Bd Mohammed VI",
      terrainTitle: "Titled Villa Plot (En Bande) · 300 m²",
      specType: "Villa En Bande",
      specFacade: "1 Façade (NNW)",
      specTitre: "Title Deed",
      specPlan: "Cadastral Plan",
      specRoad: "Paved & Serviced",
      terrainDesc: "Well-proportioned ~15 × 20 m plot positioned between built/active villa lots directly across from gated Coralia Marrakech Lux residences and steps from 6-suite luxury rental villas. Prime Agdal south location near Al Mazar.",
      btnMaps: "Google Maps",
      btnVideo: "Site Videos (2)",
      btnSelect: "Visit / Submit Offer",
      invZone: "Developers, Builders & Private Buyers",
      invTitle: "Key Development Advantages",
      h1: "Prime Bd Mohammed VI Corridor: ~750 m to Bd Mohammed VI, 5 min to Al Mazar Mall / Carrefour, 10 min to Menara Airport & Guéliz.",
      h2: "Proven Luxury Rental Comps: Adjacent villas on the exact same row (such as Villa Perle 6 Suites) operate at high nightly/seasonal yields.",
      h3: "Clean Legal Title: Registered Titre Foncier + Cadastral Plan available for direct notary transfer to Moroccan, MRE, or international buyers.",
      projTitle: "Key Distances:",
      p1: "Bd du Moyen-Orient: 150 m · Bd Mohammed VI: ~750 m",
      p2: "Al Mazar Shopping Mall & Carrefour: 2.5 km (5 min)",
      p3: "Marrakech Menara Airport & Hivernage: 8–12 min",
      btnPdfFull: "Download PDF Dossier",
      btnNegotiate: "Negotiate Directly",
      videoSecTitle: "On-Site Walkthrough Videos",
      videoSecSub: "Review plot boundaries, neighboring finished villas, and residential street access.",
      vid1Title: "300 m² Plot Walkthrough (48s)",
      vid1Desc: "Boundary lines, neighboring villa walls, and paved street frontage.",
      vid2Title: "Coralia Villas Street View (68s)",
      vid2Desc: "Finished row villas along the internal avenue.",
      locTitle: "Exact Satellite Location (31.580941, -7.993636)",
      locSub: "Coralia Lotissement · South of Bd du Moyen-Orient, West of Bd Mohammed VI, Marrakech.",
      btnOpenMaps: "Open Google Maps",
      funnelBadge: "Buyers & Developers",
      funnelTitle: "Request Cadastral Plan or Submit an Offer",
      funnelSub: "Share your buyer profile to receive the cadastral plan and arrange a direct site inspection with the owner.",
      badgePro: "Direct Land Acquisition",
      hintPro: "Asking price (7,700 MAD/m²) open to serious negotiation with ready buyers.",
      directLines: "Direct line:",
      visitsLine: "On-site viewings (Mr. Zakaria):",
      lblProfile: "Buyer profile",
      lblFinancing: "Funding",
      lblName: "Full name / Company",
      lblPhone: "Phone / WhatsApp",
      lblOffer: "Offer / Request (optional)",
      lblNotes: "Notes / Availability",
      btnSubmit: "Send inquiry via WhatsApp",
      resReady: "Your inquiry is ready:",
      btnOpenWa: "Open WhatsApp now",
      btnCopy: "Copy",
      floatCall: "Call",
      optPart: "Private Buyer (Build Villa)",
      optProm: "Developer / Builder",
      optInv: "MRE / International Investor",
      optCash: "Cash Buyer",
      optBank: "Bank Financing",
      calcTitle: "Villa Build & Rental Yield Estimator (Indicative)",
      calcSub: "Compare acquiring the 300 m² plot + custom build against active rental comps inside the Coralia row.",
      calcLblPlan: "Target Build (R+1)",
      optPlanFam: "Family / MRE Villa (~240 m² built · Standard)",
      optPlanLux: "Investment Villa 5–6 Suites (~280 m² built + Pool)",
      calcLblUse: "Operation Horizon",
      optUseLong: "Long-Term Residential Lease",
      optUseShort: "Seasonal Hospitality Villa (≈ 60% occ.)",
      calcLand: "Land Acquisition (300 m² · Negotiable)",
      calcBuild: "Est. Total Budget (Plot + Construction)",
      calcRent: "Est. Annual Rental Income"
    }
  };

  let idx = 0;
  let currentLang = "fr";
  const mainImg = document.getElementById("terrainMainImg");
  const counter = document.getElementById("terrainCounter");
  const thumbsEl = document.getElementById("terrainThumbs");

  function renderGallery() {
    mainImg.src = GALLERY[idx];
    counter.textContent = (idx + 1) + " / " + GALLERY.length;
    thumbsEl.innerHTML = "";
    GALLERY.forEach((src, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "thumb-btn" + (i === idx ? " active" : "");
      btn.innerHTML = `<img src="${src}" alt="" loading="lazy" />`;
      btn.addEventListener("click", () => { idx = i; renderGallery(); });
      thumbsEl.appendChild(btn);
    });
  }

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = I18N[lang] || I18N.fr;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
    const isAr = lang === "ar";
    document.getElementById("sumPriceTotal").textContent = isAr ? "2,310,000 درهم" : "2 310 000 MAD";
    document.getElementById("terrainPriceMain").textContent = isAr ? "2,310,000 درهم" : "2 310 000 MAD";
    document.getElementById("terrainPriceAlt").textContent = isAr ? "7,700 درهم/م² · قابل للتفاوض" : (lang === "en" ? "7,700 MAD/m² · Negotiable" : "7 700 MAD/m² · Prix négociable");
    updateVillaCalc();
  }

  function updateVillaCalc() {
    const planEl = document.getElementById("villaPlan");
    const useEl = document.getElementById("villaUse");
    if (!planEl || !useEl) return;
    const isLux = planEl.value === "luxury";
    const isShort = useEl.value === "short";
    const land = 2310000;
    const total = isLux ? land + 1850000 : land + 1320000;
    const annual = isLux ? (isShort ? 520000 : 360000) : (isShort ? 410000 : 300000);
    const pct = ((annual / total) * 100).toFixed(1);
    const unit = currentLang === "ar" ? " درهم" : " MAD";
    const yr = currentLang === "ar" ? " / سنة" : (currentLang === "en" ? " / yr" : " / an");
    document.getElementById("landCostOut").textContent = land.toLocaleString("fr-FR") + unit;
    document.getElementById("totalProjectOut").textContent = "≈ " + total.toLocaleString("fr-FR") + unit;
    document.getElementById("villaYieldOut").textContent = "≈ " + annual.toLocaleString("fr-FR") + unit + yr + " (~" + pct + "%)";
  }
  ["villaPlan", "villaUse"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("change", updateVillaCalc);
  });

  renderGallery();
  const urlLang = new URLSearchParams(window.location.search).get("lang");
  applyLanguage(["fr", "ar", "en"].includes(urlLang) ? urlLang : "fr");

  document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => applyLanguage(b.dataset.lang)));
  document.querySelector(".prev-btn").addEventListener("click", () => { idx = (idx - 1 + GALLERY.length) % GALLERY.length; renderGallery(); });
  document.querySelector(".next-btn").addEventListener("click", () => { idx = (idx + 1) % GALLERY.length; renderGallery(); });

  const lightbox = document.getElementById("lightboxModal");
  mainImg.addEventListener("click", () => { document.getElementById("lightboxImg").src = mainImg.src; lightbox.classList.add("open"); });
  document.getElementById("closeLightbox").addEventListener("click", () => lightbox.classList.remove("open"));
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.classList.remove("open"); });

  const videoModal = document.getElementById("videoModal");
  const videoPlayer = document.getElementById("terrainVideoPlayer");
  document.querySelectorAll(".open-video-btn").forEach((b) => b.addEventListener("click", () => { videoModal.classList.add("open"); videoPlayer.play().catch(() => {}); }));
  document.querySelectorAll(".video-tab-btn").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll(".video-tab-btn").forEach((x) => x.classList.toggle("active", x === b));
    videoPlayer.src = b.dataset.video; videoPlayer.play().catch(() => {});
  }));
  function closeVid() { videoPlayer.pause(); videoModal.classList.remove("open"); }
  document.getElementById("closeVideo").addEventListener("click", closeVid);
  videoModal.addEventListener("click", (e) => { if (e.target === videoModal) closeVid(); });

  document.querySelectorAll(".select-prop-btn").forEach((b) => b.addEventListener("click", () => {
    document.getElementById("qualification").scrollIntoView({ behavior: "smooth" });
  }));

  document.getElementById("terrainForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const cfg = window.PORTAL_CONFIG || { WHATSAPP_NUMBER: "212699955575", WEBHOOK_URL: "" };
    const params = new URLSearchParams(window.location.search);
    const profile = document.getElementById("profile").value;
    const fin = document.getElementById("financing").value;
    const buyer = document.getElementById("buyerName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const offer = document.getElementById("offer").value.trim() || "À discuter";
    const notes = document.getElementById("notes").value.trim() || "RAS";
    const utmSource = params.get("utm_source") || "direct";

    const message = [
      "🏗️ *DEMANDE TERRAIN VILLA 300 m² — CORALIA BD MOHAMMED VI*",
      "• *Profil :* " + profile,
      "• *Paiement :* " + fin,
      "• *Nom :* " + buyer,
      "• *Téléphone :* " + phone,
      "• *Proposition / Demande :* " + offer,
      "• *Notes :* " + notes,
      utmSource !== "direct" ? ("• *Source :* " + utmSource) : ""
    ].filter(Boolean).join("\n");

    if (cfg.WEBHOOK_URL) {
      fetch(cfg.WEBHOOK_URL, {
        method: "POST", mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ page: "terrain", type: "TERRAIN_LEAD", timestamp: new Date().toISOString(), priority: fin.includes("Comptant") ? "ACQUÉREUR PRIORITAIRE A+" : "ACQUÉREUR", property: "Terrain Villa Coralia 300 m² (2 310 000 MAD)", buyer, phone, fin, offer, notes, utm_source: utmSource, summary: message })
      }).catch(() => {});
    }
    const waUrl = "https://wa.me/" + cfg.WHATSAPP_NUMBER.replace(/[^0-9]/g, "") + "?text=" + encodeURIComponent(message);
    document.getElementById("generatedText").textContent = message;
    document.getElementById("waDirectLink").href = waUrl;
    document.getElementById("resultPanel").classList.add("visible");
    window.open(waUrl, "_blank");
  });

  document.getElementById("copySummaryBtn").addEventListener("click", () => navigator.clipboard.writeText(document.getElementById("generatedText").textContent));
})();
