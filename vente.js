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
      coraliaZoneShort: "Bd Mohammed VI · 2 Terrasses · 2 Piscines (~6.55%/an)",
      duplexZoneShort: "Bd Amerchich · Garage Sous-Sol + Terrasse + Piscine (~6.78%/an)",
      saleLineLabel: "Pack Investisseur (2 Biens)",
      saleLineSub: "Marge de négociation préférentielle",
      negotiableTag: "Négociable",
      secPropsTitle: "Biens Disponibles à la Vente",
      secPropsSub: "Vendus meublés et entièrement équipés, prêts pour résidence principale ou investissement locatif immédiat.",
      coraliaBadge: "Sud Marrakech · Bd Mohammed VI",
      coraliaZone: "Agdal / Bd Mohammed VI · Résidence Coralia Les Orangers",
      coraliaTitle: "Appartement Standing 96 m² · 2 Terrasses",
      negotiable: "Prix négociable · Meublé inclus",
      coraliaRooms: "2 Chambres",
      coraliaBaths: "2 Salles de bains",
      coraliaTerrace: "2 Terrasses",
      coraliaGarage: "Garage Privé",
      coraliaPoolLabel: "2 Piscines (Adultes & Enfants)",
      poolLabel: "Piscine & Jardin",
      coraliaDesc: "Actif patrimonial sur l'un des boulevards les plus prisés de Marrakech. Fort potentiel locatif longue durée (12 000 MAD/mois, soit ~6.55% brut/an) ou saisonnier haut de gamme.",
      coraliaH1: "Résidence fermée avec 2 piscines (adultes & enfants), jardins et sécurité 24/7",
      coraliaH2: "Vendu entièrement meublé et équipé (prêt à exploiter)",
      coraliaH3: "Emplacement stratégique Agdal / Aéroport / Hôtels",
      duplexBadge: "Nord Marrakech · Palmeraie Gates",
      duplexZone: "Boulevard Amerchich · Palmeraie Gates",
      duplexTitle: "Duplex Exécutif 135 m² Double Hauteur",
      duplexRooms: "2 Chambres (Étage)",
      duplexBaths: "1 SDB + 1 WC",
      duplexLiving: "Double Salon + Terrasse",
      duplexParking: "Garage Sous-Sol",
      duplexDesc: "Duplex spacieux de 135 m² habitables (86 m² RDC + 49 m² mezzanine) + 13 m² garage sous-sol titré (148 m² au total · 674/10000 p.c., Immeuble B2) à 5–10 min de Guéliz. Potentiel locatif corporate ~1 300 $/mois (~6.78% brut/an). Finitions modernes, cuisine complète et piscine.",
      duplexH1: "Garage souterrain titré/sécurisé, terrasse & piscine",
      duplexH2: "Double salon réception + 2 chambres privatives à l'étage",
      duplexH3: "Forte valorisation à la revente (secteur Palmeraie / Guéliz)",
      btnSelect: "Demander visite / Offre",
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
      btnCopy: "Copier",
      coraliaProx1: "4 min Al Mazar / Carrefour",
      coraliaProx2: "6 min Aéroport",
      coraliaProx3: "10 min Hivernage",
      duplexProx1: "5 min Guéliz",
      duplexProx2: "8 min Sidi Ghanem",
      duplexProx3: "Accès Route de Casa",
      calcTitle: "Simulateur de Rendement Locatif",
      calcSub: "Estimez votre revenu annuel et rentabilité selon le mode d'exploitation choisi.",
      calcLblProp: "Actif sélectionné",
      calcLblStrat: "Stratégie d'exploitation",
      calcPrice: "Prix affiché (Négociable)",
      calcAnnual: "Revenu locatif annuel estimé",
      calcYield: "Rendement brut estimé",
      faqTitle: "Questions Fréquentes Acquéreurs & MRE",
      faqSub: "Sécurité juridique, achat depuis l'étranger et négociation directe.",
      faq1Q: "Les biens disposent-ils d'un Titre Foncier individuel (ANCFCC) ?",
      faq1A: "Oui, les deux biens sont titrés (Melk / Titre Foncier) et éligibles aux acheteurs marocains, MRE et investisseurs étrangers avec acte notarié.",
      faq2Q: "Comment fonctionne l'achat depuis l'étranger (MRE ou Étrangers) ?",
      faq2A: "L'acquisition peut se faire par compte en Dirhams Convertibles (garantissant le rapatriement du capital et de la plus-value) et à distance via procuration notariale ou consulaire si besoin.",
      faq3Q: "Le mobilier et l'électroménager sont-ils inclus dans le prix ?",
      faq3A: "Oui, les deux propriétés sont vendues 100% meublées et équipées, prêtes à être mises en location ou habitées dès la signature.",
      faq4Q: "Y a-t-il une marge de négociation pour l'achat des 2 biens ensemble ?",
      faq4A: "Oui, les prix (2,2M MAD et 2,3M MAD) sont négociables directement avec le propriétaire pour toute offre sérieuse ou acquisition groupée.",
      badgeBuyer: "Acheteur Qualifié",
      hintBuyer: "Les acquéreurs avec financement prêt bénéficient d'une priorité de négociation directe avec le propriétaire.",
      optInvCoralia: "Appartement Coralia (2 200 000 MAD)",
      optInvDuplex: "Duplex Palmeraie Gates (2 300 000 MAD)",
      optStratCorp: "Location Corporate Longue Durée (12 mois/an)",
      optStratHyb: "Location Saisonnière Premium (≈ 70% occupation)",
      optPropDuplex: "Duplex Palmeraie Gates (135 m² · 2 300 000 MAD)",
      optPropCoralia: "Appartement Coralia (96 m² · 2 200 000 MAD)",
      optPropPack: "Pack 2 Biens (Coralia + Palmeraie Gates)",
      optFinCash: "Achat Comptant (Fonds propres)",
      optFinPre: "Crédit Bancaire (Pré-accord)",
      optFinPend: "Crédit Bancaire (À monter)",
      optGoalInv: "Investissement Locatif (Rendement)",
      optGoalRes: "Résidence Principale / Secondaire",
      floatCall: "Appeler"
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
      coraliaZoneShort: "شارع محمد السادس · تراسان · مسبحان (~6.55% سنوياً)",
      duplexZoneShort: "شارع أمرشيش · كراج تحت أرضي + تيراس + مسبح (~6.78%)",
      saleLineLabel: "عرض المستثمر (العقارين معاً)",
      saleLineSub: "هامش تفاوض تفضيلي",
      negotiableTag: "قابل للتفاوض",
      secPropsTitle: "العقارات المعروضة للبيع",
      secPropsSub: "تباع مفروشة ومجهزة بالكامل، جاهزة للسكن العائلي أو الاستثمار الكرائي الفوري.",
      coraliaBadge: "جنوب مراكش · شارع محمد السادس",
      coraliaZone: "أكدال / شارع محمد السادس · إقامة Coralia Les Orangers",
      coraliaTitle: "شقة راقية 96 م² · تراسان (2)",
      negotiable: "سعر قابل للتفاوض · شاملة للأثاث",
      coraliaRooms: "غرفتا نوم",
      coraliaBaths: "حمامان",
      coraliaTerrace: "تراسان (2)",
      coraliaGarage: "كراج خاص",
      coraliaPoolLabel: "مسبحان (للكبار والصغار)",
      poolLabel: "مسبح وحدائق",
      coraliaDesc: "أصل عقاري في أحد أشهر شوارع مراكش. إمكانية كراء قوي طويل الأمد (12,000 درهم/شهر، أي ~6.55% سنوياً) أو كراء سياحي راقٍ.",
      coraliaH1: "إقامة مغلقة بمسبحين (للكبار والأطفال) وحدائق وحراسة 24/7",
      coraliaH2: "تباع مفروشة ومجهزة بالكامل وجاهزة للاستغلال",
      coraliaH3: "موقع استراتيجي قرب أكدال والمطار والفنادق الكبرى",
      duplexBadge: "شمال مراكش · بالميراي غيتس",
      duplexZone: "شارع أمرشيش · Palmeraie Gates",
      duplexTitle: "دوبلكس فاخر 135 م² بسقف مزدوج",
      duplexRooms: "غرفتا نوم (بالطابق العلوي)",
      duplexBaths: "حمام + مرحاض مستقل",
      duplexLiving: "صالون مزدوج + تيراس",
      duplexParking: "كراج تحت أرضي",
      duplexDesc: "دوبلكس واسع بمساحة سكنية 135 م² (86 م² طابق أرضي + 49 م² ميزانين) + موقف سيارة محفظ 13 م² (المساحة الإجمالية بالرسم العقاري 148 م² · 674/10000 أجزاء مشتركة، العمارة B2) على بعد 5–10 دقائق من جليز. عائد كرائي للشركات ~1,300 $/شهر (~6.78% سنوياً).",
      duplexH1: "كراج تحت أرضي مؤمن، تيراس، ومسبح داخل إقامة مغلقة",
      duplexH2: "صالون مزدوج للاستقبال + غرفتان مستقلتان في الطابق العلوي",
      duplexH3: "ارتفاع قوي في القيمة عند إعادة البيع (منطقة النخيل / جليز)",
      btnSelect: "طلب زيارة / تقديم عرض",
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
      btnCopy: "نسخ",
      coraliaProx1: "4 د المزار / كارفور",
      coraliaProx2: "6 د المطار",
      coraliaProx3: "10 د هيفرناج",
      duplexProx1: "5 د جليز",
      duplexProx2: "8 د سيدي غانم",
      duplexProx3: "طريق الدار البيضاء",
      calcTitle: "حاسبة العائد الاستثماري",
      calcSub: "قدّر الدخل السنوي ونسبة العائد حسب نمط الاستغلال العقاري.",
      calcLblProp: "العقار المختار",
      calcLblStrat: "استراتيجية الاستغلال",
      calcPrice: "السعر المعروض (قابل للتفاوض)",
      calcAnnual: "الدخل الكرائي السنوي المقدر",
      calcYield: "العائد الإجمالي المقدر",
      faqTitle: "الأسئلة الشائعة للمشترين ومغاربة العالم",
      faqSub: "الأمان القانوني، الشراء من الخارج، والتفاوض المباشر مع المالك.",
      faq1Q: "هل العقاران محفظان برسوم عقارية مستقلة؟",
      faq1A: "نعم، العقاران محفظان (Titre Foncier) ومتاحان للمغاربة ومغاربة العالم والأجانب عبر عقد توثيقي رسمي.",
      faq2Q: "كيف يتم الشراء من الخارج (MRE أو أجانب)؟",
      faq2A: "يمكن الشراء عبر حساب بالدرهم القابل للتحويل (يضمن قانونياً إرجاع رأس المال والأرباح للخارج)، وعن بُعد عبر وكالة رسمية عند الحاجة.",
      faq3Q: "هل الأثاث والتجهيزات مشمولة في ثمن البيع؟",
      faq3A: "نعم، العقاران يباعان مفروشين ومجهزين بالكامل، جاهزين للسكن أو للكراء من اليوم الأول.",
      faq4Q: "هل هناك مرونة في التفاوض عند شراء العقارين معاً؟",
      faq4A: "نعم، الأسعار قابلة للتفاوض المباشر مع المالك لكل عرض جاد أو شراء مزدوج.",
      badgeBuyer: "مشتري جاد ومؤهل",
      hintBuyer: "يستفيد المشترون ذوو التمويل الجاهز من أولوية الزيارة والتفاوض المباشر مع المالك.",
      optInvCoralia: "شقة كوراليا (2,200,000 درهم)",
      optInvDuplex: "دوبلكس بالميراي غيتس (2,300,000 درهم)",
      optStratCorp: "كراء الشركات طويل الأمد (12 شهراً/سنة)",
      optStratHyb: "كراء موسمي راقٍ (~70% إشغال)",
      optPropDuplex: "دوبلكس بالميراي غيتس (135 م² · 2,300,000 درهم)",
      optPropCoralia: "شقة كوراليا (96 م² · 2,200,000 درهم)",
      optPropPack: "العقاران معاً (كوراليا + بالميراي غيتس)",
      optFinCash: "شراء نقدي (تمويل ذاتي)",
      optFinPre: "قرض بنكي (موافقة مبدئية)",
      optFinPend: "قرض بنكي (قيد الإعداد)",
      optGoalInv: "استثمار عقاري (عائد كرائي)",
      optGoalRes: "سكن رئيسي أو ثانوي",
      floatCall: "اتصل الآن"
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
      coraliaZoneShort: "Bd Mohammed VI · 2 Terraces · 2 Pools (~6.55%/yr)",
      duplexZoneShort: "Bd Amerchich · Underground Garage + Terrace + Pool (~6.78%)",
      saleLineLabel: "Investor Bundle (Both)",
      saleLineSub: "Preferential negotiation margin",
      negotiableTag: "Negotiable",
      secPropsTitle: "Properties Available for Sale",
      secPropsSub: "Sold fully furnished and equipped, ready for personal residence or immediate rental income.",
      coraliaBadge: "South Marrakech · Bd Mohammed VI",
      coraliaZone: "Agdal / Bd Mohammed VI · Résidence Coralia Les Orangers",
      coraliaTitle: "Executive Apartment 96 m² · 2 Terraces",
      negotiable: "Negotiable · Furnished included",
      coraliaRooms: "2 Bedrooms",
      coraliaBaths: "2 Bathrooms",
      coraliaTerrace: "2 Terraces",
      coraliaGarage: "Private Garage",
      coraliaPoolLabel: "2 Pools (Adults & Kids)",
      poolLabel: "Pool & Gardens",
      coraliaDesc: "Prime asset on one of Marrakech's most sought-after avenues. Strong corporate rental potential (12,000 MAD/mo, ~6.55% gross yield) or luxury seasonal rental.",
      coraliaH1: "Gated residence with 2 pools (adults & kids), gardens & 24/7 security",
      coraliaH2: "Sold fully furnished & equipped (zero extra CAPEX)",
      coraliaH3: "Strategic location near Agdal, Airport & luxury resorts",
      duplexBadge: "North Marrakech · Palmeraie Gates",
      duplexZone: "Boulevard Amerchich · Palmeraie Gates",
      duplexTitle: "Executive Duplex 135 m² High Ceiling",
      duplexRooms: "2 Bedrooms (Upstairs)",
      duplexBaths: "1 Bath + 1 Guest WC",
      duplexLiving: "Double Living + Terrace",
      duplexParking: "Underground Garage",
      duplexDesc: "Spacious 135 m² living duplex (86 m² ground + 49 m² mezzanine) + 13 m² titled underground parking (148 m² total titled · 674/10,000 common shares, Bldg B2) 5–10 min from Guéliz. Corporate rental potential ~$1,300/mo (~6.78% gross yield).",
      duplexH1: "Secure underground garage, terrace & pool in a gated residence",
      duplexH2: "Double reception salon + 2 private upstairs bedrooms",
      duplexH3: "Strong capital appreciation (Palmeraie / Guéliz gateway)",
      btnSelect: "Request Visit / Offer",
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
      btnCopy: "Copy",
      coraliaProx1: "4 min Al Mazar / Carrefour",
      coraliaProx2: "6 min Airport",
      coraliaProx3: "10 min Hivernage",
      duplexProx1: "5 min Guéliz",
      duplexProx2: "8 min Sidi Ghanem",
      duplexProx3: "Casablanca Rd Access",
      calcTitle: "Rental Yield Simulator",
      calcSub: "Estimate annual rental income and gross yield based on your investment strategy.",
      calcLblProp: "Selected Asset",
      calcLblStrat: "Rental Strategy",
      calcPrice: "Asking Price (Negotiable)",
      calcAnnual: "Estimated Annual Gross Income",
      calcYield: "Estimated Gross Yield",
      faqTitle: "Buyer & International Investor FAQ",
      faqSub: "Freehold title security, remote purchase, and direct negotiation.",
      faq1Q: "Do both properties have individual Freehold Titles (Titre Foncier)?",
      faq1A: "Yes, both assets carry full ANCFCC freehold land titles and are eligible for Moroccan, MRE, and foreign buyers via notary.",
      faq2Q: "How does purchasing from abroad work for foreign buyers & MRE?",
      faq2A: "Funding via a Convertible Dirham bank account guarantees legal repatriation of capital and gains, and transactions can be completed remotely via Power of Attorney.",
      faq3Q: "Are furniture and appliances included in the sale price?",
      faq3A: "Yes, both properties are sold 100% furnished and equipped, ready for immediate rental income or personal use.",
      faq4Q: "Is there negotiation flexibility for acquiring both properties?",
      faq4A: "Yes, prices (2.2M MAD & 2.3M MAD) are negotiable directly with the owner for serious offers or dual-asset buyers.",
      badgeBuyer: "Qualified Buyer",
      hintBuyer: "Cash or pre-approved buyers receive priority direct negotiation with the owner.",
      optInvCoralia: "Coralia Apartment (2,200,000 MAD)",
      optInvDuplex: "Palmeraie Gates Duplex (2,300,000 MAD)",
      optStratCorp: "Long-Term Corporate Lease (12 mo/yr)",
      optStratHyb: "Premium Seasonal Rental (~70% occupancy)",
      optPropDuplex: "Palmeraie Gates Duplex (135 m² · 2,300,000 MAD)",
      optPropCoralia: "Coralia Apartment (96 m² · 2,200,000 MAD)",
      optPropPack: "Investor Bundle (Both Assets)",
      optFinCash: "Cash Purchase (Own Funds)",
      optFinPre: "Bank Mortgage (Pre-approved)",
      optFinPend: "Bank Mortgage (In progress)",
      optGoalInv: "Rental Investment (Yield)",
      optGoalRes: "Primary / Second Home",
      floatCall: "Call Now"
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
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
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
    document.getElementById("coraliaPriceAlt").textContent = isAr ? "≈ 205,000 € · قابل للتفاوض" : (lang === "en" ? "≈ €205,000 · Negotiable" : "≈ 205 000 € · Prix négociable");
    document.getElementById("duplexPriceAlt").textContent = isAr ? "≈ 215,000 € · قابل للتفاوض" : (lang === "en" ? "≈ €215,000 · Negotiable" : "≈ 215 000 € · Prix négociable");
    document.getElementById("summaryPriceCoralia").textContent = isAr ? "2,200,000 درهم" : "2 200 000 MAD";
    document.getElementById("summaryPriceDuplex").textContent = isAr ? "2,300,000 درهم" : "2 300 000 MAD";
    if (document.getElementById("invProp")) {
      const prop = document.getElementById("invProp").value;
      const strat = document.getElementById("invStrategy").value;
      const price = prop === "coralia" ? 2200000 : 2300000;
      const annual = prop === "coralia"
        ? (strat === "corp" ? 144000 : 192000)
        : (strat === "corp" ? 156000 : 225000);
      const unit = isAr ? " درهم" : " MAD";
      const yr = isAr ? " / سنة" : (lang === "en" ? " / yr" : " / an");
      document.getElementById("invPriceOut").textContent = price.toLocaleString("fr-FR") + unit;
      document.getElementById("invAnnualOut").textContent = annual.toLocaleString("fr-FR") + unit + yr;
      document.getElementById("invYieldOut").textContent = ((annual / price) * 100).toFixed(2) + " %" + yr;
    }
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

  function updateInvCalc() {
    const prop = document.getElementById("invProp").value;
    const strat = document.getElementById("invStrategy").value;
    const price = prop === "coralia" ? 2200000 : 2300000;
    const annual = prop === "coralia"
      ? (strat === "corp" ? 144000 : 192000)
      : (strat === "corp" ? 156000 : 225000);
    const yieldPct = ((annual / price) * 100).toFixed(2);
    const unit = currentLang === "ar" ? " درهم" : " MAD";
    const yr = currentLang === "ar" ? " / سنة" : (currentLang === "en" ? " / yr" : " / an");
    document.getElementById("invPriceOut").textContent = price.toLocaleString("fr-FR") + unit;
    document.getElementById("invAnnualOut").textContent = annual.toLocaleString("fr-FR") + unit + yr;
    document.getElementById("invYieldOut").textContent = yieldPct + " %" + yr;
  }
  ["invProp", "invStrategy"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("change", updateInvCalc);
  });
  updateInvCalc();

  document.getElementById("saleForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const cfg = getRuntimeConfig();
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get("utm_source") || "direct";
    const utmCampaign = params.get("utm_campaign") || "";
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
      "• *Notes :* " + notes,
      utmSource !== "direct" ? ("• *Source :* " + utmSource + (utmCampaign ? " / " + utmCampaign : "")) : ""
    ].filter(Boolean).join("\n");

    if (cfg.WEBHOOK_URL) {
      fetch(cfg.WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          page: "vente",
          type: "SALE_LEAD",
          timestamp: new Date().toISOString(),
          priority,
          property: prop,
          prop,
          fin,
          buyer,
          phone,
          goal,
          offer,
          notes,
          utm_source: utmSource,
          utm_campaign: utmCampaign,
          summary: message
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
