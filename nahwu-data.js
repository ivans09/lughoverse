// LUGHOVERSE - Full Nahwu Practice Data (6 game types)

const NAHWU_PILIH_IRAB = [
  {
    id: 1,
    type: "pilih-irab",
    sentence: "ذَهَبَ الطَّالِبُ إِلَى الْمَدْرَسَةِ.",
    word: "الطَّالِبُ",
    options: [
      { text: "مرفوع (فاعل)", correct: true },
      { text: "منصوب (مفعول به)", correct: false },
      { text: "مجرور", correct: false }
    ],
    explanation: "«الطَّالِبُ» berkedudukan sebagai فاعل sehingga hukumnya رَفْعٌ.",
    level: "MTs",
    media: { type: "audio", text: "ذَهَبَ الطَّالِبُ إِلَى الْمَدْرَسَةِ" }
  },
  {
    id: 2,
    type: "pilih-irab",
    sentence: "قَرَأَ الطَّالِبُ الْكِتَابَ.",
    word: "الْكِتَابَ",
    options: [
      { text: "مرفوع (فاعل)", correct: false },
      { text: "منصوب (مفعول به)", correct: true },
      { text: "مجرور", correct: false }
    ],
    explanation: "«الْكِتَابَ» adalah مفعول به sehingga hukumnya نَصْبٌ.",
    level: "MTs",
    media: { type: "image", src: "media/buku-arab.jpg", caption: "Perhatikan situasi: siswa sedang membaca buku." }
  },
  {
    id: 3,
    type: "pilih-irab",
    sentence: "جَلَسَ الطَّالِبُ فِي الْفَصْلِ.",
    word: "الْفَصْلِ",
    options: [
      { text: "مرفوع", correct: false },
      { text: "منصوب", correct: false },
      { text: "مجرور (oleh حرف جر)", correct: true }
    ],
    explanation: "«الْفَصْلِ» majrur karena didahului huruf jar «فِي».",
    level: "MTs"
  },
  {
    id: 4,
    type: "pilih-irab",
    sentence: "كَتَبَ الْمُعَلِّمُ الدَّرْسَ.",
    word: "الْمُعَلِّمُ",
    options: [
      { text: "فاعل (مرفوع)", correct: true },
      { text: "مفعول به (منصوب)", correct: false },
      { text: "مبتدأ", correct: false }
    ],
    explanation: "«الْمُعَلِّمُ» adalah فاعل sehingga marfūʿ.",
    level: "MTs",
    media: { type: "image", src: "media/siswa-menulis.jpg", caption: "Situasi: seseorang sedang menulis pelajaran." }
  },
  {
    id: 5,
    type: "pilih-irab",
    sentence: "الطَّالِبَةُ مُجْتَهِدَةٌ.",
    word: "مُجْتَهِدَةٌ",
    options: [
      { text: "خبر (مرفوع)", correct: true },
      { text: "مفعول به", correct: false },
      { text: "نعت مجرور", correct: false }
    ],
    explanation: "Dalam jumlah ismiyyah, «مُجْتَهِدَةٌ» adalah الخبر.",
    level: "MA",
    media: { type: "video", caption: "Cuplikan singkat tentang jumlah ismiyyah (placeholder)." }
  },
  {
    id: 6,
    type: "pilih-irab",
    sentence: "رَأَيْتُ الطُّلَّابَ فِي الْمَكْتَبَةِ.",
    word: "الطُّلَّابَ",
    options: [
      { text: "فاعل", correct: false },
      { text: "مفعول به (منصوب)", correct: true },
      { text: "مبتدأ", correct: false }
    ],
    explanation: "Setelah fi'il «رَأَيْتُ», kata «الطُّلَّابَ» menjadi مفعول به.",
    level: "MA"
  },
  {
    id: 101,
    type: "pilih-irab",
    sentence: "إِنَّ الْعِلْمَ نُورٌ.",
    word: "الْعِلْمَ",
    options: [
      { text: "اسم «إِنَّ» منصوب", correct: true },
      { text: "مضاف إليه مجرور", correct: false },
      { text: "فاعل مرفوع", correct: false },
      { text: "مبتدأ مرفوع", correct: false }
    ],
    explanation: "«إِنَّ» menashabkan isimnya dan merafa'kan khabarnya. «الْعِلْمَ» = اسم إِنَّ منصوب, «نُورٌ» = خبر إِنَّ مرفوع.",
    level: "MA",
    media: { type: "audio", text: "إِنَّ الْعِلْمَ نُورٌ" }
  },
  {
    id: 102,
    type: "pilih-irab",
    sentence: "كَانَ الطَّالِبُ مُجْتَهِدًا.",
    word: "مُجْتَهِدًا",
    options: [
      { text: "مفعول به منصوب", correct: false },
      { text: "خبر كان منصوب", correct: true },
      { text: "حال منصوب", correct: false },
      { text: "اسم كان مرفوع", correct: false }
    ],
    explanation: "«كَانَ» merafa'kan isimnya dan menashabkan khabarnya. «مُجْتَهِدًا» = خبر كان منصوب.",
    level: "MA"
  },
  {
    id: 103,
    type: "pilih-irab",
    sentence: "هَذَا كِتَابُ الطَّالِبِ.",
    word: "الطَّالِبِ",
    options: [
      { text: "نعت مجرور", correct: false },
      { text: "خبر مرفوع", correct: false },
      { text: "مضاف إليه مجرور", correct: true },
      { text: "فاعل مرفوع", correct: false }
    ],
    explanation: "«كِتَابُ» adalah مضاف, dan «الطَّالِبِ» adalah مضاف إليه yang selalu majrur.",
    level: "MA"
  },
  {
    id: 104,
    type: "pilih-irab",
    sentence: "رَأَيْتُ الْمُسْلِمِينَ فِي الْمَسْجِدِ.",
    word: "الْمُسْلِمِينَ",
    options: [
      { text: "فاعل مرفوع وعلامة رفعه الواو", correct: false },
      { text: "اسم مجرور وعلامة جره الياء", correct: false },
      { text: "مفعول به منصوب وعلامة نصبه الفتحة", correct: false },
      { text: "مفعول به منصوب وعلامة نصبه الياء", correct: true }
    ],
    explanation: "Jamak mudzakkar salim dirafa' dengan waw, dinashabkan dan dijarkan dengan ya'. Di sini ia مفعول به sehingga منصوب dengan ya'.",
    level: "MA"
  },
  {
    id: 105,
    type: "pilih-irab",
    sentence: "جَاءَ الْمُسْلِمُونَ مُبَكِّرِينَ.",
    word: "مُبَكِّرِينَ",
    options: [
      { text: "حال منصوب وعلامة نصبه الياء", correct: true },
      { text: "نعت مرفوع وعلامة رفعه الواو", correct: false },
      { text: "مفعول به منصوب وعلامة نصبه الياء", correct: false },
      { text: "خبر منصوب وعلامة نصبه الفتحة", correct: false }
    ],
    explanation: "«مُبَكِّرِينَ» menjelaskan keadaan pelaku saat datang, jadi ia حال منصوب. Karena jamak mudzakkar salim, tanda nashabnya ya'.",
    level: "MA"
  },
  {
    id: 106,
    type: "pilih-irab",
    sentence: "لَنْ يَذْهَبَ الطَّالِبُ مُتَأَخِّرًا.",
    word: "يَذْهَبَ",
    options: [
      { text: "فعل مضارع مجزوم بـ«لَنْ»", correct: false },
      { text: "فعل مضارع منصوب بـ«لَنْ»", correct: true },
      { text: "فعل مضارع مرفوع", correct: false },
      { text: "فعل ماضٍ مبني على الفتح", correct: false }
    ],
    explanation: "«لَنْ» termasuk huruf nashab yang menashabkan fi'il mudhari', tanda nashabnya fathah.",
    level: "MA"
  },
  {
    id: 107,
    type: "pilih-irab",
    sentence: "لَمْ يَكْتُبِ الطَّالِبُ الدَّرْسَ.",
    word: "يَكْتُبِ",
    options: [
      { text: "فعل مضارع مرفوع", correct: false },
      { text: "اسم مجرور", correct: false },
      { text: "فعل مضارع مجزوم بـ«لَمْ»", correct: true },
      { text: "فعل مضارع منصوب بـ«لَمْ»", correct: false }
    ],
    explanation: "«لَمْ» menjazmkan fi'il mudhari'. Kasrah di akhir hanya harakat untuk menghindari pertemuan dua sukun sebelum «ال»; asalnya sukun.",
    level: "MA"
  },
  {
    id: 108,
    type: "pilih-irab",
    sentence: "ذَهَبْتُ مَعَ أَبِيكَ إِلَى السُّوقِ.",
    word: "أَبِيكَ",
    options: [
      { text: "فاعل مرفوع وعلامة رفعه الواو", correct: false },
      { text: "مفعول به منصوب وعلامة نصبه الألف", correct: false },
      { text: "مضاف إليه مجرور وعلامة جره الكسرة", correct: false },
      { text: "مضاف إليه مجرور وعلامة جره الياء", correct: true }
    ],
    explanation: "«أَبِيكَ» termasuk الأسماء الخمسة. Ketika majrur tandanya ya', dan ia مضاف إليه dari «مَعَ».",
    level: "MA"
  },
  {
    id: 109,
    type: "pilih-irab",
    sentence: "الطَّالِبَانِ مُجْتَهِدَانِ.",
    word: "الطَّالِبَانِ",
    options: [
      { text: "مبتدأ مرفوع وعلامة رفعه الألف", correct: true },
      { text: "مبتدأ مرفوع وعلامة رفعه الضمة", correct: false },
      { text: "فاعل مرفوع وعلامة رفعه الواو", correct: false },
      { text: "خبر مرفوع وعلامة رفعه الألف", correct: false }
    ],
    explanation: "Mutsanna dirafa' dengan alif. Karena terletak di awal jumlah ismiyyah, ia مبتدأ.",
    level: "MA"
  },
  {
    id: 110,
    type: "pilih-irab",
    sentence: "جَاءَ الطَّالِبُ الْمُجْتَهِدُ.",
    word: "الْمُجْتَهِدُ",
    options: [
      { text: "حال منصوب", correct: false },
      { text: "نعت مرفوع", correct: true },
      { text: "خبر مرفوع", correct: false },
      { text: "مفعول به منصوب", correct: false }
    ],
    explanation: "«الْمُجْتَهِدُ» menyifati «الطَّالِبُ» dan mengikutinya dalam i'rab, jadi ia نعت مرفوع.",
    level: "MA"
  },
  {
    id: 111,
    type: "pilih-irab",
    sentence: "مَا نَجَحَ إِلَّا الْمُجْتَهِدُونَ.",
    word: "الْمُجْتَهِدُونَ",
    options: [
      { text: "نعت مرفوع بالضمة", correct: false },
      { text: "مبتدأ مرفوع وعلامة رفعه الضمة", correct: false },
      { text: "فاعل مرفوع وعلامة رفعه الواو", correct: true },
      { text: "مستثنى منصوب وعلامة نصبه الياء", correct: false }
    ],
    explanation: "Ini istitsna' mufarragh (setelah nafi tanpa mustatsna minhu), sehingga kata sesudah «إِلَّا» mengikuti kedudukan yang dibutuhkan fi'il: فاعل مرفوع dengan waw.",
    level: "MA"
  },
  {
    id: 112,
    type: "pilih-irab",
    sentence: "لم يحضر الطالبان الى المدرسة.",
    word: "الطالبان",
    options: [
      { text: "مفعول به منصوب وعلامة نصبه الياء", correct: false },
      { text: "فاعل مرفوع وعلامة رفعه الضمة", correct: false },
      { text: "مبتدأ مرفوع وعلامة رفعه الألف", correct: false },
      { text: "فاعل مرفوع وعلامة رفعه الألف", correct: true }
    ],
    explanation: "Kalimat ditulis gundul (tanpa harakat). «الطالبان» adalah mutsanna sebagai فاعل setelah fi'il, sehingga marfu' dengan alif.",
    level: "MA"
  },
  {
    id: 113,
    type: "pilih-irab",
    sentence: "ان المعلمين مخلصون.",
    word: "المعلمين",
    options: [
      { text: "اسم إن منصوب وعلامة نصبه الياء", correct: true },
      { text: "مبتدأ مرفوع وعلامة رفعه الياء", correct: false },
      { text: "فاعل مرفوع وعلامة رفعه الواو", correct: false },
      { text: "اسم مجرور وعلامة جره الياء", correct: false }
    ],
    explanation: "Kalimat ditulis gundul. «إِنَّ» menashabkan isimnya; karena jamak mudzakkar salim, tanda nashabnya ya'.",
    level: "MA"
  }
];

