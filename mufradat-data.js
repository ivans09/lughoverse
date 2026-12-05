// LUGHOVERSE - Mufradat Data Bank
// Used for One Day One Mufradat + future games

const MUFRADAT_BANK = [
  {
    id: 1,
    arabic: "مَرْحَبًا",
    translit: "Marḥaban",
    meaning: "Halo / Selamat datang",
    example_ar: "مَرْحَبًا، كَيْفَ حَالُكَ؟",
    example_id: "Halo, apa kabarmu?",
    level: "MTs"
  },
  {
    id: 2,
    arabic: "كِتَابٌ",
    translit: "Kitābun",
    meaning: "Buku",
    example_ar: "هَذَا كِتَابٌ مُفِيدٌ.",
    example_id: "Ini adalah buku yang bermanfaat.",
    level: "MTs"
  },
  {
    id: 3,
    arabic: "مَدْرَسَةٌ",
    translit: "Madrasatun",
    meaning: "Sekolah",
    example_ar: "أَذْهَبُ إِلَى الْمَدْرَسَةِ كُلَّ يَوْمٍ.",
    example_id: "Saya pergi ke sekolah setiap hari.",
    level: "MTs"
  },
  {
    id: 4,
    arabic: "طَالِبٌ",
    translit: "Ṭālibun",
    meaning: "Murid / Siswa (laki-laki)",
    example_ar: "الطَّالِبُ يَجْتَهِدُ فِي دَرْسِهِ.",
    example_id: "Siswa itu bersungguh-sungguh dalam pelajarannya.",
    level: "MTs"
  },
  {
    id: 5,
    arabic: "مُعَلِّمٌ",
    translit: "Muʿallimun",
    meaning: "Guru (laki-laki)",
    example_ar: "الْمُعَلِّمُ يَشْرَحُ الدَّرْسَ.",
    example_id: "Guru itu menjelaskan pelajaran.",
    level: "MTs"
  },
  {
    id: 6,
    arabic: "قَلَمٌ",
    translit: "Qalamun",
    meaning: "Pena / Pensil",
    example_ar: "أَكْتُبُ بِالْقَلَمِ.",
    example_id: "Saya menulis dengan pena.",
    level: "MTs"
  },
  {
    id: 7,
    arabic: "بَيْتٌ",
    translit: "Baytun",
    meaning: "Rumah",
    example_ar: "هَذَا بَيْتٌ كَبِيرٌ.",
    example_id: "Ini adalah rumah yang besar.",
    level: "MTs"
  },
  {
    id: 8,
    arabic: "مَاءٌ",
    translit: "Māʾun",
    meaning: "Air",
    example_ar: "أَشْرَبُ الْمَاءَ كُلَّ صَبَاحٍ.",
    example_id: "Saya minum air setiap pagi.",
    level: "MTs"
  },
  {
    id: 9,
    arabic: "سَمَاءٌ",
    translit: "Samāʾun",
    meaning: "Langit",
    example_ar: "السَّمَاءُ زَرْقَاءُ.",
    example_id: "Langit itu biru.",
    level: "MTs"
  },
  {
    id: 10,
    arabic: "شَمْسٌ",
    translit: "Shamsun",
    meaning: "Matahari",
    example_ar: "الشَّمْسُ تُشْرِقُ مِنَ الشَّرْقِ.",
    example_id: "Matahari terbit dari timur.",
    level: "MTs"
  },
  {
    id: 11,
    arabic: "عِلْمٌ",
    translit: "ʿIlmun",
    meaning: "Ilmu / Pengetahuan",
    example_ar: "الْعِلْمُ نُورٌ.",
    example_id: "Ilmu adalah cahaya.",
    level: "MA"
  },
  {
    id: 12,
    arabic: "اجْتِهَادٌ",
    translit: "Ijtihādun",
    meaning: "Kesungguhan / Usaha keras",
    example_ar: "النَّجَاحُ يَحْتَاجُ إِلَى الْاجْتِهَادِ.",
    example_id: "Kesuksesan membutuhkan kesungguhan.",
    level: "MA"
  },
  {
    id: 13,
    arabic: "مَسْؤُولِيَّةٌ",
    translit: "Masʾūlīyatun",
    meaning: "Tanggung jawab",
    example_ar: "كُلُّ طَالِبٍ لَهُ مَسْؤُولِيَّةٌ.",
    example_id: "Setiap siswa memiliki tanggung jawab.",
    level: "MA"
  },
  {
    id: 14,
    arabic: "تَعَاوُنٌ",
    translit: "Taʿāwunun",
    meaning: "Kerja sama",
    example_ar: "التَّعَاوُنُ مِفْتَاحُ النَّجَاحِ.",
    example_id: "Kerja sama adalah kunci kesuksesan.",
    level: "MA"
  },
  {
    id: 15,
    arabic: "صَبْرٌ",
    translit: "Ṣabrun",
    meaning: "Kesabaran",
    example_ar: "الصَّبْرُ جَمِيلٌ.",
    example_id: "Kesabaran itu indah.",
    level: "MA"
  },
  { id: 16, arabic: "إِنْجَازٌ", translit: "Injāzun", meaning: "Pencapaian", example_ar: "هَذَا إِنْجَازٌ عَظِيمٌ.", example_id: "Ini adalah pencapaian yang besar.", level: "MA" },
  { id: 17, arabic: "اسْتِقَامَةٌ", translit: "Istiqāmatun", meaning: "Keteguhan / Istiqamah", example_ar: "الِاسْتِقَامَةُ طَرِيقُ النَّجَاحِ.", example_id: "Keteguhan adalah jalan menuju kesuksesan.", level: "MA" },
  { id: 18, arabic: "مُثَابَرَةٌ", translit: "Muthābaratun", meaning: "Ketekunan", example_ar: "النَّجَاحُ يَحْتَاجُ إِلَى الْمُثَابَرَةِ.", example_id: "Kesuksesan membutuhkan ketekunan.", level: "MA" },
  { id: 19, arabic: "مُحَاضَرَةٌ", translit: "Muḥāḍaratun", meaning: "Ceramah / Kuliah", example_ar: "حَضَرْتُ مُحَاضَرَةً مُفِيدَةً.", example_id: "Saya menghadiri ceramah yang bermanfaat.", level: "MA" },
  { id: 20, arabic: "اسْتِفَادَةٌ", translit: "Istifādatun", meaning: "Pemanfaatan", example_ar: "الِاسْتِفَادَةُ مِنَ الْوَقْتِ مُهِمَّةٌ.", example_id: "Memanfaatkan waktu itu penting.", level: "MA" },
  { id: 21, arabic: "مُنَاقَشَةٌ", translit: "Munāqasyatun", meaning: "Diskusi", example_ar: "جَرَتْ مُنَاقَشَةٌ حَوْلَ الدَّرْسِ.", example_id: "Terjadi diskusi tentang pelajaran.", level: "MA" },
  { id: 22, arabic: "مُشَارَكَةٌ", translit: "Musyārakatun", meaning: "Partisipasi", example_ar: "الْمُشَارَكَةُ فِي الْمُنَاقَشَةِ مُهِمَّةٌ.", example_id: "Berpartisipasi dalam diskusi itu penting.", level: "MA" },
  { id: 23, arabic: "إِخْلَاصٌ", translit: "Ikhlāṣun", meaning: "Keikhlasan", example_ar: "الْإِخْلَاصُ شَرْطُ قَبُولِ الْعَمَلِ.", example_id: "Keikhlasan adalah syarat diterimanya amal.", level: "MA" }
];


/**
 * Get the Mufradat of the Day based on current date.
 * Same day = same word for everyone.
 */
function getDailyMufradat(level) {
  const pool = level ? MUFRADAT_BANK.filter((w) => w.level === level) : MUFRADAT_BANK;
  const list = pool.length ? pool : MUFRADAT_BANK;
  const today = new Date();
  // Create a simple day seed (YYYYMMDD)
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
  const index = seed % list.length;
  return list[index];
}
