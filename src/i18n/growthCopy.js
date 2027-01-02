const messages = {
  "en": [
    "Market education",
    "Explore financial markets with a clearer plan",
    "Understand the markets before making decisions",
    "Explore learning resources and request information about the next steps. Trading involves risk, including loss.",
    "Start registration",
    "Back",
    "Preview"
  ],
  "es": [
    "Educación financiera",
    "Explora los mercados con un plan más claro",
    "Comprende los mercados antes de decidir",
    "Explora recursos educativos y solicita información sobre los siguientes pasos. Operar implica riesgo de pérdidas.",
    "Iniciar registro",
    "Volver",
    "Vista previa"
  ],
  "pt-BR": [
    "Educação financeira",
    "Explore os mercados com um plano mais claro",
    "Entenda os mercados antes de decidir",
    "Explore materiais educativos e solicite informações sobre os próximos passos. Operar envolve risco de perdas.",
    "Iniciar cadastro",
    "Voltar",
    "Prévia"
  ],
  "pt-PT": [
    "Educação financeira",
    "Explore os mercados com um plano mais claro",
    "Compreenda os mercados antes de decidir",
    "Explore recursos educativos e peça informações sobre os próximos passos. Operar envolve risco de perdas.",
    "Iniciar registo",
    "Voltar",
    "Pré-visualização"
  ],
  "sr": [
    "Образовање о тржиштима",
    "Истражите тржишта уз јаснији план",
    "Разумите тржишта пре одлуке",
    "Истражите образовне ресурсе и затражите информације о следећим корацима. Трговање носи ризик од губитка.",
    "Почни регистрацију",
    "Назад",
    "Преглед"
  ],
  "el": [
    "Εκπαίδευση στις αγορές",
    "Εξερευνήστε τις αγορές με σαφέστερο σχέδιο",
    "Κατανοήστε τις αγορές πριν αποφασίσετε",
    "Εξερευνήστε εκπαιδευτικό υλικό και ζητήστε πληροφορίες για τα επόμενα βήματα. Η διαπραγμάτευση ενέχει κίνδυνο απώλειας.",
    "Έναρξη εγγραφής",
    "Πίσω",
    "Προεπισκόπηση"
  ],
  "tr": [
    "Piyasa eğitimi",
    "Piyasaları daha net bir planla keşfedin",
    "Karar vermeden önce piyasaları anlayın",
    "Eğitim kaynaklarını keşfedin ve sonraki adımlar hakkında bilgi isteyin. İşlem yapmak kayıp riski içerir.",
    "Kayda başla",
    "Geri",
    "Önizleme"
  ],
  "sq": [
    "Edukim për tregjet",
    "Eksploroni tregjet me një plan më të qartë",
    "Kuptoni tregjet para se të vendosni",
    "Eksploroni materiale mësimore dhe kërkoni informacion për hapat e ardhshëm. Tregtimi përfshin rrezik humbjeje.",
    "Fillo regjistrimin",
    "Kthehu",
    "Parapamje"
  ],
  "fr": [
    "Éducation aux marchés",
    "Explorez les marchés avec un plan plus clair",
    "Comprenez les marchés avant de décider",
    "Explorez les ressources pédagogiques et demandez des informations sur la suite. Le trading comporte un risque de perte.",
    "Commencer l’inscription",
    "Retour",
    "Aperçu"
  ],
  "ar": [
    "التثقيف بشأن الأسواق",
    "استكشف الأسواق بخطة أوضح",
    "افهم الأسواق قبل اتخاذ القرار",
    "استكشف الموارد التعليمية واطلب معلومات عن الخطوات التالية. تنطوي التداولات على مخاطر الخسارة.",
    "ابدأ التسجيل",
    "رجوع",
    "معاينة"
  ],
  "zh-Hant": [
    "市場教育",
    "以更清晰的計畫探索市場",
    "決策前先了解市場",
    "探索學習資源並詢問後續步驟。交易涉及虧損風險。",
    "開始登記",
    "返回",
    "預覽"
  ]
};

export function growthCopy(lang) {
  const [eyebrow, title, alternate, description, action, back, preview] = messages[lang] || messages.en;
  return {eyebrow, title, alternate, description, action, back, preview};
}
