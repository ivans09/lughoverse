// LUGHOVERSE - Data Misi Tata Bahasa, Papan I’rab & aktivitas lainnya

const GRAMMAR_MISSIONS = [
  {
    id: 1, level: "MTs", title: "Misi: Pagi di Sekolah",
    tokens: [
      { t: "ذَهَبَ" },
      { t: "الطَّالِبَ", fix: "الطَّالِبُ", why: "فاعل sehingga مرفوع" },
      { t: "إِلَى" },
      { t: "الْمَدْرَسَةُ", fix: "الْمَدْرَسَةِ", why: "majrur karena didahului huruf jar «إِلَى»" },
      { t: "وَقَرَأَ" },
      { t: "الْكِتَابُ", fix: "الْكِتَابَ", why: "مفعول به sehingga منصوب" },
      { t: "." }
    ]
  },
  {
    id: 2, level: "MA", max: 4, title: "Misi: Di Dalam Kelas",
    tokens: [
      { t: "الْمُعَلِّمُ" },
      { t: "يَشْرَحُ" },
      { t: "الدَّرْسُ", fix: "الدَّرْسَ", why: "مفعول به sehingga منصوب" },
      { t: "فِي" },
      { t: "الْفَصْلَ", fix: "الْفَصْلِ", why: "majrur karena didahului huruf jar «فِي»" },
      { t: "وَالطُّلَّابُ" },
      { t: "يَسْمَعُونَ" },
      { t: "الْمُعَلِّمُ", fix: "الْمُعَلِّمَ", why: "مفعول به sehingga منصوب" },
      { t: "." }
    ]
  },
  {
    id: 3, level: "MTs", title: "Misi: Siswa yang Rajin",
    tokens: [
      { t: "جَلَسَ" },
      { t: "الطَّالِبَ", fix: "الطَّالِبُ", why: "فاعل sehingga مرفوع" },
      { t: "فِي" },
      { t: "الْفَصْلُ", fix: "الْفَصْلِ", why: "majrur karena didahului huruf jar «فِي»" },
      { t: "وَكَتَبَ" },
      { t: "الدَّرْسُ", fix: "الدَّرْسَ", why: "مفعول به sehingga منصوب" },
      { t: "." }
    ]
  },
  {
    id: 4, level: "MA", max: 4, title: "Misi: Kabar dari Sekolah",
    tokens: [
      { t: "إِنَّ" },
      { t: "الْمُعَلِّمُونَ", fix: "الْمُعَلِّمِينَ", why: "اسم «إِنَّ» manshub; jamak mudzakkar salim dinashabkan dengan ya'" },
      { t: "مُخْلِصُونَ" },
      { t: "وَكَانَ" },
      { t: "الطَّالِبُ" },
      { t: "مُجْتَهِدٌ", fix: "مُجْتَهِدًا", why: "خبر «كَانَ» manshub" },
      { t: "." },
      { t: "ذَهَبْتُ" },
      { t: "مَعَ" },
      { t: "أَبُوكَ", fix: "أَبِيكَ", why: "مضاف إليه majrur; الأسماء الخمسة dijarkan dengan ya'" },
      { t: "إِلَى" },
      { t: "الْمَدْرَسَةَ", fix: "الْمَدْرَسَةِ", why: "majrur karena didahului huruf jar «إِلَى»" },
      { t: "." }
    ]
  }
];

// a: marfu | manshub | majrur | majzum | none (fi'il madhi / huruf)
const BOARD_STATUS = { marfu: "مرفوع", manshub: "منصوب", majrur: "مجرور", majzum: "مجزوم", none: "—" };
const BOARD_STATUS_MTS = ["marfu", "manshub", "majrur", "none"];
const BOARD_STATUS_MA = ["marfu", "manshub", "majrur", "majzum", "none"];
const BOARD_SENTENCES = [
  { id: 1, level: "MTs", words: [{ t: "ذَهَبَ", a: "none" }, { t: "الطَّالِبُ", a: "marfu" }, { t: "إِلَى", a: "none" }, { t: "الْمَدْرَسَةِ", a: "majrur" }] },
  { id: 2, level: "MTs", words: [{ t: "قَرَأَ", a: "none" }, { t: "الْوَلَدُ", a: "marfu" }, { t: "الْكِتَابَ", a: "manshub" }, { t: "فِي", a: "none" }, { t: "الْبَيْتِ", a: "majrur" }] },
  { id: 3, level: "MTs", words: [{ t: "الْعِلْمُ", a: "marfu" }, { t: "نُورٌ", a: "marfu" }, { t: "فِي", a: "none" }, { t: "الْقَلْبِ", a: "majrur" }] },
  { id: 4, level: "MTs", words: [{ t: "رَأَيْتُ", a: "none" }, { t: "الطُّلَّابَ", a: "manshub" }, { t: "فِي", a: "none" }, { t: "الْمَكْتَبَةِ", a: "majrur" }] },
  { id: 5, level: "MA", statuses: BOARD_STATUS_MA, words: [{ t: "لَمْ", a: "none" }, { t: "يَكْتُبِ", a: "majzum" }, { t: "الطَّالِبُ", a: "marfu" }, { t: "الدَّرْسَ", a: "manshub" }] },
  { id: 6, level: "MA", statuses: BOARD_STATUS_MA, words: [{ t: "إِنَّ", a: "none" }, { t: "الْمُعَلِّمِينَ", a: "manshub" }, { t: "مُخْلِصُونَ", a: "marfu" }] },
  { id: 7, level: "MA", statuses: BOARD_STATUS_MA, words: [{ t: "ذَهَبْتُ", a: "none" }, { t: "مَعَ", a: "manshub" }, { t: "أَبِيكَ", a: "majrur" }, { t: "إِلَى", a: "none" }, { t: "السُّوقِ", a: "majrur" }] },
  { id: 8, level: "MA", statuses: BOARD_STATUS_MA, words: [{ t: "كَانَ", a: "none" }, { t: "الطَّالِبُ", a: "marfu" }, { t: "مُجْتَهِدًا", a: "manshub" }, { t: "فِي", a: "none" }, { t: "الْمَدْرَسَةِ", a: "majrur" }] },
  { id: 9, level: "MA", statuses: BOARD_STATUS_MA, words: [{ t: "لَنْ", a: "none" }, { t: "يَنْجَحَ", a: "manshub" }, { t: "الْكَسُولُ", a: "marfu" }] }
];
