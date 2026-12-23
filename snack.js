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
      brandSub: "Gérance Libre & Restauration",
      btnCall: "Appeler : +212 666 67 81 68",
      btnPdf: "Dossier PDF",
      btnCtaTop: "Postuler / Visiter",
      eyebrow: "Gérance Libre Clé en Main · Zéro Frais de Création · Marrakech",
      heroTitle: "Reprenez le Snack ESPER FOOD en Gérance Libre — Opérationnel en 24h",
      heroSub: "Exploitez immédiatement un snack-pizzeria entièrement équipé sur une artère passante (Lotissement Al Manar, Arr. Guéliz) avec 31 m² intérieurs (21 m² RDC + 10 m² mezzanine vitrée), grande terrasse couverte sous arcades, matériel pro complet, enseigne active et autorisation existante.",
      heroBtnExplore: "Voir le matériel & local",
      heroBtnQualify: "Demander une visite gérant",
      kpi1: "Redevance / mois",
      kpi2: "21 m² RDC + 10 m² Mezz.",
      kpi3: "Clientèle & réputation",
      kpi4Val: "Clé en Main",
      kpi4: "Licence & entité actives",
      summaryTitle: "Conditions de Gérance Libre",
      sumOpt1Title: "Redevance Mensuelle",
      sumOpt1Sub: "Exploitation complète clé en main sous contrat clair",
      sumOpt2Title: "Garantie / Caution",
      sumOpt2Sub: "Caution remboursable pour matériel & fonds",
      sumOpt3Title: "Statut & Autorisation",
      sumOpt3Sub: "Tout reste sous entité & licence existantes Esper Food",
      sumOpt3Val: "Prêt 24h",
      secPropsTitle: "Visite Photo & Inventaire Complet",
      secPropsSub: "10 photos haute définition de jour et de nuit + équipement professionnel complet prêt pour ouverture immédiate.",
      snackBadge: "Lotissement Al Manar · Marrakech",
      snackZone: "Imm 3, Lotissement Al Manar · Arr. Guéliz",
      snackTitle: "Snack ESPER FOOD · Gérance Libre 31 m² + Terrasse",
      specTerrace: "Grande Terrasse",
      specLicense: "Licence Active",
      specEquip: "100% Équipé",
      specFlex: "Activité Flexible",
      snackDesc: "Emplacement commercial d'angle sous arcades face à une pharmacie et entouré d'immeubles résidentiels denses. Façade noire moderne avec enseigne lumineuse LED, grande terrasse couverte, cuisine ouverte équipée et mezzanine vitrée.",
      btnMaps: "Localisation Maps",
      btnVideo: "Vidéos du Local (2)",
      btnSelect: "Postuler en gérance",
      optsZone: "Contrat Clair · Zéro Investissement Travaux",
      optsTitle: "Avantages & Matériel Mis à Disposition",
      optDetail1: "Exploitation Immédiate : Aucun besoin d'acheter de matériel ni de monter des autorisations — la structure et la licence restent actives au nom du propriétaire.",
      optDetail2: "Conditions Claires : Redevance mensuelle de 9 000 MAD / mois + caution de garantie de 50 000 MAD.",
      optDetail3: "Activité Flexible (Snack ou Autre Commerce/Société) : Idéal restauration rapide (noté 5.0 ★ Google Maps), mais le changement d'activité est accepté si une société souhaite y installer un autre commerce, bureau, agence ou showroom.",
      equipTitle: "Matériel Professionnel Inclus :",
      eq1: "Comptoir réfrigéré Bienvenue LED, saladette inox multi-bacs, vitrine fruits & jus frais, présentoir vitré.",
      eq2: "Cuisine chaude : four à pizza électrique pro, hotte d'extraction inox, tables de préparation inox, congélateur, plaque msemen/crêpes + chariot Ftour Beldi mobile.",
      eq3: "Caisse tactile (POS), caméras de surveillance, enseigne lumineuse LED, lustre design, escalier métal + mezzanine verre, tables & chaises intérieures et terrasse complète.",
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
      funnelBadge: "Gérants, Sociétés & Commerces",
      funnelTitle: "Candidature Gérance Libre / Bail Commercial",
      funnelSub: "Gérant F&B ou société souhaitant reprendre tel quel ou changer d'activité ? Remplissez ce formulaire pour visiter ESPER FOOD (9 000 MAD/mois + 50 000 MAD garantie).",
      badgePro: "Profil Gérant Qualifié",
      hintPro: "Entretien et visite directe sur place avec inventaire complet du matériel.",
      directLines: "Ligne directe :",
      visitsLine: "Visites sur place (M. Zakaria) :",
      lblExp: "Expérience en restauration",
      lblStart: "Démarrage souhaité",
      lblName: "Nom complet",
      lblPhone: "Téléphone / WhatsApp",
      lblNotes: "Disponibilités pour visite ou parcours",
      btnSubmit: "Envoyer ma candidature sur WhatsApp",
      resReady: "Votre candidature est prête :",
      btnOpenWa: "Ouvrir WhatsApp maintenant",
      btnCopy: "Copier",
      floatCall: "Appeler",
      optExpPro: "Oui — Expérience confirmée + Garantie prête",
      optExpTeam: "Oui — Équipe complète prête à démarrer",
      optExpNew: "Société / Changement d'activité souhaité",
      optNow: "Immédiat (cette semaine)",
      optMonth: "Sous 2 à 4 semaines"
    },
    ar: {
      brandSub: "التسيير الحر والمطعمة",
      btnCall: "اتصل: 68 81 67 666 212+",
      btnPdf: "ملف PDF",
      btnCtaTop: "تقديم طلب / زيارة",
      eyebrow: "تسيير حر جاهز للاشتغال · بدون مصاريف تأسيس · مراكش",
      heroTitle: "تسلم سناك ESPER FOOD للتسيير الحر — جاهز للعمل خلال 24 ساعة",
      heroSub: "استغل فوراً سناكاً وبيتزيريا مجهزة بالكامل على شارع تجاري نشيط (تجزئة المنار، مقاطعة جليز، مراكش) بمساحة 31 م² (21 م² سفلي + 10 م² ميزانين) وتيراس مغطى كبير، وكل شيء يبقى باسم المالك ورخصته سارية المفعول.",
      heroBtnExplore: "معاينة التجهيزات والمحل",
      heroBtnQualify: "حجز زيارة للمعاينة",
      kpi1: "سومة التسيير / شهر",
      kpi2: "21 م² سفلي + 10 م² ميزانين",
      kpi3: "سمعة وتقييم 5 نجوم",
      kpi4Val: "جاهز 100%",
      kpi4: "كل شيء باسم المالك ورخصته",
      summaryTitle: "شروط التسيير الحر",
      sumOpt1Title: "سومة التسيير الشهرية",
      sumOpt1Sub: "استغلال كامل ومباشر للمشروع والتجهيزات بعقد واضح",
      sumOpt2Title: "الضمانة (Garantie)",
      sumOpt2Sub: "ضمانة لحماية المعدات والأصل التجاري",
      sumOpt3Title: "الوضعية القانونية والرخصة",
      sumOpt3Sub: "يبقى المحل والنشاط باسم المالك وبنفس الرخصة",
      sumOpt3Val: "تشغيل فوري",
      secPropsTitle: "جولة بالصور وجرد التجهيزات",
      secPropsSub: "10 صور عالية الدقة ليلاً ونهاراً مع كامل المعدات الاحترافية الجاهزة للعمل.",
      snackBadge: "تجزئة المنار · مراكش",
      snackZone: "عمارة 3، تجزئة المنار · مقاطعة جليز",
      snackTitle: "سناك ESPER FOOD · تسيير حر 31 م² + تيراس",
      specTerrace: "تيراس كبير مغطى",
      specLicense: "رخصة جاهزة",
      specEquip: "مجهز 100%",
      specFlex: "تشغيل فوري",
      snackDesc: "موقع زاوية تجاري تحت الأقواس أمام صيدلية ومحاط بإقامات سكنية كثيفة. واجهة عصرية بإضاءة LED، تيراس خارجي كبير، ومطبخ مفتوح مجهز بالكامل مع ميزانين زجاجي.",
      btnMaps: "الموقع على الخريطة",
      btnVideo: "فيديوهات المحل (2)",
      btnSelect: "طلب التسيير الحر",
      optsZone: "عقد واضح · بدون أي استثمار للتجهيز",
      optsTitle: "مميزات المشروع والتجهيزات المتوفرة",
      optDetail1: "اشتغال فوري: لا حاجة لشراء معدات أو استخراج رخص — الاسم والسجل والرخصة متوفرة وباسم المالك.",
      optDetail2: "الشروط المالية: سومة شهرية 9,000 درهم + 50,000 درهم (5 مليون سنتيم) ضمانة.",
      optDetail3: "مرونة تامة في النشاط: جاهز كسناك/بيتزيريا (تقييم 5.0 ★)، لكن إذا أرادت شركة أو مستثمر تغيير النشاط التجاري (وكالة، مكتب، صالون، مشروع آخر) فالأمر مقبول تماماً.",
      equipTitle: "أبرز التجهيزات المضمنة :",
      eq1: "كونتوار مبرد مضيء، سالاديت إينوكس، واجهة عرض الفواكه والعصائر الطازجة، وواجهة زجاجية.",
      eq2: "مطبخ ساخن: فرن بيتزا احترافي، هوت إينوكس، طاولات إينوكس، مجمد، بلاك المسمن/الكريب + عربة فطور بلدي.",
      eq3: "نظام كيس POS، كاميرات مراقبة، لافتة LED، درج معدني وميزانين زجاجي، وطاولات وكراسي كاملة للداخل والتيراس.",
      btnPdfFull: "تحميل ملف PDF",
      btnBookVisit: "حجز زيارة للمعاينة",
      videoSecTitle: "جولة فيديو حقيقية (ليلاً ونهاراً)",
      videoSecSub: "وضوح الواجهة المضيئة ليلاً وحركية الزبائن نهاراً على التراس.",
      vid1Title: "الواجهة الليلية واللافتة المضيئة (24 ثانية)",
      vid1Desc: "جاذبية المحل ليلاً ومساحة الجلوس المغطاة.",
      vid2Title: "التيراس النهاري ونشاط التقديم (10 ثوانٍ)",
      vid2Desc: "إطلالة مباشرة على الشارع وحركية المحل.",
      locTitle: "الموقع التجاري الدقيق بمراكش",
      locSub: "عمارة 3، تجزئة المنار، مقاطعة جليز — شارع تجاري نشيط.",
      btnOpenMaps: "فتح خرائط Google",
      funnelBadge: "المسيّرون والشركات والأنشطة المرنة",
      funnelTitle: "طلب التسيير الحر / تغيير النشاط وحجز زيارة",
      funnelSub: "سواء كنت مسيّراً في المطعمة أو شركة تبحث عن محل جاهز مع إمكانية تغيير النشاط: املأ النموذج للتواصل المباشر (9,000 درهم/شهر + 50,000 درهم ضمانة).",
      badgePro: "مرشح تسيير جاد",
      hintPro: "المعاينة وجرد التجهيزات متاحة فوراً بموعد مع المالك.",
      directLines: "الهاتف المباشر:",
      visitsLine: "تنسيق الزيارات الميدانية (سي زكرياء):",
      lblExp: "الخبرة في المطعمة",
      lblStart: "موعد البدء المطلوب",
      lblName: "الاسم الكامل",
      lblPhone: "الهاتف / واتساب",
      lblNotes: "أوقات الزيارة المناسبة أو تجربتك",
      btnSubmit: "إرسال الطلب عبر واتساب",
      resReady: "تم تجهيز رسالتك:",
      btnOpenWa: "فتح واتساب الآن",
      btnCopy: "نسخ",
      floatCall: "اتصل",
      optExpPro: "نعم — خبرة مؤكدة + الضمانة جاهزة",
      optExpTeam: "نعم — فريق عمل جاهز للاشتغال فوراً",
      optExpNew: "شركة / رغبة في تغيير النشاط التجاري",
      optNow: "فوري (هذا الأسبوع)",
      optMonth: "خلال أسبوعين إلى شهر"
    },
    en: {
      brandSub: "Turnkey Restaurant Management",
      btnCall: "Call: +212 666 67 81 68",
      btnPdf: "PDF Sheet",
      btnCtaTop: "Apply / Visit",
      eyebrow: "Turnkey Free Management (Gérance Libre) · Ready in 24h · Marrakech",
      heroTitle: "Operate ESPER FOOD Turnkey — Zero Setup Cost, Licensed & Equipped",
      heroSub: "Step straight into a fully fitted snack-pizzeria on a high-footfall avenue (Lotissement Al Manar, Arr. Guéliz) with 31 sqm interior (21 sqm GF + 10 sqm glass mezzanine), spacious covered arcade terrace, complete kitchen & active license.",
      heroBtnExplore: "See equipment & space",
      heroBtnQualify: "Schedule viewing",
      kpi1: "Monthly Fee",
      kpi2: "21 sqm GF + 10 sqm Mezz.",
      kpi3: "5.0 ★ Reputation",
      kpi4Val: "Turnkey",
      kpi4: "Active license included",
      summaryTitle: "Gérance Libre Terms",
      sumOpt1Title: "Monthly Management Fee",
      sumOpt1Sub: "Full operation of fitted venue & equipment",
      sumOpt2Title: "Security Deposit (Garantie)",
      sumOpt2Sub: "Refundable deposit covering equipment & goodwill",
      sumOpt3Title: "Legal Entity & License",
      sumOpt3Sub: "Operates under owner's active structure & permit",
      sumOpt3Val: "24h Launch",
      secPropsTitle: "HD Photo Tour & Equipment List",
      secPropsSub: "10 daytime & nighttime photos plus full kitchen equipment ready for immediate operation.",
      snackBadge: "Lotissement Al Manar · Marrakech",
      snackZone: "Bldg 3, Lotissement Al Manar · Guéliz District",
      snackTitle: "ESPER FOOD Snack · Gérance Libre 31 sqm + Terrace",
      specTerrace: "Large Terrace",
      specLicense: "License Active",
      specEquip: "100% Equipped",
      specFlex: "Flexible Activity",
      snackDesc: "Corner storefront under covered arcades facing a pharmacy and surrounded by dense residential apartments. Modern LED facade, open pro kitchen, indoor dining + upper glass mezzanine.",
      btnMaps: "Google Maps",
      btnVideo: "Watch Videos (2)",
      btnSelect: "Apply for Gérance",
      optsZone: "Clear Contract · Zero Build-Out Capex",
      optsTitle: "Operational Benefits & Equipment",
      optDetail1: "Immediate Operation: No build-out or licensing delays — active Esper Food entity & license stay in place.",
      optDetail2: "Transparent Terms: 9,000 MAD / month + 50,000 MAD refundable security deposit.",
      optDetail3: "Flexible Activity (F&B or Company Pivot): Rated 5.0 ★ as a turnkey snack-pizzeria, AND changing activity is welcome if a company wants to use this prime corner storefront for another business, agency, or showroom.",
      equipTitle: "Included Equipment Highlights:",
      eq1: "LED Bienvenue display counter, stainless saladette, fresh juice/fruit vitrine, cold prep station.",
      eq2: "Hot kitchen: pro electric pizza oven, stainless exhaust hood, prep tables, freezer, msemen/crepe grill + breakfast cart.",
      eq3: "POS touchscreen register, CCTV cameras, architectural LED lighting, mezzanine steel stairs with glass railing, full indoor & terrace furniture.",
      btnPdfFull: "Download PDF Sheet",
      btnBookVisit: "Book on-site viewing",
      videoSecTitle: "Live Day & Night Video Preview",
      videoSecSub: "Night LED storefront visibility and daytime terrace flow.",
      vid1Title: "Night Illuminated Storefront (24s)",
      vid1Desc: "High-impact evening signage and covered street terrace.",
      vid2Title: "Daytime Terrace & Prep Flow (10s)",
      vid2Desc: "Avenue frontage and live kitchen station view.",
      locTitle: "Exact Commercial Location",
      locSub: "Imm 3, Lotissement Al Manar, Arrondissement Guéliz — Marrakech.",
      btnOpenMaps: "Open Google Maps",
      funnelBadge: "F&B Operators & Companies",
      funnelTitle: "Management Lease / Commercial Viewing",
      funnelSub: "F&B operator or company looking to run as-is or pivot to another business activity? Apply below to tour ESPER FOOD (9,000 MAD/mo + 50,000 MAD deposit).",
      badgePro: "Qualified F&B Operator",
      hintPro: "Direct on-site viewing and equipment inventory walkthrough with the owner.",
      directLines: "Direct line:",
      visitsLine: "On-site viewings (Mr. Zakaria):",
      lblExp: "F&B Management Experience",
      lblStart: "Target Start Date",
      lblName: "Full name",
      lblPhone: "Phone / WhatsApp",
      lblNotes: "Experience & viewing availability",
      btnSubmit: "Send application via WhatsApp",
      resReady: "Your application is ready:",
      btnOpenWa: "Open WhatsApp now",
      btnCopy: "Copy",
      floatCall: "Call",
      optExpPro: "Yes — Confirmed F&B experience + deposit ready",
      optExpTeam: "Yes — Full team ready to start",
      optExpNew: "Serious new operator team",
      optNow: "Immediate (this week)",
      optMonth: "Within 2–4 weeks"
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
    document.getElementById("sumPriceRent").textContent = isAr ? "9,000 درهم/شهر" : (lang === "en" ? "9,000 MAD/mo" : "9 000 MAD/mois");
    document.getElementById("sumPriceGar").textContent = isAr ? "50,000 درهم" : "50 000 MAD";
    document.getElementById("snackPriceMain").textContent = isAr ? "9,000 درهم / شهر" : (lang === "en" ? "9,000 MAD / mo" : "9 000 MAD / mois");
    document.getElementById("snackPriceAlt").textContent = isAr ? "الضمانة : 50,000 درهم · مجهز بالكامل" : (lang === "en" ? "Deposit: 50,000 MAD · Turnkey" : "Garantie : 50 000 MAD · Tout équipé");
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
    document.getElementById("qualification").scrollIntoView({ behavior: "smooth" });
  }));

  document.getElementById("snackForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const cfg = window.PORTAL_CONFIG || { WHATSAPP_NUMBER: "212699955575", WEBHOOK_URL: "" };
    const params = new URLSearchParams(window.location.search);
    const exp = document.getElementById("experience").value;
    const startWhen = document.getElementById("startWhen").value;
    const buyer = document.getElementById("clientName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const notes = document.getElementById("notes").value.trim() || "RAS";
    const utmSource = params.get("utm_source") || "direct";

    const message = [
      "🍔 *CANDIDATURE GÉRANCE LIBRE — ESPER FOOD (9 000 MAD/mois)*",
      "• *Nom :* " + buyer,
      "• *Téléphone :* " + phone,
      "• *Expérience :* " + exp,
      "• *Démarrage :* " + startWhen,
      "• *Notes :* " + notes,
      utmSource !== "direct" ? ("• *Source :* " + utmSource) : ""
    ].filter(Boolean).join("\n");

    if (cfg.WEBHOOK_URL) {
      fetch(cfg.WEBHOOK_URL, {
        method: "POST", mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ page: "snack-gerance", type: "SNACK_GERANCE_LEAD", timestamp: new Date().toISOString(), priority: "GERANT_QUALIFIE", property: "Snack Esper Food - Gérance Libre 9 000 MAD/mois", buyer, phone, goal: exp, notes: startWhen + " | " + notes, utm_source: utmSource, summary: message })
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
