// LUGHOVERSE - Data Shorf (MTs & MA)

// Practice questions for Shorf MTs (mixed, no menu)
const SHORF_QUESTIONS = [
  {
    id: 1,
    type: "pilih-pola",
    prompt: "Apa wazan (pola) dari kata berikut?",
    word: "كَاتِبٌ",
    options: [
      { text: "فَاعِلٌ", correct: true },
      { text: "مَفْعُولٌ", correct: false },
      { text: "فَعَلَ", correct: false }
    ],
    explanation: "«كَاتِبٌ» mengikuti pola فَاعِلٌ (isim fa'il).",
    level: "MTs",
    media: { type: "audio", text: "كَاتِبٌ" }
  },
  {
    id: 2,
    type: "pilih-pola",
    prompt: "Apa wazan dari kata berikut?",
    word: "مَكْتُوبٌ",
    options: [
      { text: "فَاعِلٌ", correct: false },
      { text: "مَفْعُولٌ", correct: true },
      { text: "فَعَلَ", correct: false }
    ],
    explanation: "«مَكْتُوبٌ» mengikuti pola مَفْعُولٌ (isim maf'ul).",
    level: "MTs",
    media: { type: "audio", text: "مَكْتُوبٌ" }
  },
  {
    id: 3,
    type: "pilih-akar",
    prompt: "Dari akar mana kata «كِتَابٌ» berasal?",
    word: "كِتَابٌ",
    options: [
      { text: "ك ت ب", correct: true },
      { text: "ق ر أ", correct: false },
      { text: "ف ت ح", correct: false }
    ],
    explanation: "«كِتَابٌ» berasal dari akar ك-ت-ب yang berkaitan dengan menulis.",
    level: "MTs"
  },
  {
    id: 4,
    type: "pilih-arti",
    prompt: "Apa arti kata berikut?",
    word: "مَكْتَبٌ",
    options: [
      { text: "Buku", correct: false },
      { text: "Meja tulis / kantor", correct: true },
      { text: "Penulis", correct: false }
    ],
    explanation: "«مَكْتَبٌ» berarti meja tulis atau kantor (ism makan dari ك ت ب).",
    level: "MTs",
    media: { type: "image", src: "media/siswa-menulis.jpg", caption: "Tempat orang menulis disebut…" }
  },
  {
    id: 5,
    type: "pilih-jenis",
    prompt: "Jenis kata apakah «قَرَأَ»?",
    word: "قَرَأَ",
    options: [
      { text: "Fi'il madhi (kata kerja lampau)", correct: true },
      { text: "Isim fa'il", correct: false },
      { text: "Fi'il amr", correct: false }
    ],
    explanation: "«قَرَأَ» adalah fi'il madhi (kata kerja bentuk lampau).",
    level: "MTs",
    media: { type: "audio", text: "قَرَأَ" }
  },
  {
    id: 6,
    type: "pilih-pola",
    prompt: "Apa wazan dari «مِفْتَاحٌ»?",
    word: "مِفْتَاحٌ",
    options: [
      { text: "مِفْعَالٌ", correct: true },
      { text: "فَاعِلٌ", correct: false },
      { text: "مَفْعُولٌ", correct: false }
    ],
    explanation: "«مِفْتَاحٌ» (kunci) mengikuti pola مِفْعَالٌ — isim alat.",
    level: "MTs"
  },
  {
    id: 7,
    type: "pilih-arti",
    prompt: "Apa arti «فَاتِحٌ»?",
    word: "فَاتِحٌ",
    options: [
      { text: "Yang membuka", correct: true },
      { text: "Yang ditutup", correct: false },
      { text: "Kunci", correct: false }
    ],
    explanation: "«فَاتِحٌ» adalah isim fa'il dari ف ت ح = yang membuka.",
    level: "MTs",
    media: { type: "audio", text: "فَاتِحٌ" }
  },
  {
    id: 8,
    type: "pilih-akar",
    prompt: "Kata «مَجْلِسٌ» berasal dari akar…",
    word: "مَجْلِسٌ",
    options: [
      { text: "ج ل س", correct: true },
      { text: "ك ت ب", correct: false },
      { text: "ف ت ح", correct: false }
    ],
    explanation: "«مَجْلِسٌ» dari akar ج-ل-س (duduk) = tempat duduk / majelis.",
    level: "MTs"
  },
  {
    id: 9,
    type: "pilih-jenis",
    prompt: "Jenis kata apakah «يَكْتُبُ»?",
    word: "يَكْتُبُ",
    options: [
      { text: "Fi'il mudhari' (kata kerja kini/akan datang)", correct: true },
      { text: "Fi'il amr", correct: false },
      { text: "Fi'il madhi", correct: false }
    ],
    explanation: "«يَكْتُبُ» adalah fi'il mudhari' (kata kerja bentuk sedang/akan).",
    level: "MTs",
    media: { type: "audio", text: "يَكْتُبُ" }
  },
  {
    id: 10,
    type: "pilih-jenis",
    prompt: "Jenis kata apakah «اُكْتُبْ»?",
    word: "اُكْتُبْ",
    options: [
      { text: "Isim maf'ul", correct: false },
      { text: "Fi'il amr (kata kerja perintah)", correct: true },
      { text: "Fi'il madhi", correct: false }
    ],
    explanation: "«اُكْتُبْ» artinya «tulislah!», yaitu fi'il amr.",
    level: "MTs",
    media: { type: "audio", text: "اُكْتُبْ" }
  },
  {
    id: 11,
    type: "pilih-pola",
    prompt: "Apa wazan dari «مَكْتَبٌ»?",
    word: "مَكْتَبٌ",
    options: [
      { text: "مِفْعَالٌ", correct: false },
      { text: "فَاعِلٌ", correct: false },
      { text: "مَفْعَلٌ", correct: true }
    ],
    explanation: "«مَكْتَبٌ» mengikuti pola مَفْعَلٌ (isim makan = tempat).",
    level: "MTs",
    media: { type: "audio", text: "مَكْتَبٌ" }
  },
  {
    id: 12,
    type: "pilih-akar",
    prompt: "Kata «قِرَاءَةٌ» berasal dari akar…",
    word: "قِرَاءَةٌ",
    options: [
      { text: "ق ر أ", correct: true },
      { text: "ك ت ب", correct: false },
      { text: "ج ل س", correct: false }
    ],
    explanation: "«قِرَاءَةٌ» (bacaan) berasal dari akar ق-ر-أ yang berkaitan dengan membaca.",
    level: "MTs",
    media: { type: "audio", text: "قِرَاءَةٌ" }
  },
  {
    id: 101,
    type: "pilih-pola",
    prompt: "Apa wazan dari fi'il berikut?",
    word: "أَكْرَمَ",
    options: [
      { text: "أَفْعَلَ", correct: true },
      { text: "اِسْتَفْعَلَ", correct: false },
      { text: "تَفَاعَلَ", correct: false },
      { text: "فَعَّلَ", correct: false }
    ],
    explanation: "«أَكْرَمَ» (memuliakan) adalah fi'il mazid dengan tambahan hamzah di awal: أَفْعَلَ.",
    level: "MA",
    media: { type: "audio", text: "أَكْرَمَ" }
  },
  {
    id: 102,
    type: "pilih-pola",
    prompt: "Apa wazan dari fi'il berikut?",
    word: "عَلَّمَ",
    options: [
      { text: "تَفَعَّلَ", correct: false },
      { text: "فَعَّلَ", correct: true },
      { text: "أَفْعَلَ", correct: false },
      { text: "فَاعَلَ", correct: false }
    ],
    explanation: "«عَلَّمَ» (mengajar) huruf tengahnya bertasydid: wazan فَعَّلَ.",
    level: "MA",
    media: { type: "audio", text: "عَلَّمَ" }
  },
  {
    id: 103,
    type: "pilih-pola",
    prompt: "Apa wazan dari fi'il berikut?",
    word: "تَعَاوَنَ",
    options: [
      { text: "اِنْفَعَلَ", correct: false },
      { text: "اِفْتَعَلَ", correct: false },
      { text: "تَفَاعَلَ", correct: true },
      { text: "تَفَعَّلَ", correct: false }
    ],
    explanation: "«تَعَاوَنَ» (saling membantu) mengikuti wazan تَفَاعَلَ yang bermakna saling.",
    level: "MA",
    media: { type: "audio", text: "تَعَاوَنَ" }
  },
  {
    id: 104,
    type: "pilih-pola",
    prompt: "Apa wazan dari fi'il berikut?",
    word: "اِسْتَغْفَرَ",
    options: [
      { text: "أَفْعَلَ", correct: false },
      { text: "اِنْفَعَلَ", correct: false },
      { text: "اِفْتَعَلَ", correct: false },
      { text: "اِسْتَفْعَلَ", correct: true }
    ],
    explanation: "«اِسْتَغْفَرَ» (memohon ampun) mengikuti wazan اِسْتَفْعَلَ.",
    level: "MA",
    media: { type: "audio", text: "اِسْتَغْفَرَ" }
  },
  {
    id: 105,
    type: "pilih-pola",
    prompt: "Apa wazan dari fi'il berikut?",
    word: "اِنْكَسَرَ",
    options: [
      { text: "اِنْفَعَلَ", correct: true },
      { text: "اِفْتَعَلَ", correct: false },
      { text: "فَعَّلَ", correct: false },
      { text: "تَفَعَّلَ", correct: false }
    ],
    explanation: "«اِنْكَسَرَ» (pecah/patah dengan sendirinya) mengikuti wazan اِنْفَعَلَ (muthawa'ah).",
    level: "MA",
    media: { type: "audio", text: "اِنْكَسَرَ" }
  },
  {
    id: 106,
    type: "pilih-jenis",
    prompt: "Apa makna tambahan wazan اِسْتَفْعَلَ pada «اِسْتَغْفَرَ»?",
    word: "اِسْتَغْفَرَ",
    options: [
      { text: "Akibat dari perbuatan (muthawa'ah)", correct: false },
      { text: "Meminta (thalab)", correct: true },
      { text: "Saling (musyarakah)", correct: false },
      { text: "Menjadikan (ta'diyah)", correct: false }
    ],
    explanation: "Wazan اِسْتَفْعَلَ umumnya bermakna meminta: «اِسْتَغْفَرَ» = meminta ampun.",
    level: "MA",
    media: { type: "audio", text: "اِسْتَغْفَرَ" }
  },
  {
    id: 107,
    type: "pilih-pola",
    prompt: "Apa masdar dari «عَلَّمَ»?",
    word: "عَلَّمَ",
    options: [
      { text: "تَعَلُّمٌ", correct: false },
      { text: "عِلْمٌ", correct: false },
      { text: "تَعْلِيمٌ", correct: true },
      { text: "إِعْلَامٌ", correct: false }
    ],
    explanation: "Masdar wazan فَعَّلَ adalah تَفْعِيلٌ, maka masdar «عَلَّمَ» = تَعْلِيمٌ.",
    level: "MA",
    media: { type: "audio", text: "عَلَّمَ" }
  },
  {
    id: 108,
    type: "pilih-pola",
    prompt: "Apa masdar dari «أَكْرَمَ»?",
    word: "أَكْرَمَ",
    options: [
      { text: "كَرَمٌ", correct: false },
      { text: "تَكَارُمٌ", correct: false },
      { text: "تَكْرِيمٌ", correct: false },
      { text: "إِكْرَامٌ", correct: true }
    ],
    explanation: "Masdar wazan أَفْعَلَ adalah إِفْعَالٌ, maka masdar «أَكْرَمَ» = إِكْرَامٌ.",
    level: "MA",
    media: { type: "audio", text: "أَكْرَمَ" }
  },
  {
    id: 109,
    type: "pilih-pola",
    prompt: "Apa wazan dari isim fa'il berikut?",
    word: "مُكْرِمٌ",
    options: [
      { text: "مُفْعِلٌ", correct: true },
      { text: "فَاعِلٌ", correct: false },
      { text: "مُفَعِّلٌ", correct: false },
      { text: "مَفْعُولٌ", correct: false }
    ],
    explanation: "Isim fa'il dari fi'il mazid berawalan mim dhammah: «مُكْرِمٌ» = مُفْعِلٌ.",
    level: "MA",
    media: { type: "audio", text: "مُكْرِمٌ" }
  },
  {
    id: 110,
    type: "pilih-pola",
    prompt: "Apa wazan dari isim maf'ul berikut?",
    word: "مُسْتَخْرَجٌ",
    options: [
      { text: "مُفْتَعَلٌ", correct: false },
      { text: "مُسْتَفْعَلٌ", correct: true },
      { text: "مُسْتَفْعِلٌ", correct: false },
      { text: "مَفْعُولٌ", correct: false }
    ],
    explanation: "Isim maf'ul dari اِسْتَفْعَلَ: huruf sebelum akhir difathah, yaitu مُسْتَفْعَلٌ.",
    level: "MA",
    media: { type: "audio", text: "مُسْتَخْرَجٌ" }
  },
  {
    id: 111,
    type: "pilih-pola",
    prompt: "«كُتُبٌ» adalah jamak taksir dari «كِتَابٌ». Apa wazannya?",
    word: "كُتُبٌ",
    options: [
      { text: "فُعَلَاءُ", correct: false },
      { text: "أَفْعَالٌ", correct: false },
      { text: "فُعُلٌ", correct: true },
      { text: "فِعَالٌ", correct: false }
    ],
    explanation: "«كُتُبٌ» berpola فُعُلٌ (jamak taksir).",
    level: "MA",
    media: { type: "audio", text: "كُتُبٌ" }
  },
  {
    id: 112,
    type: "pilih-pola",
    prompt: "«رِجَالٌ» adalah jamak taksir dari «رَجُلٌ». Apa wazannya?",
    word: "رِجَالٌ",
    options: [
      { text: "فُعُلٌ", correct: false },
      { text: "فُعُولٌ", correct: false },
      { text: "أَفْعِلَةٌ", correct: false },
      { text: "فِعَالٌ", correct: true }
    ],
    explanation: "«رِجَالٌ» berpola فِعَالٌ.",
    level: "MA",
    media: { type: "audio", text: "رِجَالٌ" }
  },
  {
    id: 113,
    type: "pilih-akar",
    prompt: "Kata «اِسْتِغْفَارٌ» berasal dari akar…",
    word: "اِسْتِغْفَارٌ",
    options: [
      { text: "غ ف ر", correct: true },
      { text: "س ت غ", correct: false },
      { text: "ع ف ر", correct: false },
      { text: "ف ر ر", correct: false }
    ],
    explanation: "Huruf tambahan (اِسْتِ ... ا) dibuang untuk mencari akar: غ-ف-ر.",
    level: "MA",
    media: { type: "audio", text: "اِسْتِغْفَارٌ" }
  },
  {
    id: 114,
    type: "pilih-akar",
    prompt: "Kata «مُتَعَاوِنٌ» berasal dari akar…",
    word: "مُتَعَاوِنٌ",
    options: [
      { text: "ت ع و", correct: false },
      { text: "ع و ن", correct: true },
      { text: "و ن ن", correct: false },
      { text: "م ع ن", correct: false }
    ],
    explanation: "Buang huruf tambahan (م ت ... ا): sisanya ع-و-ن (tolong-menolong).",
    level: "MA",
    media: { type: "audio", text: "مُتَعَاوِنٌ" }
  },
  {
    id: 115,
    type: "pilih-arti",
    prompt: "Apa arti fi'il «تَكَاتَبَ»?",
    word: "تَكَاتَبَ",
    options: [
      { text: "Meminta untuk menulis", correct: false },
      { text: "Tertulis", correct: false },
      { text: "Saling berkirim surat", correct: true },
      { text: "Menulis", correct: false }
    ],
    explanation: "Wazan تَفَاعَلَ bermakna saling: «تَكَاتَبَ» = saling berkirim surat.",
    level: "MA",
    media: { type: "audio", text: "تَكَاتَبَ" }
  },
  {
    id: 116,
    type: "pilih-arti",
    prompt: "Apa arti fi'il «اِسْتَكْتَبَ»?",
    word: "اِسْتَكْتَبَ",
    options: [
      { text: "Saling menulis", correct: false },
      { text: "Menulis dengan cepat", correct: false },
      { text: "Menulis dengan sendirinya", correct: false },
      { text: "Meminta (seseorang) menulis", correct: true }
    ],
    explanation: "Wazan اِسْتَفْعَلَ bermakna meminta: «اِسْتَكْتَبَ» = meminta menulis.",
    level: "MA",
    media: { type: "audio", text: "اِسْتَكْتَبَ" }
  },
  {
    id: 117,
    type: "pilih-pola",
    prompt: "Apa fi'il amr dari «تَعَلَّمَ»?",
    word: "تَعَلَّمَ",
    options: [
      { text: "تَعَلَّمْ", correct: true },
      { text: "عَلِّمْ", correct: false },
      { text: "اِعْلَمْ", correct: false },
      { text: "أَعْلِمْ", correct: false }
    ],
    explanation: "Fi'il amr dari fi'il mazid bentuk تَفَعَّلَ adalah تَفَعَّلْ: «تَعَلَّمْ» (belajarlah!).",
    level: "MA",
    media: { type: "audio", text: "تَعَلَّمَ" }
  },
  {
    id: 118,
    type: "pilih-pola",
    prompt: "Apa isim makan dari «سَجَدَ»?",
    word: "سَجَدَ",
    options: [
      { text: "مَسْجُودٌ", correct: false },
      { text: "مَسْجِدٌ", correct: true },
      { text: "سَاجِدٌ", correct: false },
      { text: "سُجُودٌ", correct: false }
    ],
    explanation: "Isim makan dari fi'il tsulatsi dengan mudhari' berharakat kasrah: مَفْعِلٌ → مَسْجِدٌ (tempat sujud).",
    level: "MA",
    media: { type: "audio", text: "سَجَدَ" }
  }
];