const NAHWU_BENAR_SALAH = [
  {
    id: 1,
    type: "benar-salah",
    statement: "فِي الْجُمْلَةِ: «ذَهَبَ الطَّالِبُ» → كَلِمَةُ «الطَّالِبُ» مَنْصُوبَةٌ.",
    correct: false,
    explanation: "Salah. «الطَّالِبُ» adalah فاعل sehingga harus مَرْفُوعَةٌ.",
    level: "MTs",
    media: { type: "audio", text: "ذَهَبَ الطَّالِبُ" }
  },
  {
    id: 2,
    type: "benar-salah",
    statement: "فِي الْجُمْلَةِ: «قَرَأَ الْوَلَدُ الْكِتَابَ» → كَلِمَةُ «الْكِتَابَ» مَفْعُولٌ بِهِ.",
    correct: true,
    explanation: "Benar. «الْكِتَابَ» adalah objek (مفعول به).",
    level: "MTs",
    media: { type: "audio", text: "قَرَأَ الْوَلَدُ الْكِتَابَ" }
  },
  {
    id: 3,
    type: "benar-salah",
    statement: "الْحَرْفُ «فِي» يَجُرُّ الاسْمَ الَّذِي بَعْدَهُ.",
    correct: true,
    explanation: "Benar. Huruf jar membuat isim sesudahnya menjadi majrūr.",
    level: "MTs"
  },
  {
    id: 4,
    type: "benar-salah",
    statement: "فِي جُمْلَةِ «الْعِلْمُ نَافِعٌ» → كَلِمَةُ «نَافِعٌ» هِيَ الْمُبْتَدَأُ.",
    correct: false,
    explanation: "Salah. «الْعِلْمُ» adalah المبتدأ, «نَافِعٌ» adalah الخبر.",
    level: "MA"
  },
  {
    id: 5,
    type: "benar-salah",
    statement: "الْفَاعِلُ دَائِمًا مَرْفُوعٌ.",
    correct: true,
    explanation: "Benar. Salah satu hukum tetap: الفاعل مرفوع.",
    level: "MTs"
  },
  {
    id: 6,
    type: "benar-salah",
    statement: "فِي الْجُمْلَةِ: «كَتَبَ الطَّالِبُ الرِّسَالَةَ» → «الرِّسَالَةَ» مَرْفُوعَةٌ.",
    correct: false,
    explanation: "Salah. «الرِّسَالَةَ» adalah مفعول به sehingga نَصْبٌ.",
    level: "MA"
  },
  {
    id: 101,
    type: "benar-salah",
    statement: "«إِنَّ» وَأَخَوَاتُهَا تَنْصِبُ الاسْمَ وَتَرْفَعُ الْخَبَرَ.",
    correct: true,
    explanation: "Benar. Isim inna dinashabkan dan khabarnya dirafa'kan.",
    level: "MA"
  },
  {
    id: 102,
    type: "benar-salah",
    statement: "«كَانَ» وَأَخَوَاتُهَا تَرْفَعُ الْخَبَرَ وَتَنْصِبُ الاسْمَ.",
    correct: false,
    explanation: "Salah. «كَانَ» merafa'kan isimnya dan menashabkan khabarnya, kebalikan dari «إِنَّ».",
    level: "MA"
  },
  {
    id: 103,
    type: "benar-salah",
    statement: "الْمُثَنَّى يُرْفَعُ بِالْأَلِفِ وَيُنْصَبُ وَيُجَرُّ بِالْيَاءِ.",
    correct: true,
    explanation: "Benar. Mutsanna: rafa' dengan alif, nashab dan jar dengan ya'.",
    level: "MA"
  },
  {
    id: 104,
    type: "benar-salah",
    statement: "جَمْعُ الْمُؤَنَّثِ السَّالِمِ يُنْصَبُ بِالْفَتْحَةِ.",
    correct: false,
    explanation: "Salah. Jamak muannats salim dinashabkan dengan kasrah sebagai pengganti fathah.",
    level: "MA"
  },
  {
    id: 105,
    type: "benar-salah",
    statement: "الْأَسْمَاءُ الْخَمْسَةُ تُرْفَعُ بِالْوَاوِ وَتُنْصَبُ بِالْأَلِفِ وَتُجَرُّ بِالْيَاءِ.",
    correct: true,
    explanation: "Benar, dengan syarat ia mudhaf (bukan kepada ya' mutakallim).",
    level: "MA"
  },
  {
    id: 106,
    type: "benar-salah",
    statement: "الْفِعْلُ الْمُضَارِعُ يُنْصَبُ بَعْدَ «لَمْ».",
    correct: false,
    explanation: "Salah. «لَمْ» adalah huruf jazm, sehingga fi'il mudhari' setelahnya majzum.",
    level: "MA"
  },
  {
    id: 107,
    type: "benar-salah",
    statement: "الْحَالُ مَنْصُوبٌ دَائِمًا.",
    correct: true,
    explanation: "Benar. Hal selalu manshub karena ia fadhlah (pelengkap).",
    level: "MA",
    media: { type: "audio", text: "الْحَالُ مَنْصُوبٌ دَائِمًا" }
  },
  {
    id: 108,
    type: "benar-salah",
    statement: "الْمَمْنُوعُ مِنَ الصَّرْفِ يُجَرُّ بِالْكَسْرَةِ دَائِمًا.",
    correct: false,
    explanation: "Salah. Isim mamnu' minash-sharf dijarkan dengan fathah selama tidak idhafah dan tidak disertai «ال».",
    level: "MA"
  },
  {
    id: 109,
    type: "benar-salah",
    statement: "النَّعْتُ يُطَابِقُ الْمَنْعُوتَ فِي الْإِعْرَابِ.",
    correct: true,
    explanation: "Benar. Na'at mengikuti man'ut dalam i'rab (rafa', nashab, jar), juga ma'rifah/nakirah.",
    level: "MA"
  },
  {
    id: 110,
    type: "benar-salah",
    statement: "فِي جُمْلَةِ «فِي الْبَيْتِ طَالِبٌ» كَلِمَةُ «طَالِبٌ» مُبْتَدَأٌ مُؤَخَّرٌ.",
    correct: true,
    explanation: "Benar. «فِي الْبَيْتِ» adalah khabar muqaddam (syibhul jumlah), dan «طَالِبٌ» adalah mubtada' muakhkhar.",
    level: "MA"
  },
  {
    id: 111,
    type: "benar-salah",
    statement: "اسْمُ «لَا» النَّافِيَةِ لِلْجِنْسِ يَكُونُ مَرْفُوعًا دَائِمًا.",
    correct: false,
    explanation: "Salah. Isim «لَا» nafiyah lil-jins manshub, atau mabni 'ala fathah jika mufrad.",
    level: "MA"
  }
];

