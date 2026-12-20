(function () {
  const GALLERIES = {
    coralia: [
      "assets/coralia/pool-residence.jpg",
      "assets/coralia/pool-orangers-1.jpg",
      "assets/coralia/residence-gardens.jpg",
      "assets/coralia/terrace.jpg",
      "assets/coralia/living-terrace.jpg",
      "assets/coralia/living-double.jpg",
      "assets/coralia/living-yellow.jpg",
      "assets/coralia/kitchen.jpg",
      "assets/coralia/bedroom-master.jpg",
      "assets/coralia/bedroom-guest.jpg",
      "assets/coralia/bathroom.jpg",
      "assets/coralia/bathroom-2.jpg",
      "assets/coralia/living-salon-2.jpg",
      "assets/coralia/living-tv-2.jpg",
      "assets/coralia/living-tv.jpg",
      "assets/coralia/hallway.jpg"
    ],
    duplex: [
      "assets/duplex/living-mezzanine.jpg",
      "assets/duplex/pool-evening.jpg",
      "assets/duplex/pool-residence.jpg",
      "assets/duplex/terrace-garden.jpg",
      "assets/duplex/kitchen-wide.jpg",
      "assets/duplex/bedroom-pool-view.jpg",
      "assets/duplex/bedroom-suite.jpg",
      "assets/duplex/bedroom-suite-2.jpg",
      "assets/duplex/bedroom-3beds.jpg",
      "assets/duplex/bathroom.jpg",
      "assets/duplex/living-modern.jpg",
      "assets/duplex/salon-marocain.jpg",
      "assets/duplex/dining.jpg"
    ]
  };

  const I18N = {
    fr: {
      brandSub: "Acquisition & Investissement Immobilier",
      btnCall: "Appeler : +212 666 67 81 68",
      btnPdf: "Dossier Vente PDF",
      btnCtaTop: "Faire une offre / Visiter",
      eyebrow: "Vente Directe · Biens Titrés & Meublés · Marrakech",
      heroTitle: "Deux Actifs Immobiliers Clé en Main à Fort Rendement à Marrakech",
      heroSub: "Acquérez un bien prêt à habiter ou à louer immédiatement sur les deux axes les plus demandés de Marrakech : Boulevard Mohammed VI (Sud) et Palmeraie Gates / Bd Amerchich (Nord). Prix négociables.",
      heroBtnExplore: "Comparer les 2 biens",
      heroBtnQualify: "Demander visite / Négocier",
      kpi1: "Rendement brut estimé",
      kpi2Val: "Vente Directe",
      kpi2: "Biens meublés inclus",
      kpi3Val: "Négociable",
      kpi3: "Conditions acheteur sérieux",
      kpi4Val: "Titre Foncier",
      kpi4: "Transaction sécurisée",
      summaryTitle: "Synthèse Prix & Rentabilité",
      coraliaZoneShort: "Bd Mohammed VI · ~6.55% brut/an (12k/m)",
      duplexZoneShort: "Bd Amerchich · Garage Sous-Sol + Terrasse + Piscine (~6.78%/an)",
      saleLineLabel: "Pack Investisseur (2 Biens)",
      saleLineSub: "Marge de négociation préférentielle",
      negotiableTag: "Négociable",
      secPropsTitle: "Biens Disponibles à la Vente",
      secPropsSub: "Vendus meublés et entièrement équipés, prêts pour résidence principale ou investissement locatif immédiat.",
      coraliaBadge: "Sud Marrakech · Bd Mohammed VI",
      coraliaZone: "Agdal / Bd Mohammed VI · Résidence Coralia Les Orangers",
      coraliaTitle: "Appartement Standing 96 m² + Terrasse",
      negotiable: "Prix négociable · Meublé inclus",
      coraliaRooms: "2 Chambres",
      coraliaBaths: "2 Salles de bains",
      coraliaTerrace: "Grande Terrasse",
      coraliaGarage: "Garage Privé",
      poolLabel: "Piscine & Jardin",
      coraliaDesc: "Actif patrimonial sur l'un des boulevards les plus prisés de Marrakech. Fort potentiel locatif longue durée (12 000 MAD/mois, soit ~6.55% brut/an) ou saisonnier haut de gamme.",
      coraliaH1: "Résidence fermée avec piscine, jardins et gardiennage 24/7",
      coraliaH2: "Vendu entièrement meublé et équipé (prêt à exploiter)",
      coraliaH3: "Emplacement stratégique Agdal / Aéroport / Hôtels",
      duplexBadge: "Nord Marrakech · Palmeraie Gates",
      duplexZone: "Boulevard Amerchich · Palmeraie Gates",
      duplexTitle: "Duplex Exécutif 130 m² Double Hauteur",
      duplexRooms: "2 Chambres (Étage)",
      duplexBaths: "1 SDB + 1 WC",
      duplexLiving: "Double Salon + Terrasse",
      duplexParking: "Garage Sous-Sol",
      duplexDesc: "Duplex spacieux de 130 m² avec terrasse à 5–10 min de Guéliz. Potentiel locatif corporate ~1 300 $/mois (~6.78% brut/an). Finitions modernes, cuisine complète, piscine et garage sous-sol inclus.",
      duplexH1: "Garage souterrain titré/sécurisé, terrasse & piscine",
      duplexH2: "Double salon réception + 2 chambres privatives à l'étage",
      duplexH3: "Forte valorisation à la revente (secteur Palmeraie / Guéliz)",
      btnSelect: "Demander visite / Offre",
      btnMaps: "Localisation Maps",
      btnVideo: "Visite Vidéo (2)",
      vidDuplex: "Visite Intérieure Duplex (50s)",
      vidPool: "Piscine & Résidence (13s)",
      locTitle: "Localisation Exacte sur Marrakech",
      locSub: "Axe Sud (Bd Mohammed VI / Agdal) et Axe Nord (Palmeraie Gates / Bd Amerchich).",
      btnOpenMaps: "Ouvrir Google Maps",
      directLines: "Ligne directe :",
      funnelBadge: "Acquéreurs & Investisseurs",
      funnelTitle: "Planifier une Visite ou Soumettre une Offre",
      funnelSub: "Précisez votre projet (achat comptant, financement ou acquisition des 2 biens) pour recevoir le dossier complet et convenir d'une visite privée.",
      lblProperty: "Bien souhaité",
      lblFinancing: "Mode de financement",
      lblBuyer: "Nom complet / Société d'investissement",
      lblPhone: "Téléphone / WhatsApp",
      lblGoal: "Objectif d'achat",
      lblOffer: "Budget / Proposition (optionnel)",
      lblNotes: "Disponibilités pour visite ou questions",
      btnSubmit: "Envoyer ma demande d'acquisition sur WhatsApp",
      resReady: "Votre fiche acquéreur est prête :",
      btnOpenWa: "Ouvrir WhatsApp maintenant",
      btnCopy: "Copier"
    },
    ar: {
      brandSub: "فرص الشراء والاستثمار العقاري",
      btnCall: "اتصل: 68 81 67 666 212+",
      btnPdf: "ملف البيع PDF",
      btnCtaTop: "تقديم عرض / زيارة",
      eyebrow: "بيع مباشر · عقارات محفظة ومفروشة · مراكش",
      heroTitle: "عقاران جاهزان بعائد استثماري قوي في أرقى محاور مراكش",
      heroSub: "امتلك شقة أو دوبلكس جاهزاً للسكن أو الكراء الفوري في شارع محمد السادس (الجنوب) أو بالميراي غيتس / شارع أمرشيش (الشمال). الأسعار قابلة للتفاوض.",
      heroBtnExplore: "مقارنة العقارين",
      heroBtnQualify: "طلب زيارة / تفاوض",
      kpi1: "العائد الإجمالي المقدر",
      kpi2Val: "بيع مباشر",
      kpi2: "شامل للأثاث والتجهيز",
      kpi3Val: "قابل للتفاوض",
      kpi3: "مرونة مع المشتري الجاد",
      kpi4Val: "رسم عقاري",
      kpi4: "صفقة قانونية آمنة",
      summaryTitle: "ملخص الأسعار والمردودية",
      coraliaZoneShort: "شارع محمد السادس · عائد ~6.55% سنوياً",
      duplexZoneShort: "شارع أمرشيش · كراج تحت أرضي + تيراس + مسبح (~6.78%)",
      saleLineLabel: "عرض المستثمر (العقارين معاً)",
      saleLineSub: "هامش تفاوض تفضيلي",
      negotiableTag: "قابل للتفاوض",
      secPropsTitle: "العقارات المعروضة للبيع",
      secPropsSub: "تباع مفروشة ومجهزة بالكامل، جاهزة للسكن العائلي أو الاستثمار الكرائي الفوري.",
      coraliaBadge: "جنوب مراكش · شارع محمد السادس",
      coraliaZone: "أكدال / شارع محمد السادس · إقامة Coralia Les Orangers",
      coraliaTitle: "شقة راقية 96 م² + تراس كبير",
      negotiable: "سعر قابل للتفاوض · شاملة للأثاث",
      coraliaRooms: "غرفتا نوم",
      coraliaBaths: "حمامان",
      coraliaTerrace: "تراس كبير",
      coraliaGarage: "كراج خاص",
      poolLabel: "مسبح وحدائق",
      coraliaDesc: "أصل عقاري في أحد أشهر شوارع مراكش. إمكانية كراء قوي طويل الأمد (12,000 درهم/شهر، أي ~6.55% سنوياً) أو كراء سياحي راقٍ.",
      coraliaH1: "إقامة مغلقة بمسبح وحدائق وحراسة 24/7",
      coraliaH2: "تباع مفروشة ومجهزة بالكامل وجاهزة للاستغلال",
      coraliaH3: "موقع استراتيجي قرب أكدال والمطار والفنادق الكبرى",
      duplexBadge: "شمال مراكش · بالميراي غيتس",
      duplexZone: "شارع أمرشيش · Palmeraie Gates",
      duplexTitle: "دوبلكس فاخر 130 م² بسقف مزدوج",
      duplexRooms: "غرفتا نوم (بالطابق العلوي)",
      duplexBaths: "حمام + مرحاض مستقل",
      duplexLiving: "صالون مزدوج + تيراس",
      duplexParking: "كراج تحت أرضي",
      duplexDesc: "دوبلكس واسع بمساحة 130 م² مع تيراس على بعد 5–10 دقائق من جليز. عائد كرائي للشركات يقدر بـ 1,300 $/شهر (~6.78% سنوياً) مع مسبح وكراج تحت أرضي.",
      duplexH1: "كراج تحت أرضي مؤمن، تيراس، ومسبح داخل إقامة مغلقة",
      duplexH2: "صالون مزدوج للاستقبال + غرفتان مستقلتان في الطابق العلوي",
      duplexH3: "ارتفاع قوي في القيمة عند إعادة البيع (منطقة النخيل / جليز)",
      btnSelect: "طلب زيارة / تقديم عرض",
      btnMaps: "الموقع على الخريطة",
      btnVideo: "جولة فيديو (2)",
      vidDuplex: "جولة داخل الدوبلكس (50 ثانية)",
      vidPool: "المسبح والإقامة (13 ثانية)",
      locTitle: "الموقع الجغرافي الدقيق بمراكش",
      locSub: "المحور الجنوبي (شارع محمد السادس / أكدال) والمحور الشمالي (بالميراي غيتس / شارع أمرشيش).",
      btnOpenMaps: "فتح خرائط Google",
      directLines: "الهاتف المباشر:",
      funnelBadge: "المشترون والمستثمرون",
      funnelTitle: "حجز زيارة خاصة أو تقديم عرض شراء",
      funnelSub: "حدد طريقة التمويل والعقار المطلوب للحصول على الملف الكامل وتنسيق موعد زيارة مباشر مع المالك.",
      lblProperty: "العقار المطلوب",
      lblFinancing: "طريقة التمويل",
      lblBuyer: "الاسم الكامل أو شركة الاستثمار",
      lblPhone: "رقم الهاتف / واتساب",
      lblGoal: "هدف الشراء",
      lblOffer: "الميزانية / العرض المقترح (اختياري)",
      lblNotes: "الأوقات المناسبة للزيارة أو استفساراتك",
      btnSubmit: "إرسال طلب الشراء عبر واتساب",
      resReady: "بطاقة طلب الشراء جاهزة:",
      btnOpenWa: "فتح واتساب الآن",
      btnCopy: "نسخ"
    },
    en: {
      brandSub: "Real Estate Acquisition & Investment",
      btnCall: "Call: +212 666 67 81 68",
      btnPdf: "Sales Brochure PDF",
      btnCtaTop: "Make an Offer / Visit",
      eyebrow: "Direct Sale · Titled & Furnished Assets · Marrakech",
      heroTitle: "Two Turnkey High-Yield Residential Assets in Marrakech",
      heroSub: "Acquire ready-to-live or ready-to-rent properties on Marrakech's prime corridors: Boulevard Mohammed VI (South) and Palmeraie Gates / Bd Amerchich (North). Negotiable pricing.",
      heroBtnExplore: "Compare Properties",
      heroBtnQualify: "Schedule Visit / Negotiate",
      kpi1: "Est. Gross Rental Yield",
      kpi2Val: "Direct Sale",
      kpi2: "Sold fully furnished",
      kpi3Val: "Negotiable",
      kpi3: "Flexible for serious buyers",
      kpi4Val: "Freehold Title",
      kpi4: "Secure notarized sale",
      summaryTitle: "Pricing & Yield Snapshot",
      coraliaZoneShort: "Bd Mohammed VI · ~6.55% gross/yr (12k/m)",
      duplexZoneShort: "Bd Amerchich · Underground Garage + Terrace + Pool (~6.78%)",
      saleLineLabel: "Investor Bundle (Both)",
      saleLineSub: "Preferential negotiation margin",
      negotiableTag: "Negotiable",
      secPropsTitle: "Properties Available for Sale",
      secPropsSub: "Sold fully furnished and equipped, ready for personal residence or immediate rental income.",
      coraliaBadge: "South Marrakech · Bd Mohammed VI",
      coraliaZone: "Agdal / Bd Mohammed VI · Résidence Coralia Les Orangers",
      coraliaTitle: "Executive Apartment 96 m² + Terrace",
      negotiable: "Negotiable · Furnished included",
      coraliaRooms: "2 Bedrooms",
      coraliaBaths: "2 Bathrooms",
      coraliaTerrace: "Large Terrace",
      coraliaGarage: "Private Garage",
      poolLabel: "Pool & Gardens",
      coraliaDesc: "Prime asset on one of Marrakech's most sought-after avenues. Strong corporate rental potential (12,000 MAD/mo, ~6.55% gross yield) or luxury seasonal rental.",
      coraliaH1: "Gated residence with swimming pool, gardens & 24/7 security",
      coraliaH2: "Sold fully furnished & equipped (zero extra CAPEX)",
      coraliaH3: "Strategic location near Agdal, Airport & luxury resorts",
      duplexBadge: "North Marrakech · Palmeraie Gates",
      duplexZone: "Boulevard Amerchich · Palmeraie Gates",
      duplexTitle: "Executive Duplex 130 m² High Ceiling",
      duplexRooms: "2 Bedrooms (Upstairs)",
      duplexBaths: "1 Bath + 1 Guest WC",
      duplexLiving: "Double Living + Terrace",
      duplexParking: "Underground Garage",
      duplexDesc: "Spacious 130 m² duplex with terrace 5–10 min from Guéliz. Corporate rental potential ~$1,300/mo (~6.78% gross yield). Modern finishings, full kitchen, pool & underground garage.",
      duplexH1: "Secure underground garage, terrace & pool in a gated residence",
      duplexH2: "Double reception salon + 2 private upstairs bedrooms",
      duplexH3: "Strong capital appreciation (Palmeraie / Guéliz gateway)",
      btnSelect: "Request Visit / Offer",
      btnMaps: "Google Maps",
      btnVideo: "Video Tour (2)",
      vidDuplex: "Duplex Interior Tour (50s)",
      vidPool: "Pool & Residence (13s)",
      locTitle: "Exact Locations in Marrakech",
      locSub: "South Corridor (Bd Mohammed VI / Agdal) & North Corridor (Palmeraie Gates / Bd Amerchich).",
      btnOpenMaps: "Open Google Maps",
      directLines: "Direct call:",
      funnelBadge: "Buyers & Investors",
      funnelTitle: "Schedule a Private Viewing or Submit an Offer",
      funnelSub: "Share your financing profile and target property to receive the full asset dossier and arrange a direct viewing.",
      lblProperty: "Selected Property",
      lblFinancing: "Financing Method",
      lblBuyer: "Full Name / Investment Entity",
      lblPhone: "Phone / WhatsApp",
      lblGoal: "Acquisition Purpose",
      lblOffer: "Target Budget / Offer (optional)",
      lblNotes: "Viewing availability or questions",
      btnSubmit: "Send Acquisition Request on WhatsApp",
      resReady: "Your buyer dossier is ready:",
      btnOpenWa: "Open WhatsApp Now",
      btnCopy: "Copy"
    }
  };

  let currentLang = "fr";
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

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.body.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === lang);
    });
    const isAr = lang === "ar";
    document.getElementById("coraliaPriceMain").textContent = isAr ? "2,200,000 درهم" : "2 200 000 MAD";
    document.getElementById("duplexPriceMain").textContent = isAr ? "2,300,000 درهم" : "2 300 000 MAD";
    document.getElementById("summaryPriceCoralia").textContent = isAr ? "2,200,000 درهم" : "2 200 000 MAD";
    document.getElementById("summaryPriceDuplex").textContent = isAr ? "2,300,000 درهم" : "2 300 000 MAD";
  }

  renderGallery("coralia");
  renderGallery("duplex");
  const urlLang = new URLSearchParams(window.location.search).get("lang");
  applyLanguage(["fr", "ar", "en"].includes(urlLang) ? urlLang : "fr");

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });
  document.querySelectorAll(".prev-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = btn.dataset.prop;
      indices[p] = (indices[p] - 1 + GALLERIES[p].length) % GALLERIES[p].length;
      renderGallery(p);
    });
  });
  document.querySelectorAll(".next-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = btn.dataset.prop;
      indices[p] = (indices[p] + 1) % GALLERIES[p].length;
      renderGallery(p);
    });
  });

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

  document.querySelectorAll(".select-prop-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sel = document.getElementById("property");
      sel.selectedIndex = btn.dataset.select === "coralia" ? 1 : 0;
      document.getElementById("qualification").scrollIntoView({ behavior: "smooth" });
    });
  });

  document.getElementById("saleForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const cfg = getRuntimeConfig();
    const prop = document.getElementById("property").value;
    const fin = document.getElementById("financing").value;
    const buyer = document.getElementById("buyerName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const goal = document.getElementById("goal").value;
    const offer = document.getElementById("offerPrice").value.trim() || "À discuter après visite";
    const notes = document.getElementById("notes").value.trim() || "RAS";
    const priority = fin.includes("Comptant") || fin.includes("Pré-accord") ? "ACQUÉREUR PRIORITAIRE A+" : "ACQUÉREUR";

    const message = [
      "🏛️ *DEMANDE D'ACQUISITION (" + priority + ")*",
      "• *Bien :* " + prop,
      "• *Acheteur :* " + buyer,
      "• *Téléphone :* " + phone,
      "• *Financement :* " + fin,
      "• *Objectif :* " + goal,
      "• *Proposition / Budget :* " + offer,
      "• *Notes :* " + notes
    ].join("\n");

    if (cfg.WEBHOOK_URL) {
      fetch(cfg.WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "SALE_LEAD",
          timestamp: new Date().toISOString(),
          priority, prop, fin, buyer, phone, goal, offer, notes
        })
      }).catch(() => {});
    }

    const cleanWa = cfg.WHATSAPP_NUMBER.replace(/[^0-9]/g, "");
    const waUrl = "https://wa.me/" + cleanWa + "?text=" + encodeURIComponent(message);

    document.getElementById("generatedText").textContent = message;
    document.getElementById("waDirectLink").href = waUrl;
    document.getElementById("resultPanel").classList.add("visible");
    document.getElementById("setupNotice").style.display = cleanWa === "212600000000" ? "block" : "none";

    if (cleanWa !== "212600000000") window.open(waUrl, "_blank");
  });

  document.getElementById("copySummaryBtn").addEventListener("click", () => {
    navigator.clipboard.writeText(document.getElementById("generatedText").textContent);
  });

  const setupModal = document.getElementById("setupModal");
  function openSetup() {
    const cfg = getRuntimeConfig();
    document.getElementById("cfgWa").value = cfg.WHATSAPP_NUMBER;
    document.getElementById("cfgWebhook").value = cfg.WEBHOOK_URL;
    setupModal.classList.add("open");
  }
  if (new URLSearchParams(window.location.search).get("setup") === "1") openSetup();
  document.getElementById("openSetupLink").addEventListener("click", (e) => { e.preventDefault(); openSetup(); });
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
