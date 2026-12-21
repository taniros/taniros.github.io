(function () {
  const GALLERY = [
    "assets/snack/facade-night.jpg",
    "assets/snack/interior-counter.jpg",
    "assets/snack/interior-stairs.jpg",
    "assets/snack/facade-day.jpg",
    "assets/snack/terrace-day.jpg",
    "assets/snack/mezzanine.jpg",
    "assets/snack/entrance-night.jpg",
    "assets/snack/saladette.jpg",
    "assets/snack/vitrine.jpg",
    "assets/snack/counter-bienvenue.jpg"
  ];

  const I18N = {
    fr: {
      brandSub: "Actifs Commerciaux & Restauration",
      btnCall: "Appeler : +212 666 67 81 68",
      btnPdf: "Dossier PDF",
      btnCtaTop: "Visiter / Offre",
      eyebrow: "Direct Propriétaire · Local Commercial Équipé + Licence · Marrakech",
      heroTitle: "Snack & Local Commercial ESPER FOOD — Clé en Main ou Changement d'Activité Libre",
      heroSub: "Local d'angle sous arcades à forte visibilité (Lotissement Al Manar, Arr. Guéliz) avec 31 m² intérieurs (21 m² RDC + 10 m² mezzanine), grande terrasse couverte, matériel professionnel complet et autorisation active. Exploitable dès demain en snack-pizzeria ou transformable selon votre activité.",
      heroBtnExplore: "Voir les 3 formules",
      heroBtnQualify: "Planifier une visite",
      kpi1: "21 m² RDC + 10 m² Mezz.",
      kpi2: "Enseigne active & visible",
      kpi3Val: "Licence OK",
      kpi3: "Autorisation & RC prêts",
      kpi4Val: "3 Formules",
      kpi4: "Achat, Location ou Gérance",
      summaryTitle: "3 Formules Flexibles (Direct Propriétaire)",
      sumOpt1Title: "1. Achat Total (Murs + Fonds + Matériel)",
      sumOpt1Sub: "Propriété complète · Tout commerce accepté",
      sumOpt2Title: "2. Location Commerciale (Toute activité)",
      sumOpt2Sub: "Changement d'activité possible · Garantie 50 000 MAD",
      sumOpt3Title: "3. Gérance Libre (Clé en main Esper Food)",
      sumOpt3Sub: "Sous enseigne & autorisation existantes · Gar. 50 000 MAD",
      secPropsTitle: "Visite Photo & Dossier d'Exploitation",
      secPropsSub: "10 photos haute définition du local de jour et de nuit + détail complet des équipements et conditions.",
      snackBadge: "Lotissement Al Manar · Marrakech",
      snackZone: "Imm 3, Lotissement Al Manar · Arr. Guéliz",
      snackTitle: "Local Commercial ESPER FOOD · 31 m² + Terrasse",
      specTerrace: "Grande Terrasse",
      specLicense: "Licence Incluse",
      specEquip: "100% Équipé",
      specFlex: "Activité Flexible",
      snackDesc: "Emplacement commercial passant sur large avenue commerçante face à une pharmacie et entouré d'immeubles résidentiels denses. Façade noire moderne avec caisson lumineux LED, grande terrasse couverte sous arcades et cuisine ouverte entièrement équipée avec mezzanine vitrée.",
      btnMaps: "Localisation Maps",
      btnVideo: "Vidéos du Local (2)",
      btnSelect: "Choisir une formule",
      optsZone: "Conditions Transparentes · Zéro Intermédiaire",
      optsTitle: "Inventaire & Formules Disponibles",
      optDetail1: "Option A — Achat Total (1 400 000 MAD / 140 Millions) : Murs du local commercial + Fonds de commerce + Tout l'équipement professionnel complet.",
      optDetail2: "Option B — Location Commerciale (11 000 MAD/mois + 50 000 MAD garantie) : Bail commercial flexible — conservez la restauration ou lancez tout autre projet (café, salon, parapharmacie, agence, pressing...).",
      optDetail3: "Option C — Gérance Libre Clé en Main (8 000 MAD/mois + 50 000 MAD garantie) : Reprise immédiate sous l'entité et autorisation existantes — démarrage en 24h sans frais de création.",
      equipTitle: "Matériel & Aménagement Inclus :",
      eq1: "Comptoir réfrigéré Bienvenue LED, saladette inox multi-bacs, vitrine fruits & jus frais, présentoir pâtisserie/frais.",
      eq2: "Cuisine chaude équipée : four à pizza électrique pro, hotte d'extraction inox, plans de travail inox, congélateur, plaque crêpes/msemen + chariot Ftour Beldi mobile.",
      eq3: "Caisse tactile (POS), vidéosurveillance, éclairage LED architectural, lustre design, escalier métal + garde-corps verre mezzanine, tables & chaises intérieures + terrasse complète.",
      btnPdfFull: "Télécharger Fiche PDF",
      btnBookVisit: "Demander visite sur place",
      videoSecTitle: "Aperçu Vidéo Réel (Jour & Nuit)",
      videoSecSub: "Visibilité de l'enseigne LED le soir et flux client en journée sur la terrasse et le comptoir.",
      vid1Title: "Façade Lumineuse & Enseigne de Nuit (24s)",
      vid1Desc: "Impact visuel nocturne de la devanture ESPER FOOD et terrasse couverte.",
      vid2Title: "Terrasse Active & Préparation Ftour/Snack (10s)",
      vid2Desc: "Vue sur la rue commerçante, tables installées et espace de préparation.",
      locTitle: "Emplacement Commercial sur Marrakech",
      locSub: "Imm 3, Lotissement Al Manar (49 Lotissement Almanar), Arrondissement Guéliz — artère passante et résidentielle dense.",
      btnOpenMaps: "Ouvrir Google Maps",
      funnelBadge: "Acquéreurs & Gérants",
      funnelTitle: "Planifier une Visite ou Choisir Votre Formule",
      funnelSub: "Sélectionnez la formule souhaitée (Achat complet, Location toute activité ou Gérance libre clé en main) pour échanger directement avec le propriétaire.",
      badgePro: "Porteur de Projet Sérieux",
      hintPro: "Visite possible sur rendez-vous. Dossier juridique et inventaire détaillé remis sur place.",
      directLines: "Ligne directe :",
      lblFormula: "Formule souhaitée",
      lblActivity: "Projet / Activité visée",
      lblName: "Nom complet / Enseigne",
      lblPhone: "Téléphone / WhatsApp",
      lblNotes: "Disponibilités pour visite ou proposition",
      btnSubmit: "Envoyer ma demande sur WhatsApp",
      resReady: "Votre demande est prête :",
      btnOpenWa: "Ouvrir WhatsApp maintenant",
      btnCopy: "Copier",
      floatCall: "Appeler",
      optBuy: "Achat Total : Murs + Fonds + Équipement (1 400 000 MAD)",
      optRent: "Location Commerciale : Toute activité (11 000 MAD/mois)",
      optGerance: "Gérance Libre Clé en Main (8 000 MAD/mois)"
    },
    ar: {
      brandSub: "المحلات التجارية والمشاريع الجاهزة",
      btnCall: "اتصل: 68 81 67 666 212+",
      btnPdf: "ملف PDF",
      btnCtaTop: "طلب زيارة / عرض",
      eyebrow: "مباشرة مع المالك · محل تجاري مجهز مع الرخصة · مراكش",
      heroTitle: "سناك ومحل تجاري ESPER FOOD — جاهز للاشتغال أو التغيير الحر للنشاط",
      heroSub: "محل تجاري ممتاز بواجهة واضحة على شارع تجاري حيوي (تجزئة المنار، مقاطعة جليز، مراكش) بمساحة إجمالية 31 م² (21 م² سفلي + 10 م² ميزانين) مع تيراس كبير مغطى وتجهيز احترافي كامل ورخصة سارية المفعول.",
      heroBtnExplore: "مقارنة الصيغ الـ 3",
      heroBtnQualify: "حجز زيارة للمحل",
      kpi1: "21 م² سفلي + 10 م² ميزانين",
      kpi2: "تقييم ممتاز وموقع نشيط",
      kpi3Val: "رخصة متوفرة",
      kpi3: "وثائق قانونية جاهزة",
      kpi4Val: "3 خيارات مرنة",
      kpi4: "بيع أو كراء أو تسيير",
      summaryTitle: "3 صيغ مرنة مباشرة مع المالك",
      sumOpt1Title: "1. البيع الكامل (العقار + الأصل التجاري + التجهيزات)",
      sumOpt1Sub: "تملّك نهائي للمحل وتجهيزاته · حرية تامة في النشاط",
      sumOpt2Title: "2. الكراء التجاري (مرونة تغيير النشاط)",
      sumOpt2Sub: "مسموح بأي نشاط تجاري آخر · ضمانة 50,000 درهم",
      sumOpt3Title: "3. التسيير الحر (كلشي باسم المالك وجاهز)",
      sumOpt3Sub: "انطلاقة فورية بالرخصة والاسم الحاليين · ضمانة 50,000 درهم",
      secPropsTitle: "جولة بالصور وتفاصيل التجهيز والشروط",
      secPropsSub: "10 صور واضحة للمحل ليلاً ونهاراً مع جرد المعدات وخيارات التعاقد.",
      snackBadge: "تجزئة المنار · مراكش",
      snackZone: "عمارة 3، تجزئة المنار · مقاطعة جليز",
      snackTitle: "محل وسناك ESPER FOOD · 31 م² + تيراس",
      specTerrace: "تيراس كبير مغطى",
      specLicense: "الرخصة متوفرة",
      specEquip: "مجهز 100%",
      specFlex: "مرونة تغيير النشاط",
      snackDesc: "موقع تجاري استراتيجي أمام صيدلية ومحاط بإقامات سكنية كثيفة وحركة يومية مستمرة. واجهة عصرية بإضاءة LED، تيراس خارجي واسع تحت الأقواس، ومطبخ مفتوح مجهز مع طابق ميزانين زجاجي أنيق.",
      btnMaps: "الموقع على الخريطة",
      btnVideo: "فيديوهات المحل (2)",
      btnSelect: "اختيار الصيغة",
      optsZone: "شروط واضحة مباشرة بدون وسيط",
      optsTitle: "الصيغ المالية والمعدات المتوفرة",
      optDetail1: "الخيار أ — البيع الكامل (1,400,000 درهم / 140 مليون): يشمل ملكية المحل + الأصل التجاري + جميع المعدات المهنية.",
      optDetail2: "الخيار ب — الكراء التجاري (11,000 درهم/شهر + 50,000 درهم ضمانة): يمكنك الاستمرار في مجال المطعمة أو تغيير النشاط إلى أي تجارة أخرى (مقهى، صالون، بارافارماسي، وكالة...).",
      optDetail3: "الخيار ج — التسيير الحر (8,000 درهم/شهر + 50,000 درهم ضمانة): اشتغال فوري تحت اسم ورخصة المحل الحالية بدون مصاريف تأسيس.",
      equipTitle: "التجهيزات والمرافق المضمنة :",
      eq1: "كونتوار مبرد مضيء، سالاديت إينوكس، واجهة عرض الفواكه والعصائر الطازجة، وواجهة زجاجية أمامية.",
      eq2: "مطبخ مجهز: فرن بيتزا احترافي، هوت إينوكس، طاولات عمل إينوكس، مجمد، بلاك المسمن/الكريب + عربة فطور بلدي.",
      eq3: "نظام كيس POS، كاميرات مراقبة، إضاءة ديكور LED، درج معدني بميزانين زجاجي، وطاولات وكراسي داخلية وخارجية كاملة.",
      btnPdfFull: "تحميل ملف PDF",
      btnBookVisit: "حجز زيارة معاينة",
      videoSecTitle: "جولة فيديو حقيقية (ليلاً ونهاراً)",
      videoSecSub: "وضوح الواجهة المضيئة ليلاً وحركية الزبائن نهاراً على التراس.",
      vid1Title: "الواجهة الليلية واللافتة المضيئة (24 ثانية)",
      vid1Desc: "جاذبية المحل ليلاً ومساحة الجلوس المغطاة.",
      vid2Title: "التيراس النهاري ونشاط التقديم (10 ثوانٍ)",
      vid2Desc: "إطلالة مباشرة على الشارع وحركية المحل.",
      locTitle: "الموقع التجاري الدقيق بمراكش",
      locSub: "عمارة 3، تجزئة المنار، مقاطعة جليز — شارع تجاري نشيط.",
      btnOpenMaps: "فتح خرائط Google",
      funnelBadge: "المشترون والمستثمرون",
      funnelTitle: "حجز زيارة أو تحديد صيغة التعاقد",
      funnelSub: "اختر الصيغة المناسبة لك (شراء كامل، كراء حر لأي نشاط، أو تسيير حر) للتواصل مباشرة مع المالك.",
      badgePro: "مستثمر / مسيّر جاد",
      hintPro: "المعاينة متاحة بموعد مباشر مع المالك والاطلاع على الرخصة والتجهيزات.",
      directLines: "الهاتف المباشر:",
      lblFormula: "الصيغة المطلوبة",
      lblActivity: "نوع النشاط المستهدف",
      lblName: "الاسم الكامل / المشروع",
      lblPhone: "الهاتف / واتساب",
      lblNotes: "أوقات الزيارة المناسبة أو العرض",
      btnSubmit: "إرسال الطلب عبر واتساب",
      resReady: "تم تجهيز رسالتك:",
      btnOpenWa: "فتح واتساب الآن",
      btnCopy: "نسخ",
      floatCall: "اتصل",
      optBuy: "بيع كامل: المحل + الأصل التجاري + التجهيزات (1,400,000 درهم)",
      optRent: "كراء تجاري: أي نشاط مسموح (11,000 درهم/شهر)",
      optGerance: "تسيير حر جاهز (8,000 درهم/شهر)"
    },
    en: {
      brandSub: "Commercial Retail & Turnkey F&B",
      btnCall: "Call: +212 666 67 81 68",
      btnPdf: "PDF Dossier",
      btnCtaTop: "Visit / Offer",
      eyebrow: "Direct Owner · Equipped Commercial Unit + License · Marrakech",
      heroTitle: "ESPER FOOD Commercial Space — Turnkey Acquisition, Lease or Management",
      heroSub: "High-visibility corner storefront under arcades in Lotissement Al Manar (Arr. Guéliz, Marrakech): 31 sqm interior (21 sqm ground + 10 sqm glass mezzanine), spacious covered terrace, full pro kitchen & active license. Continue F&B turnkey or convert to any commercial activity.",
      heroBtnExplore: "Compare 3 options",
      heroBtnQualify: "Schedule a viewing",
      kpi1: "21 sqm GF + 10 sqm Mezz.",
      kpi2: "Established storefront",
      kpi3Val: "Licensed",
      kpi3: "Active permits & RC",
      kpi4Val: "3 Options",
      kpi4: "Buy, Lease or Manage",
      summaryTitle: "3 Flexible Direct-Owner Terms",
      sumOpt1Title: "1. Full Purchase (Premises + Goodwill + Equip.)",
      sumOpt1Sub: "Freehold ownership + all equipment · Any business",
      sumOpt2Title: "2. Commercial Lease (Any Activity Welcome)",
      sumOpt2Sub: "Activity change permitted · 50,000 MAD deposit",
      sumOpt3Title: "3. Free Management (Gérance Libre)",
      sumOpt3Sub: "Operate turnkey under existing license · 50,000 MAD deposit",
      secPropsTitle: "HD Photo Tour & Commercial Package",
      secPropsSub: "10 daytime & nighttime photos plus complete equipment inventory and financial options.",
      snackBadge: "Lotissement Al Manar · Marrakech",
      snackZone: "Bldg 3, Lotissement Al Manar · Guéliz District",
      snackTitle: "ESPER FOOD Commercial Unit · 31 sqm + Terrace",
      specTerrace: "Large Terrace",
      specLicense: "License Ready",
      specEquip: "100% Equipped",
      specFlex: "Flexible Activity",
      snackDesc: "Busy residential & commercial avenue facing a pharmacy. Modern black storefront with illuminated LED signage, covered arcade seating terrace, stainless steel open kitchen and upper glass mezzanine.",
      btnMaps: "Google Maps",
      btnVideo: "Watch Videos (2)",
      btnSelect: "Choose formula",
      optsZone: "Direct Owner · Zero Brokerage Fee",
      optsTitle: "Terms & Included Equipment",
      optDetail1: "Option A — Full Sale (1,400,000 MAD): Freehold premises (Murs) + Business goodwill + Complete kitchen & dining equipment.",
      optDetail2: "Option B — Commercial Lease (11,000 MAD/mo + 50,000 MAD deposit): Flexible commercial lease allowing F&B or any retail/service conversion (café, salon, parapharmacy, office, etc.).",
      optDetail3: "Option C — Gérance Libre (8,000 MAD/mo + 50,000 MAD deposit): Immediate turnkey operation under existing license and Esper Food setup.",
      equipTitle: "Included Equipment Highlights:",
      eq1: "LED Bienvenue display counter, stainless multi-pan saladette, fresh juice/fruit vitrine, cold prep station.",
      eq2: "Hot kitchen: pro electric pizza oven, stainless exhaust hood, prep tables, freezer, msemen/crepe grill + breakfast cart.",
      eq3: "Touchscreen POS register, CCTV, architectural LED lighting, mezzanine steel staircase with glass railing, indoor & terrace seating.",
      btnPdfFull: "Download PDF Sheet",
      btnBookVisit: "Book on-site viewing",
      videoSecTitle: "Live Day & Night Video Preview",
      videoSecSub: "Night LED visibility and active daytime street terrace flow.",
      vid1Title: "Night Illuminated Storefront (24s)",
      vid1Desc: "High-impact evening signage and covered street terrace.",
      vid2Title: "Daytime Terrace & Prep Flow (10s)",
      vid2Desc: "Avenue frontage and live kitchen station view.",
      locTitle: "Exact Commercial Location",
      locSub: "Imm 3, Lotissement Al Manar, Arrondissement Guéliz — Marrakech.",
      btnOpenMaps: "Open Google Maps",
      funnelBadge: "Buyers & Operators",
      funnelTitle: "Schedule a Viewing or Request Terms",
      funnelSub: "Select Buy, Lease, or Gérance Libre to connect directly with the owner.",
      badgePro: "Verified Business Inquiry",
      hintPro: "On-site visits arranged directly with the owner including license & inventory inspection.",
      directLines: "Direct line:",
      lblFormula: "Preferred option",
      lblActivity: "Intended business activity",
      lblName: "Full name / Brand",
      lblPhone: "Phone / WhatsApp",
      lblNotes: "Preferred viewing time or questions",
      btnSubmit: "Send inquiry via WhatsApp",
      resReady: "Your message is ready:",
      btnOpenWa: "Open WhatsApp now",
      btnCopy: "Copy",
      floatCall: "Call",
      optBuy: "Full Purchase: Premises + Business + Equipment (1,400,000 MAD)",
      optRent: "Commercial Lease: Any activity (11,000 MAD/mo)",
      optGerance: "Turnkey Gérance Libre (8,000 MAD/mo)"
    }
  };

  let idx = 0;
  let currentLang = "fr";
  const mainImg = document.getElementById("snackMainImg");
  const counter = document.getElementById("snackCounter");
  const thumbsEl = document.getElementById("snackThumbs");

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
    document.getElementById("sumPriceBuy").textContent = isAr ? "1,400,000 درهم" : "1 400 000 MAD";
    document.getElementById("sumPriceRent").textContent = isAr ? "11,000 درهم/شهر" : (lang === "en" ? "11,000 MAD/mo" : "11 000 MAD/mois");
    document.getElementById("sumPriceGerance").textContent = isAr ? "8,000 درهم/شهر" : (lang === "en" ? "8,000 MAD/mo" : "8 000 MAD/mois");
    document.getElementById("snackPriceMain").textContent = isAr ? "1,400,000 درهم" : "1 400 000 MAD";
    document.getElementById("snackPriceAlt").textContent = isAr ? "أو كراء 11 ألف · تسيير 8 آلاف/شهر" : (lang === "en" ? "Or Lease 11k · Gérance 8k/mo" : "Ou Location 11k · Gérance 8k/mois");
  }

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
  const videoPlayer = document.getElementById("snackVideoPlayer");
  document.querySelectorAll(".open-video-btn").forEach((b) => b.addEventListener("click", () => { videoModal.classList.add("open"); videoPlayer.play().catch(() => {}); }));
  document.querySelectorAll(".video-tab-btn").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll(".video-tab-btn").forEach((x) => x.classList.toggle("active", x === b));
    videoPlayer.src = b.dataset.video; videoPlayer.play().catch(() => {});
  }));
  function closeVid() { videoPlayer.pause(); videoModal.classList.remove("open"); }
  document.getElementById("closeVideo").addEventListener("click", closeVid);
  videoModal.addEventListener("click", (e) => { if (e.target === videoModal) closeVid(); });

  document.querySelectorAll(".select-prop-btn").forEach((b) => b.addEventListener("click", () => {
    const sel = document.getElementById("formula");
    sel.selectedIndex = b.dataset.select === "gerance" ? 2 : 0;
    document.getElementById("qualification").scrollIntoView({ behavior: "smooth" });
  }));

  document.getElementById("snackForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const cfg = window.PORTAL_CONFIG || { WHATSAPP_NUMBER: "212699955575", WEBHOOK_URL: "" };
    const params = new URLSearchParams(window.location.search);
    const formula = document.getElementById("formula").value;
    const activity = document.getElementById("activity").value.trim();
    const buyer = document.getElementById("clientName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const notes = document.getElementById("notes").value.trim() || "RAS";
    const utmSource = params.get("utm_source") || "direct";

    const message = [
      "🍔 *DEMANDE LOCAL COMMERCIAL — ESPER FOOD*",
      "• *Formule :* " + formula,
      "• *Activité visée :* " + activity,
      "• *Nom / Contact :* " + buyer,
      "• *Téléphone :* " + phone,
      "• *Notes :* " + notes,
      utmSource !== "direct" ? ("• *Source :* " + utmSource) : ""
    ].filter(Boolean).join("\n");

    if (cfg.WEBHOOK_URL) {
      fetch(cfg.WEBHOOK_URL, {
        method: "POST", mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ page: "snack", type: "SNACK_LEAD", timestamp: new Date().toISOString(), priority: "PROJET_COMMERCIAL", property: formula, buyer, phone, goal: activity, notes, utm_source: utmSource, summary: message })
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
