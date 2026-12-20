/* ------------------------------------------------------------------
   data.js — قائمة العناصر + الترجمة.
   بدّل غير هنا، ماشي فالـ HTML.

   file:  حط المسار بحال "files/ism.pdf" (الملف كيكون ف dossier files/)
          وخليه "" حتى يكون الملف موجود → الصفحة كتعرض "قريب".

   الترجمة: كل عنصر عندو name / name_fr / name_en، desc / desc_fr / desc_en،
   date / date_fr / date_en، price / price_fr / price_en.
   إلا ما كانتش الترجمة، كترجع للعربية.
   ------------------------------------------------------------------ */
window.SITE = {
  name: "KAMAL OUADOUD",
  phone: "212666725557",          /* واتساب: +212666725557 بلا + */

  i18n: {
    ar: {
      chip: "إعلاناتي · صفحة شخصية",
      subtitle: "الملفات، التطبيقات و النتائج · كلشي فبلاصة وحدة",
      search: "قلب على ملف، تطبيق، نتيجة…",
      searchLabel: "قلب فالصفحة",
      sections: "الأقسام",
      sectionsCount: "{n} أقسام",
      send: "صيفط ليا",
      msgTitle: "صيفط ليا رسالة",
      msgPlaceholder: "كتب رسالتك هنا…",
      msgSend: "صيفط",
      addFile: "زيد صورة",
      fileRemove: "حيّد",
      hintPhoto: "الصورة ما كتتصيفطش من هنا — من بعد ما تحل واتساب، زيدها من عندو.",
      msgSent: "شكراً، توصلت برسالتك. غادي نرد عليك قريباً إنشاء الله.",
      sendSection: "صيفط ليا فهاد القسم",
      soon: "قريب",
      from: "من",
      soonTitle: "مازال ما تحمّلش",
      contact: "تواصل",
      download: "تحميل",
      empty: "ما كاين حتى نتيجة فهاد البحث. جرّب كلمة أخرى.",
      nothing: "ما كاين حتى شي حاجة دابا.",
      footer: "صفحة شخصية · الملفات كتتحمّل مباشرة بلا تسجيل",
      title: "KAMAL OUADOUD · صفحة شخصية",
      waPage: "سلام، جيت من صفحة KAMAL OUADOUD. بغيت نصيفط ليك ملف ولا طلب.",
      waSection: "سلام، جيت من صفحة KAMAL OUADOUD · قسم «{s}». بغيت نصيفط ليك ملف ولا طلب.",
      waAd: "سلام، جيت من صفحة KAMAL OUADOUD (إعلانات). بغيت نسول على: {s}"
    },
    fr: {
      chip: "Ma page · annonces",
      subtitle: "Documents, applications et résultats · tout au même endroit",
      search: "Chercher un fichier, une app…",
      searchLabel: "Rechercher dans la page",
      sections: "Sections",
      sectionsCount: "{n} sections",
      send: "Envoyer",
      msgTitle: "Envoyez-moi un message",
      msgPlaceholder: "Écrivez votre message…",
      msgSend: "Envoyer",
      addFile: "Ajouter une photo",
      fileRemove: "Retirer",
      hintPhoto: "La photo ne part pas d'ici — une fois WhatsApp ouvert, ajoutez-la là-bas.",
      msgSent: "Merci, votre message m'est bien parvenu. Je vous réponds dès que possible.",
      sendSection: "Envoyer dans cette section",
      soon: "Bientôt",
      from: "dès",
      soonTitle: "Pas encore disponible",
      contact: "Contact",
      download: "Télécharger",
      empty: "Aucun résultat pour cette recherche. Essayez un autre mot.",
      nothing: "Rien pour le moment.",
      footer: "Page personnelle · les fichiers se téléchargent directement, sans inscription",
      title: "KAMAL OUADOUD · page personnelle",
      waPage: "Bonjour, je viens de la page KAMAL OUADOUD. Je voudrais vous envoyer un fichier ou une demande.",
      waSection: "Bonjour, je viens de la page KAMAL OUADOUD · section « {s} ». Je voudrais vous envoyer un fichier ou une demande.",
      waAd: "Bonjour, je viens de la page KAMAL OUADOUD (annonces). Je voudrais me renseigner sur : {s}"
    },
    en: {
      chip: "My page · ads",
      subtitle: "Files, apps and results · all in one place",
      search: "Search a file, an app…",
      searchLabel: "Search the page",
      sections: "Sections",
      sectionsCount: "{n} sections",
      send: "Send me",
      msgTitle: "Send me a message",
      msgPlaceholder: "Write your message…",
      msgSend: "Send",
      addFile: "Add a photo",
      fileRemove: "Remove",
      hintPhoto: "The photo is not sent from here — once WhatsApp opens, attach it there.",
      msgSent: "Thanks, your message reached me. I will reply as soon as I can.",
      sendSection: "Send in this section",
      soon: "Soon",
      from: "from",
      soonTitle: "Not available yet",
      contact: "Contact",
      download: "Download",
      empty: "No result for this search. Try another word.",
      nothing: "Nothing here yet.",
      footer: "Personal page · files download directly, no sign-up",
      title: "KAMAL OUADOUD · personal page",
      waPage: "Hello, I came from the KAMAL OUADOUD page. I would like to send you a file or a request.",
      waSection: "Hello, I came from the KAMAL OUADOUD page · section « {s} ». I would like to send you a file or a request.",
      waAd: "Hello, I came from the KAMAL OUADOUD page (ads). I would like to ask about: {s}"
    }
  },

  sections: [
    {
      id: "docs",
      title: "وثائق وأوراق للتحميل",
      title_fr: "Documents et formulaires",
      title_en: "Documents and forms",
      unit: "ملفات", unit_fr: "fichiers", unit_en: "files", unit_one: "ملف", unit_one_fr: "fichier", unit_one_en: "file",
      items: [
        { name: "نموذج فقدان البادج", name_fr: "Oubli de badge", name_en: "Badge loss form",
          type: "DOCX", size: "1.1 MB", date: "دجنبر 2026", date_fr: "déc. 2026", date_en: "Dec 2026", file: "files/oublie-de-badge.docx" },
        { name: "تأكيد الحضور — المداومة S+1 2026", name_fr: "Confirmation de présence — Astreinte S+1 2026", name_en: "Attendance confirmation — On-call S+1 2026",
          type: "PNG", size: "424 KB", date: "دجنبر 2026", date_fr: "déc. 2026", date_en: "Dec 2026", file: "files/confirmation-presence-astreinte.png" },
        { name: "تخطيط العطل 2026 — المحطة الطرفية", name_fr: "Planning des congés 2026 — Station Terminale", name_en: "Leave plan 2026 — Terminal Station",
          type: "PNG", size: "118 KB", date: "دجنبر 2026", date_fr: "déc. 2026", date_en: "Dec 2026", file: "files/planning-conges-2026.png" },
        { name: "التسجيل والاختيار التربوي — السنة الأولى إعدادي", name_fr: "Inscriptions et choix pédagogiques — 1ère année collège (1AC)", name_en: "Enrolment and course choices — 1st year middle school (1AC)",
          type: "PNG", size: "1.0 MB", date: "دجنبر 2026", date_fr: "déc. 2026", date_en: "Dec 2026", file: "files/inscriptions-1ac.png" },
        { name: "تخطيط العطل — دجنبر 2025", name_fr: "Planning des congés — Décembre 2025", name_en: "Leave plan — December 2025",
          type: "PNG", size: "360 KB", date: "دجنبر 2025", date_fr: "déc. 2025", date_en: "Dec 2025", file: "files/planning-conges-decembre-2025.png" },
        { name: "مبرر الغياب / فقدان البادج", name_fr: "Justification d'absence / oubli de badge", name_en: "Absence justification / badge loss",
          type: "PNG", size: "365 KB", date: "دجنبر 2026", date_fr: "déc. 2026", date_en: "Dec 2026", file: "files/justification-absence-badge.png" },
        { name: "تبرير الساعات الإضافية المنجزة", name_fr: "Justification des heures supplémentaires", name_en: "Overtime justification",
          type: "XLSX", size: "30 KB", date: "دجنبر 2026", date_fr: "déc. 2026", date_en: "Dec 2026", file: "files/justification-heures-supplementaires.xlsx" },
        { name: "بيان انطلاقات العطل — TAMCA", name_fr: "État des départs en congé — TAMCA", name_en: "Leave departures — TAMCA",
          type: "XLS", size: "34 KB", date: "دجنبر 2026", date_fr: "déc. 2026", date_en: "Dec 2026", file: "files/depart-en-conge-tamca.xls" },
        { name: "بيان انطلاقات العطل — OE", name_fr: "État des départs en congé — OE", name_en: "Leave departures — OE",
          type: "XLSX", size: "32 KB", date: "دجنبر 2026", date_fr: "déc. 2026", date_en: "Dec 2026", file: "files/depart-en-conge-oe.xlsx" },
        { name: "طلب شهادة العمل / الأجرة", name_fr: "Demande d'attestation de travail / salaire", name_en: "Work / salary certificate request",
          type: "DOCX", size: "52 KB", date: "دجنبر 2026", date_fr: "déc. 2026", date_en: "Dec 2026", file: "files/demande-attestation-travail-salaire.docx" },
        { name: "بطاقة الحركة / تغيير المنصب", name_fr: "Bulletin de mouvement / changement de poste", name_en: "Movement / job change slip",
          type: "DOCX", size: "57 KB", date: "دجنبر 2026", date_fr: "déc. 2026", date_en: "Dec 2026", file: "files/bulletin-mouvement-changement-poste.docx" }
      ]
    },
    {
      id: "apps",
      title: "تطبيقات للتحميل",
      title_fr: "Applications à télécharger",
      title_en: "Apps to download",
      unit: "تطبيقات", unit_fr: "applications", unit_en: "apps", unit_one: "تطبيق", unit_one_fr: "application", unit_one_en: "app",
      items: [
        { name: "Collaborateur Application", name_fr: "Collaborateur Application", name_en: "Collaborateur Application",
          type: "APK", size: "577 KB", date: "دجنبر 2026", date_fr: "déc. 2026", date_en: "Dec 2026", file: "files/gestion-collaborateur.apk" },
        { name: "الدليل الكامل — من الألف إلى الياء", name_fr: "Guide complet — de A à Z", name_en: "Full guide — A to Z",
          type: "MP4", size: "11.9 MB", date: "دجنبر 2026", date_fr: "déc. 2026", date_en: "Dec 2026", file: "files/guide-1.mp4" },
        { name: "الأدوار والسيرفر", name_fr: "Les rôles et le serveur local", name_en: "Roles and the local server",
          type: "MP4", size: "3.6 MB", date: "دجنبر 2026", date_fr: "déc. 2026", date_en: "Dec 2026", file: "files/guide-2.mp4" }
      ]
    },
    {
      id: "results",
      title: "نتائج",
      title_fr: "Résultats",
      title_en: "Results",
      unit: "نتائج", unit_fr: "résultats", unit_en: "results", unit_one: "نتيجة", unit_one_fr: "résultat", unit_one_en: "result",
      items: [
      ]
    },
    {
      id: "ads",
      title: "إعلانات",
      title_fr: "Annonces",
      title_en: "Ads",
      unit: "إعلانات", unit_fr: "annonces", unit_en: "ads", unit_one: "إعلان", unit_one_fr: "annonce", unit_one_en: "ad",
      items: [
      ]
    }
  ]
};