const NAHWU_IDENTIFIKASI_JUMLAH = [
  {
    id: 1,
    type: "identifikasi-jumlah",
    sentence: "الطَّالِبُ فِي الْفَصْلِ.",
    options: [
      { text: "جملة اسمية", correct: true },
      { text: "جملة فعلية", correct: false }
    ],
    explanation: "Dimulai dengan isim («الطَّالِبُ»), jadi jumlah ismiyyah.",
    level: "MTs",
    media: { type: "audio", text: "الطَّالِبُ فِي الْفَصْلِ" }
  },
  {
    id: 2,
    type: "identifikasi-jumlah",
    sentence: "ذَهَبَ الْمُعَلِّمُ إِلَى الْمَدْرَسَةِ.",
    options: [
      { text: "جملة اسمية", correct: false },
      { text: "جملة فعلية", correct: true }
    ],
    explanation: "Dimulai dengan fi'il («ذَهَبَ»), jadi jumlah fi'liyyah.",
    level: "MTs"
  },
  {
    id: 3,
    type: "identifikasi-jumlah",
    sentence: "الْكِتَابُ مُفِيدٌ.",
    options: [
      { text: "جملة اسمية", correct: true },
      { text: "جملة فعلية", correct: false }
    ],
    explanation: "Dimulai dengan isim, merupakan jumlah ismiyyah.",
    level: "MTs"
  },
  {
    id: 4,
    type: "identifikasi-jumlah",
    sentence: "يَقْرَأُ الطَّالِبُ الْقُرْآنَ.",
    options: [
      { text: "جملة اسمية", correct: false },
      { text: "جملة فعلية", correct: true }
    ],
    explanation: "Dimulai dengan fi'il mudhari', jadi jumlah fi'liyyah.",
    level: "MA",
    media: { type: "video", caption: "Cuplikan tentang perbedaan jumlah ismiyyah dan fi'liyyah (placeholder)." }
  },
  {
    id: 101,
    type: "identifikasi-jumlah",
    sentence: "إِنَّ اللَّهَ غَفُورٌ رَحِيمٌ.",
    options: [
      { text: "جملة فعلية", correct: false },
      { text: "جملة اسمية منسوخة بـ«إِنَّ»", correct: true },
      { text: "جملة اسمية بلا ناسخ", correct: false }
    ],
    explanation: "Jumlah ismiyyah yang dimasuki nasikh «إِنَّ», sehingga isimnya manshub dan khabarnya marfu'.",
    level: "MA"
  },
  {
    id: 102,
    type: "identifikasi-jumlah",
    sentence: "كَانَ الْجَوُّ جَمِيلًا.",
    options: [
      { text: "جملة فعلية فاعلها ظاهر", correct: false },
      { text: "جملة اسمية بلا ناسخ", correct: false },
      { text: "جملة اسمية منسوخة بـ«كَانَ»", correct: true }
    ],
    explanation: "Asalnya «الْجَوُّ جَمِيلٌ»; dimasuki «كَانَ» sehingga khabarnya manshub.",
    level: "MA"
  },
  {
    id: 103,
    type: "identifikasi-jumlah",
    sentence: "فُتِحَ الْبَابُ.",
    options: [
      { text: "جملة فعلية بنائب فاعل", correct: true },
      { text: "جملة فعلية بفاعل ظاهر", correct: false },
      { text: "جملة اسمية", correct: false }
    ],
    explanation: "Fi'ilnya mabni majhul (فُتِحَ), sehingga «الْبَابُ» adalah نائب فاعل, bukan fa'il.",
    level: "MA"
  },
  {
    id: 104,
    type: "identifikasi-jumlah",
    sentence: "فِي الْبَيْتِ طَالِبٌ.",
    options: [
      { text: "جملة اسمية مبتدؤها «فِي الْبَيْتِ»", correct: false },
      { text: "جملة اسمية خبرها مُقَدَّمٌ", correct: true },
      { text: "جملة فعلية فاعلها طالب", correct: false }
    ],
    explanation: "«فِي الْبَيْتِ» adalah khabar muqaddam (syibhul jumlah) dan «طَالِبٌ» mubtada' muakhkhar.",
    level: "MA"
  },
  {
    id: 105,
    type: "identifikasi-jumlah",
    sentence: "الَّذِي يَجْتَهِدُ يَنْجَحُ.",
    options: [
      { text: "جملة فعلية", correct: false },
      { text: "شبه جملة", correct: false },
      { text: "جملة اسمية مبتدؤها اسم موصول", correct: true }
    ],
    explanation: "Dimulai dengan isim mawshul «الَّذِي» sebagai mubtada'; «يَجْتَهِدُ» adalah shilah, dan «يَنْجَحُ» khabar.",
    level: "MA"
  },
  {
    id: 106,
    type: "identifikasi-jumlah",
    sentence: "لَمْ يَحْضُرِ الطَّالِبُ الْيَوْمَ.",
    options: [
      { text: "جملة فعلية منفية بـ«لَمْ»", correct: true },
      { text: "جملة اسمية منفية", correct: false },
      { text: "جملة اسمية مثبتة", correct: false }
    ],
    explanation: "Dimulai dengan huruf nafi «لَمْ» lalu fi'il mudhari' majzum, jadi jumlah fi'liyyah manfiyyah.",
    level: "MA"
  }
];

const NAHWU_TANDAI_FUNGSI = [
  {
    id: 1,
    type: "tandai-fungsi",
    sentence: "كَتَبَ الطَّالِبُ الرِّسَالَةَ.",
    words: ["كَتَبَ", "الطَّالِبُ", "الرِّسَالَةَ"],
    target: "الطَّالِبُ",
    targetLabel: "الفاعل",
    explanation: "«الطَّالِبُ» adalah الفاعل (pelaku).",
    level: "MTs",
    media: { type: "image", src: "media/siswa-menulis.jpg", caption: "Siapa yang melakukan pekerjaan menulis?" }
  },
  {
    id: 2,
    type: "tandai-fungsi",
    sentence: "قَرَأَ الْوَلَدُ الْكِتَابَ.",
    words: ["قَرَأَ", "الْوَلَدُ", "الْكِتَابَ"],
    target: "الْكِتَابَ",
    targetLabel: "المفعول به",
    explanation: "«الْكِتَابَ» adalah المفعول به (objek).",
    level: "MTs"
  },
  {
    id: 3,
    type: "tandai-fungsi",
    sentence: "الطَّالِبُ مُجْتَهِدٌ.",
    words: ["الطَّالِبُ", "مُجْتَهِدٌ"],
    target: "مُجْتَهِدٌ",
    targetLabel: "الخبر",
    explanation: "«مُجْتَهِدٌ» adalah الخبر.",
    level: "MA"
  },
  {
    id: 101,
    type: "tandai-fungsi",
    sentence: "فِي الْبَيْتِ طَالِبٌ.",
    words: ["فِي", "الْبَيْتِ", "طَالِبٌ"],
    target: "طَالِبٌ",
    targetLabel: "المبتدأ المؤخر",
    explanation: "«طَالِبٌ» adalah mubtada' muakhkhar karena khabarnya «فِي الْبَيْتِ» didahulukan.",
    level: "MA"
  },
  {
    id: 102,
    type: "tandai-fungsi",
    sentence: "إِنَّ الطَّالِبَ مُجْتَهِدٌ.",
    words: ["إِنَّ", "الطَّالِبَ", "مُجْتَهِدٌ"],
    target: "مُجْتَهِدٌ",
    targetLabel: "خبر إِنَّ",
    explanation: "«مُجْتَهِدٌ» adalah khabar «إِنَّ» yang marfu'.",
    level: "MA"
  },
  {
    id: 103,
    type: "tandai-fungsi",
    sentence: "كَانَ الْجَوُّ جَمِيلًا.",
    words: ["كَانَ", "الْجَوُّ", "جَمِيلًا"],
    target: "الْجَوُّ",
    targetLabel: "اسم كان",
    explanation: "«الْجَوُّ» adalah isim «كَانَ» yang marfu'.",
    level: "MA"
  },
  {
    id: 104,
    type: "tandai-fungsi",
    sentence: "جَاءَ الْمُعَلِّمُ ضَاحِكًا.",
    words: ["جَاءَ", "الْمُعَلِّمُ", "ضَاحِكًا"],
    target: "ضَاحِكًا",
    targetLabel: "الحال",
    explanation: "«ضَاحِكًا» menjelaskan keadaan pelaku ketika datang, jadi ia hal manshub.",
    level: "MA"
  },
  {
    id: 105,
    type: "tandai-fungsi",
    sentence: "قَرَأْتُ كِتَابَ الْمُعَلِّمِ.",
    words: ["قَرَأْتُ", "كِتَابَ", "الْمُعَلِّمِ"],
    target: "الْمُعَلِّمِ",
    targetLabel: "المضاف إليه",
    explanation: "«الْمُعَلِّمِ» adalah mudhaf ilaih (majrur) bagi «كِتَابَ».",
    level: "MA"
  },
  {
    id: 106,
    type: "tandai-fungsi",
    sentence: "جَاءَ الطَّالِبُ الْمُجْتَهِدُ.",
    words: ["جَاءَ", "الطَّالِبُ", "الْمُجْتَهِدُ"],
    target: "الْمُجْتَهِدُ",
    targetLabel: "النعت",
    explanation: "«الْمُجْتَهِدُ» menyifati «الطَّالِبُ» sebagai na'at.",
    level: "MA"
  }
];

// Combine all for easy access
const ALL_NAHWU_QUESTIONS = [
  ...NAHWU_PILIH_IRAB,
  ...NAHWU_BENAR_SALAH,
  ...NAHWU_IDENTIFIKASI_JUMLAH,
  ...NAHWU_TANDAI_FUNGSI
];
