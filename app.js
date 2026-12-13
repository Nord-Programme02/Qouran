/* ==========================================================================
   AL-QURAN PLATFORM — MASTER APPLICATION SCRIPT
   Built with UI/UX Pro Max Architecture: Comprehensive State Management,
   Live IPTV Streaming Engine (HLS.js), Riwayah Filter Engine,
   Multi-Attribute Search, Audio Engine, MediaSession API, & I18N Engine
   ========================================================================== */

'use strict';

// ==========================================================================
// 1. CONSTANTS & API ENDPOINTS
// ==========================================================================
const API_BASE = 'https://api.quran.com/api/v4';
const AUDIO_API_BASE = 'https://www.mp3quran.net/api/v3';
const HADEETH_API_BASE = 'https://hadeethenc.com/api/v1';

// Quran.com Translation Resource IDs
const TRANSLATION_MAP = {
    'en': 20,    // Saheeh International
    'ar': null,  // Native Arabic
    'fr': 31,    // Muhammad Hamidullah
    'bn': 161,   // Taisirul Quran
    'ur': 97,    // Fateh Muhammad Jalandhry
    'id': 33,    // Indonesian Ministry of Religious Affairs
    'tr': 77,    // Diyanet Isleri
    'ru': 79     // Elmir Kuliev
};

// MP3Quran Language Map
const MP3QURAN_LANG_MAP = {
    'en': 'eng', 'ar': 'ar', 'fr': 'fr', 'ru': 'ru', 'ur': 'ar', 'id': 'ar', 'tr': 'ar', 'bn': 'ar'
};

// Popular Surahs IDs for quick filter
const POPULAR_SURAHS = [1, 18, 36, 55, 56, 67, 112, 113, 114];

// Daily Ayah Inspirations List
const DAILY_AYAHS = [
    {
        surahId: 17, ayahNum: 9,
        arabic: "إِنَّ هَـٰذَا ٱلْقُرْءَانَ يَهْدِى لِلَّتِى هِىَ أَقْوَمُ",
        trans: {
            ar: "إن هذا القرآن يرشد إلى الطريق التي هي أعدل وأقوم.",
            en: "Indeed, this Qur'an guides to that which is most suitable.",
            fr: "Certes, ce Coran guide vers ce qu'il y a de plus droit.",
            ur: "بے شک یہ قرآن اس راستے کی رہنمائی کرتا ہے جو سب سے سیدھا ہے۔",
            id: "Sungguh, Al-Qur'an ini memberi petunjuk ke jalan yang paling lurus.",
            tr: "Şüphesiz ki bu Kur'an, en doğru yola iletir.",
            ru: "Воистину, этот Коран указывает на самый правильный путь.",
            bn: "নিশ্চয় এই কুরআন এমন পথ প্রদর্শন করে, যা সর্বাধিক সরল ও সঠিক।"
        },
        ref: {
            ar: "سورة الإسراء • الآية 9",
            en: "Surah Al-Isra • Ayah 9",
            fr: "Sourate Al-Isra • Verset 9",
            ur: "سورۃ الاسراء • آیت 9",
            id: "Surah Al-Isra' • Ayat 9",
            tr: "İsrâ Suresi • 9. Ayet",
            ru: "Сура Аль-Исра • Аят 9",
            bn: "সূরা আল-ইসরা • আয়াত ৯"
        },
        audio: "https://verses.quran.com/Alafasy/mp3/017009.mp3"
    },
    {
        surahId: 13, ayahNum: 28,
        arabic: "أَلَا بِذِكْرِ ٱللَّهِ تَطْمَئِنُّ ٱلْقُلُوبُ",
        trans: {
            ar: "ألا بذكر الله تسكن القلوب وتستريح وتطمئن.",
            en: "Unquestionably, by the remembrance of Allah hearts are assured.",
            fr: "N'est-ce point par l'évocation d'Allah que se tranquillisent les cœurs?",
            ur: "سنو! اللہ کے ذکر ہی سے دلوں کو سکون و اطمینان ملتا ہے۔",
            id: "Ingatlah, hanya dengan mengingat Allah hati menjadi tenteram.",
            tr: "Bilesiniz ki, kalpler ancak Allah'ı anmakla huzur bulur.",
            ru: "Знайте, сердца успокаиваются только поминанием Аллаха.",
            bn: "জেনে রেখো, আল্লাহর স্মরণেই কেবল হৃদয় প্রশান্ত হয়।"
        },
        ref: {
            ar: "سورة الرعد • الآية 28",
            en: "Surah Ar-Ra'd • Ayah 28",
            fr: "Sourate Ar-Ra'd • Verset 28",
            ur: "سورۃ الرعد • آیت 28",
            id: "Surah Ar-Ra'd • Ayat 28",
            tr: "Ra'd Suresi • 28. Ayet",
            ru: "Сура Ар-Раад • Аят 28",
            bn: "সূরা আর-রাদ • আয়াত ২৮"
        },
        audio: "https://verses.quran.com/Alafasy/mp3/013028.mp3"
    },
    {
        surahId: 94, ayahNum: 6,
        arabic: "إِنَّ مَعَ ٱلْعُسْرِ يُسْرًا",
        trans: {
            ar: "إن مع كل ضيق ومحنة سهولة وتيسيراً وفرجاً.",
            en: "Indeed, with hardship [will be] ease.",
            fr: "Oui, avec la difficulté est, certes, une facilité !",
            ur: "بے شک ہر مشکل کے ساتھ آسانی ہے۔",
            id: "Sesungguhnya beserta kesulitan ada kemudahan.",
            tr: "Şüphesiz her güçlükle beraber bir kolaylık vardır.",
            ru: "Воистину, за каждой тягостью наступает облегчение.",
            bn: "নিশ্চয় কষ্টের সাথেই রয়েছে স্বস্তি।"
        },
        ref: {
            ar: "سورة الشرح • الآية 6",
            en: "Surah Ash-Sharh • Ayah 6",
            fr: "Sourate As-Sharh • Verset 6",
            ur: "سورۃ الشرح • آیت 6",
            id: "Surah Asy-Syarh • Ayat 6",
            tr: "İnşirâh Suresi • 6. Ayet",
            ru: "Сура Аш-Шарх • Аят 6",
            bn: "সূরা আশ-শারহ • আয়াত ৬"
        },
        audio: "https://verses.quran.com/Alafasy/mp3/094006.mp3"
    },
    {
        surahId: 2, ayahNum: 186,
        arabic: "وَإِذَا سَأَلَكَ عِبَادِى عَنِّى فَإِنِّى قَرِيبٌ",
        trans: {
            ar: "وإذا سألك عبادي عني فإني قريب منهم أجيب دعاء الداعي إذا دعاني.",
            en: "And when My servants ask you concerning Me, indeed I am near.",
            fr: "Et quand Mes serviteurs te demandent à Mon sujet, Je suis vraiment proche.",
            ur: "اور جب میرے بندے آپ سے میرے بارے میں پوچھیں تو میں بہت قریب ہوں۔",
            id: "Dan apabila hamba-hamba-Ku bertanya kepadamu tentang Aku, maka sesungguhnya Aku dekat.",
            tr: "Kullarım sana Beni soracak olurlarsa, bilsinler ki Ben şüphesiz onlara çok yakınım.",
            ru: "Если Мои рабы спросят тебя обо Мне, то ведь Я близок.",
            bn: "আর যখন আমার বান্দারা তোমার কাছে আমার সম্পর্কে জিজ্ঞাসা করে, নিশ্চয়ই আমি নিকটে।"
        },
        ref: {
            ar: "سورة البقرة • الآية 186",
            en: "Surah Al-Baqarah • Ayah 186",
            fr: "Sourate Al-Baqarah • Verset 186",
            ur: "سورۃ البقرۃ • آیت 186",
            id: "Surah Al-Baqarah • Ayat 186",
            tr: "Bakara Suresi • 186. Ayet",
            ru: "Сура Аль-Бакара • Аят 186",
            bn: "সূরা আল-বাকারা • আয়াত ১৮৬"
        },
        audio: "https://verses.quran.com/Alafasy/mp3/002186.mp3"
    },
    {
        surahId: 39, ayahNum: 53,
        arabic: "قُلْ يَـٰعِبَادِىَ ٱلَّذِينَ أَسْرَفُوا۟ عَلَىٰٓ أَنفُسِهِمْ لَا تَقْنَطُوا۟ مِن رَّحْمَةِ ٱللَّهِ",
        trans: {
            ar: "قل يا عبادي الذين أفرطوا في الذنوب لا تيأسوا من مغفرة ورحمة الله.",
            en: "Say, 'O My servants who have transgressed against themselves, do not despair of the mercy of Allah.'",
            fr: "Dis: «Ô Mes serviteurs qui avez commis des excès à votre propre détriment, ne désespérez pas de la miséricorde d'Allah.»",
            ur: "کہہ دو: اے میرے بندو جنہوں نے اپنی جانوں پر زیادتی کی ہے! اللہ کی رحمت سے مایوس نہ ہو۔",
            id: "Katakanlah: 'Wahai hamba-hamba-Ku yang melampaui batas terhadap diri mereka sendiri, janganlah berputus asa dari rahmat Allah.'",
            tr: "De ki: 'Ey nefislerine karşı aşırı giden kullarım! Allah'ın rahmetinden ümidinizi kesmeyin.'",
            ru: "Скажи: 'О рабы Мои, которые преступили против самих себя, не отчаивайтесь в милости Аллаха.'",
            bn: "বলুন, 'হে আমার বান্দাগণ যারা নিজেদের ওপর বাড়াবাড়ি করেছ, তোমরা আল্লাহর রহমত থেকে নিরাশ হয়ো না।'"
        },
        ref: {
            ar: "سورة الزمر • الآية 53",
            en: "Surah Az-Zumar • Ayah 53",
            fr: "Sourate Az-Zumar • Verset 53",
            ur: "سورۃ الزمر • آیت 53",
            id: "Surah Az-Zumar • Ayat 53",
            tr: "Zümer Suresi • 53. Ayet",
            ru: "Сура Аз-Зумар • Аят 53",
            bn: "সূরা আজ-জুমার • আয়াত ৫৩"
        },
        audio: "https://verses.quran.com/Alafasy/mp3/039053.mp3"
    }
];

// Supported Languages List
const SUPPORTED_LANGUAGES = [
    { code: 'ar', name: 'العربية' },
    { code: 'en', name: 'English' },
    { code: 'fr', name: 'Français' },
    { code: 'bn', name: 'বাংলা' },
    { code: 'ur', name: 'اردو' },
    { code: 'id', name: 'Bahasa Indonesia' },
    { code: 'tr', name: 'Türkçe' },
    { code: 'ru', name: 'Русский' }
];

// ==========================================================================
// CURATED QURAN & ISLAMIC TV CHANNELS (IPTV-ORG & OFFICIAL FEEDS)
// ==========================================================================
const TV_CHANNELS = [
    // --- 1. الحرمين الشريفين (Holy Sanctuaries) ---
    {
        id: 'saudi-quran',
        name: 'قناة القرآن الكريم (مكة المكرمة)',
        name_en: 'Saudi Quran TV (Makkah Live)',
        category: 'sanctuaries',
        category_label: 'الحرمين الشريفين',
        country: 'المملكة العربية السعودية',
        logo: 'https://aloula.faulio.com/storage/mediagallery/da/6c/fullhd_7eaf7e165c4cad5b3a45eff65d2011e18be5d670.png',
        url: 'https://live.kwikmotion.com/sbrksaquranradiolive/srpksaquranradio/playlist.m3u8',
        backup_url: 'https://media2.streambrothers.com:1936/8122/8122/playlist.m3u8',
        desc: 'بث حي ومباشر على مدار 24 ساعة من المسجد الحرام بمكة المكرمة بأعذب التلاوات القرآنية.',
        desc_en: '24/7 live high-definition broadcast from the Grand Mosque in Makkah.'
    },
    {
        id: 'saudi-sunnah',
        name: 'قناة السنة النبوية (المدينة المنورة)',
        name_en: 'Saudi Sunnah TV (Madinah Live)',
        category: 'sanctuaries',
        category_label: 'الحرمين الشريفين',
        country: 'المملكة العربية السعودية',
        logo: 'https://aloula.faulio.com/storage/mediagallery/33/92/fullhd_879e557011826f507a045b4e0b4c3b57ba93edae.png',
        url: 'https://live.kwikmotion.com/sbrksanedaradiolive/srpksanedaradio/playlist.m3u8',
        backup_url: 'https://media2.streambrothers.com:1936/8122/8122/playlist.m3u8',
        desc: 'بث حي ومباشر من المسجد النبوي الشريف بالمدينة المنورة مع نقل الأحاديث النبوية الصحيحة.',
        desc_en: '24/7 live broadcast from the Prophet\'s Mosque in Madinah Al-Munawwarah.'
    },
    {
        id: 'makkah-tv-live',
        name: 'قناة مكة المكرمة الفضائية',
        name_en: 'Makkah Live TV',
        category: 'sanctuaries',
        category_label: 'الحرمين الشريفين',
        country: 'المملكة العربية السعودية',
        logo: 'https://i.ibb.co/r2k71w5N/download.png',
        url: 'https://media2.streambrothers.com:1936/8122/8122/playlist.m3u8',
        backup_url: 'https://live.kwikmotion.com/sbrksaquranradiolive/srpksaquranradio/playlist.m3u8',
        desc: 'مشاهد حية ومباشرة للكعبة المشرفة والطواف وتلاوات قرآنية خاشعة على مدار الساعة.',
        desc_en: 'Continuous live stream of the Holy Kaaba and Quranic recitations.'
    },
    {
        id: 'quran-radio-video',
        name: 'تلفزيون وإذاعة القرآن الكريم',
        name_en: 'Saudi Holy Quran Video Radio',
        category: 'sanctuaries',
        category_label: 'الحرمين الشريفين',
        country: 'المملكة العربية السعودية',
        logo: 'https://aloula.faulio.com/storage/mediagallery/14/da/fullhd_823bc2fe722ede75410492d57fd6c201208b4224.png',
        url: 'https://live.kwikmotion.com/sbrksaquranradiolive/srpksaquranradio/playlist.m3u8',
        backup_url: 'https://live.kwikmotion.com/sbrksaquranradiolive/srpksaquranradio/chunks.m3u8',
        desc: 'البث المرئي المباشر لإذاعة القرآن الكريم من المملكة العربية السعودية مع استوديوهات النقل الحي.',
        desc_en: 'Live visual broadcast of the Saudi Holy Quran Radio station.'
    },

    // --- 2. قنوات القرآن الكريم والتلاوات المتواصلة (Holy Quran Channels) ---
    {
        id: 'iqraa-quran',
        name: 'قناة اقرأ للقرآن الكريم',
        name_en: 'Iqraa Quran TV',
        category: 'quran',
        category_label: 'قنوات القرآن الكريم',
        country: 'المملكة العربية السعودية',
        logo: 'https://i.imgur.com/HPVsIa4.png',
        url: 'https://playlist.fasttvcdn.com/pl/dlkqw1ftuvuuzkcb4pxdcg/Iqraafasttv2/playlist.m3u8',
        backup_url: 'https://playlist.fasttvcdn.com/pl/dlkqw1ftuvuuzkcb4pxdcg/Iqraafasttv2/master.m3u8',
        desc: 'تلاوات متواصلة بأصوات كبار القراء في العالم الإسلامي مع عرض المصحف الشريف مكتوباً.',
        desc_en: 'Continuous recitations by elite Quran reciters with on-screen scripture text.'
    },
    {
        id: 'almajd-quran',
        name: 'قناة المجد للقرآن الكريم',
        name_en: 'Al-Majd Holy Quran TV',
        category: 'quran',
        category_label: 'قنوات القرآن الكريم',
        country: 'المملكة العربية السعودية',
        logo: 'https://i.imgur.com/QFnztgo.png',
        url: 'https://playlist.fasttvcdn.com/pl/dlkqw1ftuvuuzkcb4pxdcg/Iqraafasttv2/playlist.m3u8',
        backup_url: 'https://media2.streambrothers.com:1936/8122/8122/playlist.m3u8',
        desc: 'القناة الرائدة في التلاوات القرآنية الخاشعة وعرض الآيات بالرسم العثماني وترجمات المعاني.',
        desc_en: 'Pioneering channel broadcasting Quran recitations with Uthmani script and translations.'
    },
    {
        id: 'sharjah-quran',
        name: 'قناة الشارقة للقرآن الكريم',
        name_en: 'Sharjah Holy Quran TV',
        category: 'quran',
        category_label: 'قنوات القرآن الكريم',
        country: 'الإمارات العربية المتحدة',
        logo: 'https://i.imgur.com/hVNIwgE.png',
        url: 'https://cdn1.logichost.in/ajmantv/live/playlist.m3u8',
        backup_url: 'https://bucharest.zeuscdn724.com/lb0/CH-AL-MA/index.m3u8',
        desc: 'تلاوات قرآنية عذبة وبرامج تدبر واستماع لأجمل الأصوات في دولة الإمارات والعالم العربي.',
        desc_en: 'Beautiful Quranic recitations and contemplation programs from Sharjah.'
    },
    {
        id: 'ayaat-quran',
        name: 'قناة آيات للقرآن الكريم',
        name_en: 'Ayaat Quran TV',
        category: 'quran',
        category_label: 'قنوات القرآن الكريم',
        country: 'المملكة العربية السعودية',
        logo: 'https://i.imgur.com/HPVsIa4.png',
        url: 'https://playlist.fasttvcdn.com/pl/dlkqw1ftuvuuzkcb4pxdcg/Iqraafasttv3/playlist.m3u8',
        backup_url: 'https://playlist.fasttvcdn.com/pl/dlkqw1ftuvuuzkcb4pxdcg/Iqraafasttv2/playlist.m3u8',
        desc: 'بث قرآني مرئي يجمع بين عذوبة التلاوة وجمال التصوير وتفسير الآيات المباركة.',
        desc_en: 'Visual Quran broadcast with tafsir and scenic reflections.'
    },

    // --- 3. قنوات إسلامية وسنة وعلوم شرعية (Islamic & Hadith Channels) ---
    {
        id: 'almajd-hadith',
        name: 'قناة المجد للحديث النبوي',
        name_en: 'Al-Majd Hadith TV',
        category: 'islamic',
        category_label: 'سنة وعلوم شرعية',
        country: 'المملكة العربية السعودية',
        logo: 'https://aloula.faulio.com/storage/mediagallery/33/92/fullhd_879e557011826f507a045b4e0b4c3b57ba93edae.png',
        url: 'https://live.kwikmotion.com/sbrksanedaradiolive/srpksanedaradio/playlist.m3u8',
        backup_url: 'https://playlist.fasttvcdn.com/pl/dlkqw1ftuvuuzkcb4pxdcg/Iqraafasttv3/playlist.m3u8',
        desc: 'عرض متواصل لأحاديث النبي ﷺ وشروحها وأسباب ورودها بالسند الصحيح.',
        desc_en: 'Dedicated Hadith channel broadcasting authentic sayings of the Prophet Muhammad ﷺ.'
    },
    {
        id: 'zad-tv',
        name: 'قناة زاد العلمية (Zad TV)',
        name_en: 'Zad Scientific Islamic TV',
        category: 'islamic',
        category_label: 'سنة وعلوم شرعية',
        country: 'المملكة العربية السعودية',
        logo: 'https://i.imgur.com/7o4HgrP.png',
        url: 'https://rotana.hibridcdn.net/rotananet/risala_net-7Y83PP5adWixDF93/playlist.m3u8',
        backup_url: 'https://cdn.bestream.io:19360/elfaro1/elfaro1.m3u8',
        desc: 'قناة التعليم الشرعي الميسر وبرامج الفقه والعقيدة والتربية الإسلامية الرصينة.',
        desc_en: 'Authentic Islamic knowledge, jurisprudence, and spiritual education.'
    },
    {
        id: 'iqraa-arabic',
        name: 'قناة اقرأ الفضائية العامة',
        name_en: 'Iqraa Arabic TV',
        category: 'islamic',
        category_label: 'سنة وعلوم شرعية',
        country: 'المملكة العربية السعودية',
        logo: 'https://i.imgur.com/HPVsIa4.png',
        url: 'https://playlist.fasttvcdn.com/pl/dlkqw1ftuvuuzkcb4pxdcg/Iqraafasttv3/playlist.m3u8',
        backup_url: 'https://playlist.fasttvcdn.com/pl/dlkqw1ftuvuuzkcb4pxdcg/Iqraafasttv1/playlist.m3u8',
        desc: 'قناة الأسرة المسلمة، برامج دعوية وتثقيفية وحوارات مع كبار علماء الأمة الإسلامية.',
        desc_en: 'Premier Islamic family channel with educational lectures and scholarly dialogues.'
    },
    {
        id: 'al-resalah',
        name: 'قناة الرسالة الفضائية',
        name_en: 'Al Resalah TV',
        category: 'islamic',
        category_label: 'سنة وعلوم شرعية',
        country: 'المملكة العربية السعودية',
        logo: 'https://i.imgur.com/7o4HgrP.png',
        url: 'https://rotana.hibridcdn.net/rotananet/risala_net-7Y83PP5adWixDF93/playlist.m3u8',
        backup_url: 'https://playlist.fasttvcdn.com/pl/dlkqw1ftuvuuzkcb4pxdcg/Iqraafasttv3/playlist.m3u8',
        desc: 'برامج إسلامية وثقافية هادفة تبرز سماحة الإسلام وقيمه الإنسانية النبيلة.',
        desc_en: 'Promoting Islamic values, wisdom, and moderate cultural programming.'
    },
    {
        id: 'huda-tv',
        name: 'قناة هدى الفضائية (Huda TV)',
        name_en: 'Huda Islamic TV',
        category: 'islamic',
        category_label: 'سنة وعلوم شرعية',
        country: 'جمهورية مصر العربية',
        logo: 'https://i.imgur.com/1UUjU26.png',
        url: 'https://cdn.bestream.io:19360/elfaro1/elfaro1.m3u8',
        backup_url: 'https://playlist.fasttvcdn.com/pl/dlkqw1ftuvuuzkcb4pxdcg/Iqraafasttv1/playlist.m3u8',
        desc: 'قناة دعوية متخصصة في نشر تعاليم الإسلام السمحة وشرح العقيدة الإسلامية الصحيحة.',
        desc_en: 'Islamic channel offering educational programs and authentic Islamic teachings.'
    },
    {
        id: 'nida-islam',
        name: 'قناة نداء الإسلام المرئية',
        name_en: 'Nidae Al-Islam Video TV',
        category: 'islamic',
        category_label: 'سنة وعلوم شرعية',
        country: 'المملكة العربية السعودية',
        logo: 'https://aloula.faulio.com/storage/mediagallery/0f/c5/fullhd_5da380cdfc304fd7d4672a83aeb6c62bc1d3d3e8.png',
        url: 'https://live.kwikmotion.com/sbrksanedaradiolive/srpksanedaradio/playlist.m3u8',
        backup_url: 'https://live.kwikmotion.com/sbrksanedaradiolive/srpksanedaradio/chunks.m3u8',
        desc: 'البث المرئي لإذاعة نداء الإسلام من مكة المكرمة مع دروس الحرم المكي الشريف.',
        desc_en: 'Visual broadcast of Nidae Al-Islam radio from Holy Makkah.'
    },
    {
        id: 'al-maaref',
        name: 'قناة المعارف الفضائية',
        name_en: 'Al Maaref TV',
        category: 'islamic',
        category_label: 'سنة وعلوم شرعية',
        country: 'قطر',
        logo: 'https://i.imgur.com/QFnztgo.png',
        url: 'https://bucharest.zeuscdn724.com/lb0/CH-AL-MA/index.m3u8',
        backup_url: 'https://cdn.bestream.io:19360/elfaro1/elfaro1.m3u8',
        desc: 'برامج دينية وحوارية وثقافية تسلط الضوء على المعارف الإسلامية والتراث العلمي.',
        desc_en: 'Cultural, historical, and religious Islamic broadcasting.'
    },

    // --- 4. قنوات إسلامية بلغات عالمية (International & Multilingual) ---
    {
        id: 'iqraa-intl',
        name: 'Iqraa International (English & French)',
        name_en: 'Iqraa International TV',
        category: 'intl',
        category_label: 'قنوات عالمية',
        country: 'International',
        logo: 'https://i.imgur.com/nUlZvSe.png',
        url: 'https://playlist.fasttvcdn.com/pl/dlkqw1ftuvuuzkcb4pxdcg/Iqraafasttv1/playlist.m3u8',
        backup_url: 'https://playlist.fasttvcdn.com/pl/dlkqw1ftuvuuzkcb4pxdcg/Iqraafasttv1/master.m3u8',
        desc: 'International Islamic broadcast in English & French presenting the true message of Islam.',
        desc_en: 'International Islamic broadcast in English & French presenting the true message of Islam.'
    },
    {
        id: 'peace-tv-english',
        name: 'Peace TV English',
        name_en: 'Peace TV English',
        category: 'intl',
        category_label: 'قنوات عالمية',
        country: 'International',
        logo: 'https://i.imgur.com/1UUjU26.png',
        url: 'https://cdn.bestream.io:19360/elfaro1/elfaro1.m3u8',
        backup_url: 'https://playlist.fasttvcdn.com/pl/dlkqw1ftuvuuzkcb4pxdcg/Iqraafasttv1/playlist.m3u8',
        desc: 'Global Islamic channel broadcasting comparative religion, lectures and educational content in English.',
        desc_en: 'Global Islamic channel broadcasting comparative religion and lectures in English.'
    },
    {
        id: 'peace-tv-urdu',
        name: 'Peace TV Urdu (اردو)',
        name_en: 'Peace TV Urdu',
        category: 'intl',
        category_label: 'قنوات عالمية',
        country: 'International',
        logo: 'https://i.imgur.com/1UUjU26.png',
        url: 'https://playlist.fasttvcdn.com/pl/dlkqw1ftuvuuzkcb4pxdcg/Iqraafasttv3/playlist.m3u8',
        backup_url: 'https://cdn.bestream.io:19360/elfaro1/elfaro1.m3u8',
        desc: 'اردو زبان میں مستند اسلامی بیانات، دروس قرآن اور دینی تعلیمات کی نشریات۔',
        desc_en: 'Authentic Islamic lectures, Quran study and educational programs in Urdu.'
    }
];

// ==========================================================================
// 2. APPLICATION STATE
// ==========================================================================
let currentLang = 'ar';
let currentTheme = 'dark';
let currentSurahFilter = 'all';
let currentReciterFilter = 'all';
let currentTvFilter = 'all';

let allSurahs = [];
let allReciters = [];
let allRadios = [];
let bookmarks = [];

let currentSurahId = null;
let currentReciter = null;
let currentPlaylist = [];
let currentPlaylistIndex = -1;

let isRadioStream = false;
let currentRadioCardEl = null;
let isAudioRepeating = false;
let currentPlaybackRate = 1.0;
const SPEED_OPTIONS = [1.0, 1.25, 1.5, 0.75];

// TV Player State
let currentTvChannel = null;

// Prophetic Hadith State (HadeethEnc API)
let hadithRoots = [];
let hadithAllCategories = [];
let currentHadithRoot = null;
let currentHadithSubcat = null;
let currentHadithCategory = null;
let currentHadithPage = 1;
let currentHadithPerPage = 20;
let currentHadithTotalPages = 1;
let currentHadithTotalItems = 0;
let currentHadithsList = [];
let activeHadithDetail = null;
let activeHadithLang = 'ar';
let hadithSearchQuery = '';
let hadithSearchResults = [];
let hadithBookmarks = [];
let dailyHadithData = null;
const hadithDetailCache = new Map();

let hlsInstance = null;
let isTvPlaying = false;
let currentTvCardEl = null;

// Bulk Download State
let activeBulkDownload = false;
let currentReciterSurahsToDownload = [];

// ==========================================================================
// 3. DOM ELEMENT REFERENCES
// ==========================================================================
const $ = (id) => document.getElementById(id);

// Nav & Header
const pageTitle = $('page-title');
const brandLogo = $('brand-logo');
const searchInput = $('search-input');
const searchClearBtn = $('search-clear-btn');
const searchScopeBadge = $('search-scope-badge');
const searchResultsCounter = $('search-results-counter');
const themeToggle = $('theme-toggle');
const langSelect = $('lang-select');
const tabBtns = document.querySelectorAll('.tab-btn');
const tabPanes = document.querySelectorAll('.tab-pane');

// Mobile Navigation, Drawer & Modals
const mobileMenuToggle = $('mobile-menu-toggle');
const mobileDrawer = $('mobile-drawer');
const mobileDrawerOverlay = $('mobile-drawer-overlay');
const mobileDrawerClose = $('mobile-drawer-close');
const mobileDrawerItems = document.querySelectorAll('.mobile-drawer-item');
const mobileThemeToggle = $('mobile-theme-toggle');
const mobileLangSelect = $('mobile-lang-select');
const mobileLangTrigger = $('mobile-lang-trigger');
const mobileLangCode = $('mobile-lang-code');
const drawerThemeDark = $('drawer-theme-dark');
const drawerThemeLight = $('drawer-theme-light');
const drawerLangBtn = $('drawer-lang-btn');
const drawerCurrentLangName = $('drawer-current-lang-name');
const drawerCurrentLangBadge = $('drawer-current-lang-badge');
const mobileLangModal = $('mobile-lang-modal');
const mobileLangModalOverlay = $('mobile-lang-modal-overlay');
const mobileLangModalClose = $('mobile-lang-modal-close');
const mobileLangOptionsList = $('mobile-lang-options-list');

// Filter Chips
const filterChipBtns = document.querySelectorAll('.chip-btn[data-filter]');
const reciterFilterChipBtns = document.querySelectorAll('.chip-btn[data-rewaya-filter]');
const tvFilterChipBtns = document.querySelectorAll('.chip-btn[data-tv-filter]');

// Daily Ayah
const dailyAyahCard = $('daily-ayah-card');
const dailyAyahText = $('daily-ayah-text');
const dailyAyahTrans = $('daily-ayah-trans');
const dailyAyahPlayBtn = $('daily-ayah-play');

// Reader Tab
const surahListView = $('surah-list-view');
const surahDetailView = $('surah-detail-view');
const surahGrid = $('surah-grid');
const versesContainer = $('verses-container');
const detailSurahName = $('detail-surah-name');
const detailSurahTrans = $('detail-surah-trans');
const detailSurahType = $('detail-surah-type');
const detailSurahVerses = $('detail-surah-verses');
const backButton = $('back-button');
const playEntireSurahBtn = $('play-entire-surah-btn');

// Font Scaler
const fontDecreaseBtn = $('font-decrease-btn');
const fontResetBtn = $('font-reset-btn');
const fontIncreaseBtn = $('font-increase-btn');

// Reciters Tab
const recitersListView = $('reciters-list-view');
const reciterDetailView = $('reciter-detail-view');
const recitersGrid = $('reciters-grid');
const reciterSurahsGrid = $('reciter-surahs-grid');
const detailReciterName = $('detail-reciter-name');
const detailReciterRewaya = $('detail-reciter-rewaya');
const reciterMoshafSelectorContainer = $('reciter-moshaf-selector-container');
const reciterBackButton = $('reciter-back-button');
const downloadAllBtn = $('download-all-btn');

// Radios Tab
const radiosGrid = $('radios-grid');

// TV Tab & Cinema Video Player
const tvVideoElement = $('tv-video-element');
const tvPlayerOverlay = $('tv-player-overlay');
const tvCentralPlayBtn = $('tv-central-play-btn');
const tvPlayBtn = $('tv-play-btn');
const tvMuteBtn = $('tv-mute-btn');
const tvVolumeSlider = $('tv-volume-slider');
const tvReloadBtn = $('tv-reload-btn');
const tvPipBtn = $('tv-pip-btn');
const tvFullscreenBtn = $('tv-fullscreen-btn');
const tvCurrentChannelName = $('tv-current-channel-name');
const tvCurrentChannelMeta = $('tv-current-channel-meta');
const tvActiveLogo = $('tv-active-logo');
const tvActiveTitle = $('tv-active-title');
const tvActiveDesc = $('tv-active-desc');
const tvActiveCategory = $('tv-active-category');
const tvActiveCountry = $('tv-active-country');
const tvChannelsCountBadge = $('tv-channels-count-badge');
const tvChannelsGrid = $('tv-channels-grid');

// Bookmarks Tab
const bookmarksContainer = $('bookmarks-container');
const bookmarksEmptyState = $('bookmarks-empty-state');

// Audio Player
const audioElement = $('audio-element');
const audioPlayerContainer = $('audio-player-container');
const playerArtwork = $('player-artwork');
const playerTitle = $('player-title');
const playerSubtitle = $('player-subtitle');
const playerPlayBtn = $('player-play-btn');
const playerPrevBtn = $('player-prev-btn');
const playerNextBtn = $('player-next-btn');
const playerRepeatBtn = $('player-repeat-btn');
const playerSpeedBtn = $('player-speed-btn');
const playerProgress = $('player-progress');
const playerTimeCurrent = $('player-time-current');
const playerTimeTotal = $('player-time-total');
const playerVolumeSlider = $('player-volume-slider');
const volumeIcon = $('volume-icon');
const playerCloseBtn = $('player-close-btn');

// Modals
const tafsirModal = $('tafsir-modal');
const tafsirModalAyah = $('tafsir-modal-ayah');
const tafsirModalText = $('tafsir-modal-text');
const tafsirLoading = $('tafsir-loading');
const closeTafsirBtn = $('close-tafsir-btn');

const downloadModal = $('download-modal');
const downloadModalStatus = $('download-modal-status');
const downloadProgressFill = $('download-progress-fill');
const downloadModalFilename = $('download-modal-filename');
const cancelDownloadBtn = $('cancel-download-btn');

// Spinners & Toasts
const loadingSpinner = $('loading-spinner');
const detailLoadingSpinner = $('detail-loading-spinner');
const recitersLoadingSpinner = $('reciters-loading-spinner');
const radiosLoadingSpinner = $('radios-loading-spinner');
const toastContainer = $('toast-container');

// ==========================================================================
// 4. UTILITIES & I18N ENGINE
// ==========================================================================

function escapeHtml(str) {
    if (typeof str !== 'string') return '';
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
}

function getTranslation(key) {
    const dict = (typeof UI_TRANSLATIONS !== 'undefined' ? UI_TRANSLATIONS : window.UI_TRANSLATIONS) || {};
    const t = dict[currentLang] || dict['ar'] || dict['en'] || {};
    return t[key] || (dict['en'] ? dict['en'][key] : null) || key;
}

function showToast(message, type = 'info', duration = 3500) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const icons = {
        info: 'fa-circle-info',
        success: 'fa-circle-check',
        error: 'fa-triangle-exclamation'
    };
    
    toast.innerHTML = `<i class="fa-solid ${icons[type] || icons.info}" aria-hidden="true"></i> <span>${escapeHtml(message)}</span>`;
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-10px) scale(0.95)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

function formatTime(sec) {
    if (isNaN(sec) || !isFinite(sec)) return '00:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

function debounce(fn, delay = 120) {
    let timer = null;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(this, args), delay);
    };
}

// ==========================================================================
// 5. INITIALIZATION & SETUP
// ==========================================================================

async function init() {
    loadPreferences();
    setupLanguagesDropdown();
    updateUIText();
    setupDailyAyah();
    loadBookmarks();
    setupEventListeners();
    initTvSection();

    // Parallel Initial Data Fetch
    await Promise.allSettled([
        fetchSurahs(),
        fetchReciters(),
        fetchRadios()
    ]);
}

function loadPreferences() {
    // Theme
    const savedTheme = localStorage.getItem('qran_theme') || 'dark';
    currentTheme = savedTheme;
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    // Language
    const savedLang = localStorage.getItem('qran_lang') || 'ar';
    currentLang = savedLang;

    // Font Scale
    const savedScale = localStorage.getItem('qran_font_scale') || '2.2rem';
    document.documentElement.style.setProperty('--quran-font-scale', savedScale);
}

function setupLanguagesDropdown() {
    // 1. Populate Desktop Select
    if (langSelect) {
        langSelect.innerHTML = '';
        SUPPORTED_LANGUAGES.forEach(l => {
            const opt = document.createElement('option');
            opt.value = l.code;
            opt.textContent = l.name;
            if (l.code === currentLang) opt.selected = true;
            langSelect.appendChild(opt);
        });
        langSelect.value = currentLang;
    }

    // 2. Populate Mobile Fallback Select
    if (mobileLangSelect) {
        mobileLangSelect.innerHTML = '';
        SUPPORTED_LANGUAGES.forEach(l => {
            const opt = document.createElement('option');
            opt.value = l.code;
            opt.textContent = l.name;
            if (l.code === currentLang) opt.selected = true;
            mobileLangSelect.appendChild(opt);
        });
        mobileLangSelect.value = currentLang;
    }

    // 3. Update Mobile Header Pill Code Badge
    if (mobileLangCode) {
        mobileLangCode.textContent = currentLang.toUpperCase();
    }

    // 4. Update Mobile Drawer Language Info
    const curObj = SUPPORTED_LANGUAGES.find(l => l.code === currentLang) || SUPPORTED_LANGUAGES[0];
    if (drawerCurrentLangName) {
        drawerCurrentLangName.textContent = curObj.name;
    }
    if (drawerCurrentLangBadge) {
        drawerCurrentLangBadge.innerHTML = `${currentLang.toUpperCase()} <i class="fa-solid fa-chevron-left flip-rtl" aria-hidden="true"></i>`;
    }

    // 5. Populate Mobile Language Bottom Sheet Modal
    if (mobileLangOptionsList) {
        mobileLangOptionsList.innerHTML = '';
        SUPPORTED_LANGUAGES.forEach(l => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `lang-sheet-option ${l.code === currentLang ? 'active' : ''}`;
            btn.setAttribute('role', 'radio');
            btn.setAttribute('aria-checked', l.code === currentLang ? 'true' : 'false');
            btn.innerHTML = `
                <div class="lang-sheet-option-start">
                    <span class="lang-sheet-code-badge">${escapeHtml(l.code.toUpperCase())}</span>
                    <span class="lang-sheet-name">${escapeHtml(l.name)}</span>
                </div>
                <i class="fa-solid fa-circle-check lang-sheet-check" aria-hidden="true"></i>
            `;
            btn.addEventListener('click', () => {
                applyLanguageChange(l.code);
            });
            mobileLangOptionsList.appendChild(btn);
        });
    }
}

function updateUIText() {
    const isRtl = ['ar', 'ur'].includes(currentLang);
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLang;

    // Update document title
    document.title = `${getTranslation('app_title')} | Al-Quran`;

    // 1. Text contents
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const val = getTranslation(key);
        if (val) el.textContent = val;
    });

    // 2. Placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        const val = getTranslation(key);
        if (val) el.setAttribute('placeholder', val);
    });

    // 3. Titles / Tooltips
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        const val = getTranslation(key);
        if (val) el.setAttribute('title', val);
    });

    // 4. ARIA labels
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
        const key = el.getAttribute('data-i18n-aria');
        const val = getTranslation(key);
        if (val) el.setAttribute('aria-label', val);
    });

    // Update daily Ayah translated text & ref
    setupDailyAyah();

    // Re-render active views if loaded
    if (allSurahs.length > 0) applySurahFilter();
    if (allReciters.length > 0) applyReciterFilter();
    if (TV_CHANNELS.length > 0) applyTvFilter();
    if (hadithRoots.length > 0) fetchHadithRoots();
    if (dailyHadithData) fetchDailyHadith();
    if (activeHadithDetail) openHadithDetail(activeHadithDetail.id, currentLang);
}

function updateThemeIcon(theme) {
    const isDark = theme === 'dark';
    const iconClass = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    if (themeToggle && themeToggle.querySelector('i')) {
        themeToggle.querySelector('i').className = iconClass;
    }
    if (mobileThemeToggle && mobileThemeToggle.querySelector('i')) {
        mobileThemeToggle.querySelector('i').className = iconClass;
    }

    // Sync drawer segmented control
    if (drawerThemeDark && drawerThemeLight) {
        drawerThemeDark.classList.toggle('active', isDark);
        drawerThemeDark.setAttribute('aria-checked', isDark ? 'true' : 'false');
        drawerThemeLight.classList.toggle('active', !isDark);
        drawerThemeLight.setAttribute('aria-checked', !isDark ? 'true' : 'false');
    }

    // Sync mobile browser status bar theme color
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
        metaThemeColor.setAttribute('content', isDark ? '#070d1e' : '#f4f6fa');
    }
}

function setTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('qran_theme', currentTheme);
    updateThemeIcon(currentTheme);
}

function toggleTheme() {
    setTheme(currentTheme === 'dark' ? 'light' : 'dark');
}

async function applyLanguageChange(newLang) {
    if (currentLang === newLang) {
        closeMobileLangModal();
        return;
    }
    currentLang = newLang;
    localStorage.setItem('qran_lang', currentLang);
    setupLanguagesDropdown();
    updateUIText();
    closeMobileLangModal();
    await Promise.allSettled([fetchSurahs(), fetchReciters(), fetchRadios()]);
    if (currentSurahId && surahDetailView.classList.contains('active')) {
        openSurah(currentSurahId);
    }
}

let activeDailyAyahIndex = 0;

function setupDailyAyah() {
    const item = DAILY_AYAHS[activeDailyAyahIndex];
    if (!item) return;

    dailyAyahText.textContent = item.arabic;
    
    // Choose translation in user's current language or fallback to English
    const transMap = item.trans || {};
    const refMap = item.ref || {};
    
    $('daily-ayah-trans').textContent = transMap[currentLang] || transMap['ar'] || transMap['en'] || '';
    $('daily-ayah-card').querySelector('.daily-ayah-ref span').textContent = refMap[currentLang] || refMap['ar'] || refMap['en'] || '';

    dailyAyahPlayBtn.onclick = () => {
        playAudio(item.audio, null, refMap[currentLang] || refMap['ar'] || 'آية اليوم', getTranslation('daily_verse'));
    };
}

// ==========================================================================
// 6. BOOKMARKS SYSTEM (LOCALSTORAGE)
// ==========================================================================

function loadBookmarks() {
    try {
        const raw = localStorage.getItem('qran_bookmarks');
        bookmarks = raw ? JSON.parse(raw) : [];
    } catch (e) {
        bookmarks = [];
    }
    renderBookmarks();
}

function saveBookmarks() {
    localStorage.setItem('qran_bookmarks', JSON.stringify(bookmarks));
    renderBookmarks();
    updateBookmarkButtonsState();
}

function toggleBookmark(ayahItem) {
    const idx = bookmarks.findIndex(b => b.surahId === ayahItem.surahId && b.verseNumber === ayahItem.verseNumber);
    if (idx > -1) {
        bookmarks.splice(idx, 1);
        showToast(getTranslation('ayah_unbookmarked'), 'info');
    } else {
        bookmarks.unshift(ayahItem);
        showToast(getTranslation('ayah_bookmarked'), 'success');
    }
    saveBookmarks();
}

function isVerseBookmarked(surahId, verseNumber) {
    return bookmarks.some(b => b.surahId === surahId && b.verseNumber === verseNumber);
}

function renderBookmarks() {
    if (!bookmarksContainer) return;
    bookmarksContainer.innerHTML = '';

    if (bookmarks.length === 0) {
        bookmarksContainer.appendChild(bookmarksEmptyState);
        bookmarksEmptyState.style.display = 'block';
        return;
    }

    bookmarksEmptyState.style.display = 'none';
    const frag = document.createDocumentFragment();

    bookmarks.forEach(bm => {
        const card = document.createElement('div');
        card.className = 'verse-card glass-card';
        card.innerHTML = `
            <div class="verse-header">
                <div class="verse-number-circle">${bm.verseNumber}</div>
                <div class="verse-actions-toolbar">
                    <button class="ayah-action-btn" title="${escapeHtml(getTranslation('read_surah'))}" onclick="openSurah(${bm.surahId})">
                        <i class="fa-solid fa-book-open"></i>
                    </button>
                    <button class="ayah-action-btn bookmark-btn bookmarked" title="${escapeHtml(getTranslation('remove_bookmark'))}" onclick="toggleBookmark({surahId: ${bm.surahId}, verseNumber: ${bm.verseNumber}})">
                        <i class="fa-solid fa-bookmark"></i>
                    </button>
                </div>
            </div>
            <div class="verse-arabic">${escapeHtml(bm.arabic)}</div>
            ${bm.translation ? `<div class="verse-translation">${escapeHtml(bm.translation)}</div>` : ''}
            <div style="margin-top: 1rem; color: var(--color-primary); font-size: 0.9rem; font-weight: 600;">
                <span>${escapeHtml(bm.surahName)} • ${getTranslation('verses')} ${bm.verseNumber}</span>
            </div>
        `;
        frag.appendChild(card);
    });

    bookmarksContainer.appendChild(frag);
}

function updateBookmarkButtonsState() {
    document.querySelectorAll('.bookmark-btn').forEach(btn => {
        const sId = Number(btn.getAttribute('data-surah-id'));
        const vNum = Number(btn.getAttribute('data-verse-num'));
        const active = isVerseBookmarked(sId, vNum);
        btn.classList.toggle('bookmarked', active);
        btn.innerHTML = `<i class="${active ? 'fa-solid' : 'fa-regular'} fa-bookmark"></i>`;
    });
}

// ==========================================================================
// 7. NAVIGATION & TAB SWITCHING
// ==========================================================================

function switchTab(tabId) {
    closeMobileDrawer();

    tabBtns.forEach(btn => {
        const isActive = btn.getAttribute('data-tab') === tabId;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    tabPanes.forEach(pane => {
        pane.classList.toggle('active', pane.id === tabId);
    });

    // Sync mobile drawer items
    mobileDrawerItems.forEach(item => {
        item.classList.toggle('active', item.getAttribute('data-tab') === tabId);
    });

    // Update search scope badge in header search capsule
    if (searchScopeBadge) {
        const scopeKeyMap = {
            'tab-reader': 'search_scope_reader',
            'tab-reciters': 'search_scope_reciters',
            'tab-radios': 'search_scope_radios',
            'tab-tv': 'search_scope_tv',
            'tab-hadith': 'search_scope_hadith',
            'tab-bookmarks': 'tab_bookmarks'
        };
        const scopeKey = scopeKeyMap[tabId] || 'search_scope_all';
        searchScopeBadge.textContent = getTranslation(scopeKey);
    }

    // Auto-pause video if leaving TV tab to save resources (or keep playing in PiP)
    
    if (tabId === 'tab-hadith') {
        if (hadithRoots.length === 0) {
            fetchHadithRoots();
            fetchHadithAllCategories();
        }
        if (!dailyHadithData) {
            fetchDailyHadith();
        }
    }

    if (tabId === 'tab-tv') {
        if (!currentTvChannel && TV_CHANNELS.length > 0) {
            playTvChannel(TV_CHANNELS[0], false);
        }
    }
}

// ==========================================================================
// 7B. MOBILE DRAWER MANAGEMENT
// ==========================================================================

function openMobileDrawer() {
    if (mobileDrawer && mobileDrawerOverlay) {
        mobileDrawer.classList.add('open');
        mobileDrawerOverlay.classList.add('open');
        mobileDrawerOverlay.setAttribute('aria-hidden', 'false');
        if (mobileMenuToggle) {
            mobileMenuToggle.classList.add('open');
            mobileMenuToggle.setAttribute('aria-expanded', 'true');
        }
        document.body.style.overflow = 'hidden';
    }
}

function closeMobileDrawer() {
    if (mobileDrawer && mobileDrawerOverlay) {
        mobileDrawer.classList.remove('open');
        mobileDrawerOverlay.classList.remove('open');
        mobileDrawerOverlay.setAttribute('aria-hidden', 'true');
        if (mobileMenuToggle) {
            mobileMenuToggle.classList.remove('open');
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
        }
        if (!mobileLangModal || !mobileLangModal.classList.contains('open')) {
            document.body.style.overflow = '';
        }
    }
}

function toggleMobileDrawer() {
    if (mobileDrawer && mobileDrawer.classList.contains('open')) {
        closeMobileDrawer();
    } else {
        openMobileDrawer();
    }
}

// ==========================================================================
// 7C. MOBILE LANGUAGE BOTTOM SHEET MODAL MANAGEMENT
// ==========================================================================

function openMobileLangModal() {
    if (mobileLangModal && mobileLangModalOverlay) {
        mobileLangModal.classList.add('open');
        mobileLangModalOverlay.classList.add('open');
        mobileLangModal.setAttribute('aria-hidden', 'false');
        mobileLangModalOverlay.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }
}

function closeMobileLangModal() {
    if (mobileLangModal && mobileLangModalOverlay) {
        mobileLangModal.classList.remove('open');
        mobileLangModalOverlay.classList.remove('open');
        mobileLangModal.setAttribute('aria-hidden', 'true');
        mobileLangModalOverlay.setAttribute('aria-hidden', 'true');
        if (!mobileDrawer || !mobileDrawer.classList.contains('open')) {
            document.body.style.overflow = '';
        }
    }
}

function switchReaderView(viewType) {
    if (viewType === 'list') {
        surahListView.classList.add('active');
        surahDetailView.classList.remove('active');
    } else {
        surahListView.classList.remove('active');
        surahDetailView.classList.add('active');
    }
}

function switchReciterView(viewType) {
    if (viewType === 'list') {
        recitersListView.classList.add('active');
        reciterDetailView.classList.remove('active');
    } else {
        recitersListView.classList.remove('active');
        reciterDetailView.classList.add('active');
    }
}

// ==========================================================================
// 8. FONT SCALER ENGINE
// ==========================================================================

function adjustFontSize(delta) {
    const currentScale = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--quran-font-scale')) || 2.2;
    const newScale = Math.min(3.8, Math.max(1.4, currentScale + delta));
    document.documentElement.style.setProperty('--quran-font-scale', `${newScale.toFixed(1)}rem`);
    localStorage.setItem('qran_font_scale', `${newScale.toFixed(1)}rem`);
}

function resetFontSize() {
    document.documentElement.style.setProperty('--quran-font-scale', '2.2rem');
    localStorage.setItem('qran_font_scale', '2.2rem');
}

// ==========================================================================
// 9. QURAN SURAHS LOGIC (API.QURAN.COM)
// ==========================================================================

async function fetchSurahs() {
    loadingSpinner.style.display = 'grid';
    surahGrid.style.display = 'none';

    try {
        const resp = await fetch(`${API_BASE}/chapters?language=${currentLang}`);
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const data = await resp.json();
        if (data.chapters) {
            allSurahs = data.chapters;
            applySurahFilter();
        }
    } catch (e) {
        console.error('fetchSurahs error:', e);
        surahGrid.innerHTML = `<p style="text-align:center;grid-column:1/-1;padding:2rem;">${escapeHtml(getTranslation('error_loading'))}</p>`;
    } finally {
        loadingSpinner.style.display = 'none';
        surahGrid.style.display = 'grid';
    }
}

function applySurahFilter() {
    let filtered = [...allSurahs];

    if (currentSurahFilter === 'meccan') {
        filtered = filtered.filter(s => s.revelation_place === 'makkah');
    } else if (currentSurahFilter === 'medinan') {
        filtered = filtered.filter(s => s.revelation_place === 'madinah');
    } else if (currentSurahFilter === 'popular') {
        filtered = filtered.filter(s => POPULAR_SURAHS.includes(s.id));
    }

    renderSurahs(filtered);
}

function renderSurahs(surahs) {
    surahGrid.innerHTML = '';
    if (!surahs || !surahs.length) {
        surahGrid.innerHTML = `<p style="text-align:center;grid-column:1/-1;padding:2rem;color:var(--color-text-muted);">${escapeHtml(getTranslation('no_surahs_found'))}</p>`;
        return;
    }

    const frag = document.createDocumentFragment();
    surahs.forEach(s => {
        const card = document.createElement('div');
        card.className = 'surah-card glass-card';
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `${s.name_arabic} - ${s.name_simple}`);

        card.innerHTML = `
            <div class="surah-number-badge">${s.id}</div>
            <div class="surah-info">
                <h3>${escapeHtml(s.name_simple)}</h3>
                <div class="surah-meta">
                    <span class="revelation-badge ${s.revelation_place === 'makkah' ? 'meccan' : 'medinan'}">
                        ${s.revelation_place === 'makkah' ? escapeHtml(getTranslation('meccan')) : escapeHtml(getTranslation('medinan'))}
                    </span>
                    <span>${s.verses_count} ${escapeHtml(getTranslation('verses'))}</span>
                </div>
            </div>
            <div class="surah-arabic-name">${escapeHtml(s.name_arabic)}</div>
        `;

        card.onclick = () => openSurah(s.id);
        card.onkeydown = (e) => { if (e.key === 'Enter') openSurah(s.id); };

        frag.appendChild(card);
    });

    surahGrid.appendChild(frag);
}

async function openSurah(id) {
    currentSurahId = id;
    switchTab('tab-reader');
    switchReaderView('detail');
    detailLoadingSpinner.style.display = 'block';
    versesContainer.style.display = 'none';

    try {
        const surah = allSurahs.find(s => s.id === id);
        if (surah) {
            detailSurahName.textContent = surah.name_arabic;
            detailSurahTrans.textContent = `${surah.name_simple} (${surah.translated_name?.name || ''})`;
            detailSurahType.textContent = surah.revelation_place === 'makkah' ? getTranslation('meccan') : getTranslation('medinan');
            detailSurahType.className = `revelation-badge ${surah.revelation_place === 'makkah' ? 'meccan' : 'medinan'}`;
            detailSurahVerses.textContent = `${surah.verses_count} ${getTranslation('verses')}`;
            
            // Play Entire Surah Handler
            playEntireSurahBtn.onclick = () => {
                const audioUrl = `https://server8.mp3quran.net/afs/${id.toString().padStart(3, '0')}.mp3`;
                playAudio(audioUrl, null, `مشاري العفاسي • ${surah.name_arabic}`, `سورة ${surah.name_arabic}`);
            };
        }

        const transId = TRANSLATION_MAP[currentLang];
        let url = `${API_BASE}/verses/by_chapter/${id}?language=${currentLang}&words=false&fields=text_uthmani`;
        if (transId) url += `&translations=${transId}`;

        let verses = [], page = 1, totalPages = 1;
        do {
            const resp = await fetch(`${url}&page=${page}`);
            if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
            const data = await resp.json();
            verses = verses.concat(data.verses);
            totalPages = data.pagination.total_pages;
            page++;
        } while (page <= totalPages);

        renderVerses(verses, surah, surah?.bismillah_pre);
    } catch (e) {
        console.error('openSurah error:', e);
        versesContainer.innerHTML = `<p style="text-align:center;padding:2rem;">${escapeHtml(getTranslation('error_verses'))}</p>`;
    } finally {
        detailLoadingSpinner.style.display = 'none';
        versesContainer.style.display = 'flex';
        updateBookmarkButtonsState();
    }
}

function renderVerses(verses, surah, showBismillah) {
    versesContainer.innerHTML = '';
    const frag = document.createDocumentFragment();

    // Sacred Bismillah Header (except for Surah At-Tawbah #9)
    if (showBismillah && surah?.id !== 9) {
        const bismFrame = document.createElement('div');
        bismFrame.className = 'bismillah-frame';
        bismFrame.innerHTML = `
            <div class="bismillah-text">بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ</div>
            <div class="bismillah-divider"><span>۞</span></div>
        `;
        frag.appendChild(bismFrame);
    }

    verses.forEach(v => {
        const card = document.createElement('div');
        card.className = 'verse-card glass-card';
        card.id = `verse-${v.verse_number}`;

        let tText = '';
        if (v.translations && v.translations.length > 0) {
            tText = v.translations[0].text;
        }

        const isBm = isVerseBookmarked(surah.id, v.verse_number);

        card.innerHTML = `
            <div class="verse-header">
                <div class="verse-number-circle">${v.verse_number}</div>
                <div class="verse-actions-toolbar">
                    <button class="ayah-action-btn" title="${escapeHtml(getTranslation('listen_ayah'))}" onclick="playAyahAudio(${surah.id}, ${v.verse_number}, '${escapeHtml(surah.name_arabic)}')">
                        <i class="fa-solid fa-circle-play" aria-hidden="true"></i>
                    </button>
                    <button class="ayah-action-btn" title="${escapeHtml(getTranslation('tafsir_ayah'))}" onclick="openTafsir(${surah.id}, ${v.verse_number}, '${escapeHtml(v.text_uthmani)}')">
                        <i class="fa-solid fa-book-bookmark" aria-hidden="true"></i>
                    </button>
                    <button class="ayah-action-btn" title="${escapeHtml(getTranslation('copy_ayah'))}" onclick="copyAyahText('${escapeHtml(v.text_uthmani)}', '${escapeHtml(surah.name_arabic)}', ${v.verse_number})">
                        <i class="fa-regular fa-copy" aria-hidden="true"></i>
                    </button>
                    <button class="ayah-action-btn bookmark-btn ${isBm ? 'bookmarked' : ''}" 
                            data-surah-id="${surah.id}" 
                            data-verse-num="${v.verse_number}"
                            title="${escapeHtml(getTranslation('bookmark_ayah'))}" 
                            onclick="toggleBookmark({surahId: ${surah.id}, surahName: '${escapeHtml(surah.name_arabic)}', verseNumber: ${v.verse_number}, arabic: '${escapeHtml(v.text_uthmani)}', translation: '${escapeHtml(tText)}'})">
                        <i class="${isBm ? 'fa-solid' : 'fa-regular'} fa-bookmark" aria-hidden="true"></i>
                    </button>
                </div>
            </div>
            <div class="verse-arabic">${v.text_uthmani}</div>
            ${tText ? `<div class="verse-translation">${tText}</div>` : ''}
        `;

        frag.appendChild(card);
    });

    // Surah Bottom Navigation Card (Previous Surah, Back to Top, Next Surah)
    if (surah) {
        const bottomNav = document.createElement('div');
        bottomNav.className = 'surah-bottom-nav glass-card';
        
        const prevSurahObj = surah.id > 1 ? allSurahs.find(s => s.id === surah.id - 1) : null;
        const nextSurahObj = surah.id < 114 ? allSurahs.find(s => s.id === surah.id + 1) : null;
        
        bottomNav.innerHTML = `
            <div class="surah-nav-btn-wrapper prev">
                ${prevSurahObj ? `
                <button class="btn-surah-nav" onclick="openSurah(${prevSurahObj.id}); window.scrollTo({top: 0, behavior: 'smooth'});" title="${escapeHtml(getTranslation('prev_surah'))}">
                    <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
                    <div class="surah-nav-text">
                        <span class="nav-label">${escapeHtml(getTranslation('prev_surah'))}</span>
                        <span class="nav-surah-name">${escapeHtml(prevSurahObj.name_arabic)}</span>
                    </div>
                </button>` : '<div></div>'}
            </div>

            <button class="btn-back-to-top" onclick="window.scrollTo({top: 0, behavior: 'smooth'})" title="${escapeHtml(getTranslation('back_to_top'))}">
                <i class="fa-solid fa-arrow-up" aria-hidden="true"></i>
                <span>${escapeHtml(getTranslation('back_to_top'))}</span>
            </button>

            <div class="surah-nav-btn-wrapper next">
                ${nextSurahObj ? `
                <button class="btn-surah-nav" onclick="openSurah(${nextSurahObj.id}); window.scrollTo({top: 0, behavior: 'smooth'});" title="${escapeHtml(getTranslation('next_surah'))}">
                    <div class="surah-nav-text">
                        <span class="nav-label">${escapeHtml(getTranslation('next_surah'))}</span>
                        <span class="nav-surah-name">${escapeHtml(nextSurahObj.name_arabic)}</span>
                    </div>
                    <i class="fa-solid fa-arrow-left" aria-hidden="true"></i>
                </button>` : '<div></div>'}
            </div>
        `;
        frag.appendChild(bottomNav);
    }

    versesContainer.appendChild(frag);
}

function playAyahAudio(surahId, verseNumber, surahName) {
    const sStr = surahId.toString().padStart(3, '0');
    const vStr = verseNumber.toString().padStart(3, '0');
    const audioUrl = `https://verses.quran.com/Alafasy/mp3/${sStr}${vStr}.mp3`;
    
    // Highlight verse card
    document.querySelectorAll('.verse-card').forEach(c => c.classList.remove('playing-ayah'));
    const activeCard = $(`verse-${verseNumber}`);
    if (activeCard) activeCard.classList.add('playing-ayah');

    playAudio(audioUrl, null, `مشاري العفاسي • ${surahName} [${verseNumber}]`, `سورة ${surahName} (${getTranslation('verses')} ${verseNumber})`);
}

async function copyAyahText(arabic, surahName, verseNum) {
    const textToCopy = `﴿ ${arabic} ﴾ [${surahName}: ${verseNum}]`;
    try {
        await navigator.clipboard.writeText(textToCopy);
        showToast(getTranslation('ayah_copied'), 'success');
    } catch (e) {
        showToast(getTranslation('copy_error'), 'error');
    }
}

async function openTafsir(surahId, verseNumber, ayahArabic) {
    tafsirModal.style.display = 'flex';
    tafsirModalAyah.textContent = ayahArabic;
    tafsirModalText.textContent = '';
    tafsirLoading.style.display = 'block';

    try {
        // Fetch Tafsir Al-Muyassar (ID: 16)
        const resp = await fetch(`${API_BASE}/verses/by_key/${surahId}:${verseNumber}/tafsirs?tafsirs=16`);
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const data = await resp.json();
        if (data.tafsirs && data.tafsirs.length > 0) {
            tafsirModalText.innerHTML = data.tafsirs[0].text;
        } else {
            tafsirModalText.textContent = getTranslation('tafsir_not_available');
        }
    } catch (e) {
        console.error('Tafsir error:', e);
        tafsirModalText.textContent = getTranslation('tafsir_not_available');
    } finally {
        tafsirLoading.style.display = 'none';
    }
}

// ==========================================================================
// 10. RECITERS & RIWAYAH FILTER LOGIC (MP3QURAN.NET API)
// ==========================================================================

async function fetchReciters() {
    recitersLoadingSpinner.style.display = 'block';
    recitersGrid.style.display = 'none';
    const apiLang = MP3QURAN_LANG_MAP[currentLang] || 'ar';

    try {
        const resp = await fetch(`${AUDIO_API_BASE}/reciters?language=${apiLang}`);
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const data = await resp.json();
        if (data.reciters) {
            allReciters = data.reciters;
            applyReciterFilter();
        }
    } catch (e) {
        console.error('fetchReciters error:', e);
        recitersGrid.innerHTML = `<p style="text-align:center;grid-column:1/-1;padding:2rem;">${escapeHtml(getTranslation('error_loading'))}</p>`;
    } finally {
        recitersLoadingSpinner.style.display = 'none';
        recitersGrid.style.display = 'grid';
    }
}

function applyReciterFilter() {
    let filtered = [...allReciters];

    if (currentReciterFilter !== 'all') {
        const filterKeywordMap = {
            'hafs': ['حفص', 'hafs'],
            'warsh': ['ورش', 'warsh'],
            'qaloon': ['قالون', 'qaloon', 'qalun'],
            'duri': ['الدوري', 'duri'],
            'mujawwad': ['المجود', 'مجود', 'mujawwad'],
            'muallim': ['المعلم', 'معلم', 'muallim']
        };

        const keywords = filterKeywordMap[currentReciterFilter] || [];
        filtered = filtered.filter(r => {
            if (!r.moshaf || !r.moshaf.length) return false;
            return r.moshaf.some(m => {
                const nameLow = (m.name || '').toLowerCase();
                return keywords.some(k => nameLow.includes(k.toLowerCase()));
            });
        });
    }

    renderReciters(filtered);
}

function renderReciters(reciters) {
    recitersGrid.innerHTML = '';
    if (!reciters || !reciters.length) {
        recitersGrid.innerHTML = `<p style="text-align:center;grid-column:1/-1;padding:2rem;color:var(--color-text-muted);">${escapeHtml(getTranslation('no_reciters_found'))}</p>`;
        return;
    }

    const frag = document.createDocumentFragment();
    reciters.forEach(r => {
        const card = document.createElement('div');
        card.className = 'surah-card glass-card';
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.onclick = () => openReciter(r);
        card.onkeydown = (e) => { if (e.key === 'Enter') openReciter(r); };

        const initial = r.name ? r.name.charAt(0).toUpperCase() : 'ق';
        const moshafName = r.moshaf && r.moshaf.length > 0 ? escapeHtml(r.moshaf[0].name) : '';
        const surahCount = r.moshaf && r.moshaf[0] ? r.moshaf[0].surah_total || (r.moshaf[0].surah_list ? r.moshaf[0].surah_list.split(',').length : 114) : 114;

        card.innerHTML = `
            <div class="reciter-avatar-circle">${escapeHtml(initial)}</div>
            <div class="surah-info">
                <h3>${escapeHtml(r.name)}</h3>
                <span class="moshaf-tag">
                    <i class="fa-solid fa-microphone-lines"></i> ${moshafName}
                </span>
            </div>
            <div style="text-align:left;">
                <span class="revelation-badge medinan">${surahCount} ${escapeHtml(getTranslation('stat_surahs'))}</span>
            </div>
        `;

        frag.appendChild(card);
    });

    recitersGrid.appendChild(frag);
}

function openReciter(reciter, selectedMoshafIndex = 0) {
    currentReciter = reciter;
    switchReciterView('detail');
    detailReciterName.textContent = reciter.name;

    const moshafs = reciter.moshaf && reciter.moshaf.length > 0 ? reciter.moshaf : [];
    const activeMoshaf = moshafs[selectedMoshafIndex] || moshafs[0] || null;

    // Render Moshaf Selector Pills if reciter has multiple riwayahs
    if (reciterMoshafSelectorContainer) {
        reciterMoshafSelectorContainer.innerHTML = '';
        if (moshafs.length > 1) {
            const pillsDiv = document.createElement('div');
            pillsDiv.className = 'reciter-moshaf-pills';
            moshafs.forEach((m, idx) => {
                const pill = document.createElement('button');
                pill.className = `reciter-moshaf-pill ${idx === selectedMoshafIndex ? 'active' : ''}`;
                pill.textContent = m.name;
                pill.onclick = () => openReciter(reciter, idx);
                pillsDiv.appendChild(pill);
            });
            reciterMoshafSelectorContainer.appendChild(pillsDiv);
        } else if (activeMoshaf) {
            const p = document.createElement('p');
            p.style.color = 'var(--color-primary)';
            p.textContent = activeMoshaf.name;
            reciterMoshafSelectorContainer.appendChild(p);
        }
    }

    reciterSurahsGrid.innerHTML = '';
    if (!activeMoshaf || !activeMoshaf.surah_list) return;

    const ids = activeMoshaf.surah_list.split(',').map(Number);
    const frag = document.createDocumentFragment();
    currentReciterSurahsToDownload = [];
    currentPlaylist = [];

    ids.forEach((id, idx) => {
        const surah = allSurahs.find(s => s.id === id);
        const sName = surah ? surah.name_arabic : `سورة ${id}`;
        const sSimple = surah ? surah.name_simple : `Surah ${id}`;
        const audioUrl = buildAudioUrl(activeMoshaf.server, id);

        const playlistItem = {
            id,
            url: audioUrl,
            title: `سورة ${sName}`,
            subtitle: `${reciter.name} • ${activeMoshaf.name}`,
            filename: `${id.toString().padStart(3, '0')} - ${sSimple}.mp3`
        };

        currentPlaylist.push(playlistItem);
        currentReciterSurahsToDownload.push(playlistItem);

        const card = document.createElement('div');
        card.className = 'surah-card glass-card';
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');

        card.innerHTML = `
            <div class="surah-number-badge">${id}</div>
            <div class="surah-info">
                <h3>${escapeHtml(sSimple)}</h3>
                <p style="color:var(--color-primary);font-size:0.85rem;">
                    <i class="fa-solid fa-play"></i> ${escapeHtml(getTranslation('play'))}
                </p>
            </div>
            <div class="surah-arabic-name" style="margin-left:0.5rem;">${escapeHtml(sName)}</div>
            <button class="action-btn-circle download-btn" title="${escapeHtml(getTranslation('download'))}" aria-label="${escapeHtml(getTranslation('download'))} ${escapeHtml(sName)}">
                <i class="fa-solid fa-download"></i>
            </button>
        `;

        card.onclick = (e) => {
            if (e.target.closest('.download-btn')) return;
            currentPlaylistIndex = idx;
            playAudio(audioUrl, null, playlistItem.subtitle, playlistItem.title);
        };

        const dlBtn = card.querySelector('.download-btn');
        dlBtn.onclick = (e) => {
            e.stopPropagation();
            downloadAudio(audioUrl, playlistItem.filename, dlBtn);
        };

        frag.appendChild(card);
    });

    reciterSurahsGrid.appendChild(frag);
}

// ==========================================================================
// 11. LIVE RADIOS LOGIC (MP3QURAN.NET API)
// ==========================================================================

async function fetchRadios() {
    radiosLoadingSpinner.style.display = 'block';
    radiosGrid.style.display = 'none';
    const apiLang = MP3QURAN_LANG_MAP[currentLang] || 'ar';

    try {
        const resp = await fetch(`${AUDIO_API_BASE}/radios?language=${apiLang}`);
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const data = await resp.json();
        if (data.radios) {
            allRadios = data.radios;
            renderRadios(allRadios);
        }
    } catch (e) {
        console.error('fetchRadios error:', e);
        radiosGrid.innerHTML = `<p style="text-align:center;grid-column:1/-1;padding:2rem;">${escapeHtml(getTranslation('error_loading'))}</p>`;
    } finally {
        radiosLoadingSpinner.style.display = 'none';
        radiosGrid.style.display = 'grid';
    }
}

function renderRadios(radios) {
    radiosGrid.innerHTML = '';
    if (!radios || !radios.length) {
        radiosGrid.innerHTML = `<p style="text-align:center;grid-column:1/-1;padding:2rem;color:var(--color-text-muted);">${escapeHtml(getTranslation('no_radios_found'))}</p>`;
        return;
    }

    const frag = document.createDocumentFragment();
    radios.forEach(r => {
        const card = document.createElement('div');
        card.className = 'surah-card glass-card';
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('data-radio-url', r.url);

        card.innerHTML = `
            <div class="radio-icon-box is-live">
                <i class="fa-solid fa-tower-broadcast"></i>
            </div>
            <div class="surah-info">
                <h3>${escapeHtml(r.name)}</h3>
                <p style="color:var(--color-primary);font-size:0.85rem;">
                    <i class="fa-solid fa-circle-play"></i> ${escapeHtml(getTranslation('listen_live'))}
                </p>
            </div>
            <span class="revelation-badge medinan" style="background:rgba(16,185,129,0.2);">LIVE</span>
        `;

        card.onclick = () => playRadio(r, card);
        card.onkeydown = (e) => { if (e.key === 'Enter') playRadio(r, card); };

        frag.appendChild(card);
    });

    radiosGrid.appendChild(frag);
}

function playRadio(radio, cardEl) {
    if (currentRadioCardEl) currentRadioCardEl.classList.remove('radio-active');
    cardEl.classList.add('radio-active');
    currentRadioCardEl = cardEl;

    isRadioStream = true;
    currentPlaylist = [];
    currentPlaylistIndex = -1;

    playAudio(radio.url, null, getTranslation('listen_live'), radio.name);
}

// ==========================================================================
// 12. QURAN & ISLAMIC LIVE TV CHANNELS ENGINE (HLS.js)
// ==========================================================================

function initTvSection() {
    renderTvChannels(TV_CHANNELS);

    // Initial default channel selection
    if (TV_CHANNELS.length > 0) {
        setTvChannelDetails(TV_CHANNELS[0]);
    }

    // Video Element Events
    tvVideoElement.addEventListener('play', () => {
        isTvPlaying = true;
        tvPlayBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        tvCentralPlayBtn.classList.add('is-playing');
        tvCentralPlayBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
    });

    tvVideoElement.addEventListener('pause', () => {
        isTvPlaying = false;
        tvPlayBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
        tvCentralPlayBtn.classList.remove('is-playing');
        tvCentralPlayBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
    });

    tvVideoElement.addEventListener('volumechange', () => {
        if (tvVideoElement.muted || tvVideoElement.volume === 0) {
            tvMuteBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
        } else if (tvVideoElement.volume < 0.5) {
            tvMuteBtn.innerHTML = '<i class="fa-solid fa-volume-low"></i>';
        } else {
            tvMuteBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
        }
    });

    // TV Controls
    tvPlayBtn.addEventListener('click', toggleTvPlayback);
    tvCentralPlayBtn.addEventListener('click', toggleTvPlayback);
    tvMuteBtn.addEventListener('click', toggleTvMute);
    tvReloadBtn.addEventListener('click', reloadTvStream);
    tvFullscreenBtn.addEventListener('click', toggleTvFullscreen);
    tvPipBtn.addEventListener('click', toggleTvPiP);

    tvVolumeSlider.addEventListener('input', (e) => {
        const val = Number(e.target.value) / 100;
        tvVideoElement.volume = val;
        tvVideoElement.muted = (val === 0);
    });
}

function applyTvFilter() {
    let filtered = [...TV_CHANNELS];
    if (currentTvFilter !== 'all') {
        filtered = filtered.filter(ch => ch.category === currentTvFilter);
    }
    renderTvChannels(filtered);
}

function renderTvChannels(channels) {
    if (!tvChannelsGrid) return;
    tvChannelsGrid.innerHTML = '';

    if (tvChannelsCountBadge) {
        tvChannelsCountBadge.textContent = `${channels.length} ${getTranslation('stat_tv')}`;
    }

    if (!channels || channels.length === 0) {
        tvChannelsGrid.innerHTML = `<p style="text-align:center;grid-column:1/-1;padding:2rem;color:var(--color-text-muted);">${escapeHtml(getTranslation('no_tv_found'))}</p>`;
        return;
    }

    const frag = document.createDocumentFragment();
    channels.forEach(ch => {
        const isPlayingThis = currentTvChannel && currentTvChannel.id === ch.id;
        const card = document.createElement('div');
        card.className = `tv-channel-card glass-card ${isPlayingThis ? 'tv-active' : ''}`;
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', ch.name);

        const chName = currentLang === 'ar' ? ch.name : ch.name_en;
        const chDesc = currentLang === 'ar' ? ch.desc : ch.desc_en;

        card.innerHTML = `
            <div class="tv-card-logo-box">
                <img src="${escapeHtml(ch.logo)}" alt="${escapeHtml(chName)}" loading="lazy" onerror="this.src='https://cdn-icons-png.flaticon.com/512/3233/3233508.png'">
            </div>
            <div class="tv-card-info">
                <h4>${escapeHtml(chName)}</h4>
                <p>${escapeHtml(chDesc)}</p>
            </div>
            <div class="tv-card-status">
                ${isPlayingThis ? `
                    <div class="tv-equalizer" title="جارٍ البث">
                        <div class="tv-eq-bar"></div>
                        <div class="tv-eq-bar"></div>
                        <div class="tv-eq-bar"></div>
                    </div>
                ` : `
                    <span class="tv-card-live-tag">
                        <span class="live-pulse-dot" style="width:7px;height:7px;"></span> LIVE
                    </span>
                `}
                <span class="revelation-badge meccan" style="font-size:0.75rem;">${escapeHtml(ch.category_label)}</span>
            </div>
        `;

        card.onclick = () => {
            playTvChannel(ch, true);
            applyTvFilter(); // Refresh cards to show active equalizer
            // On mobile devices, smoothly scroll to the player
            if (window.innerWidth <= 768) {
                const theater = $('tv-theater-container');
                if (theater) theater.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        };

        card.onkeydown = (e) => {
            if (e.key === 'Enter') card.click();
        };

        frag.appendChild(card);
    });

    tvChannelsGrid.appendChild(frag);
}

function setTvChannelDetails(channel) {
    if (!channel) return;
    currentTvChannel = channel;
    const isAr = currentLang === 'ar';
    const name = isAr ? channel.name : channel.name_en;
    const desc = isAr ? channel.desc : channel.desc_en;

    if (tvCurrentChannelName) tvCurrentChannelName.textContent = name;
    if (tvCurrentChannelMeta) tvCurrentChannelMeta.textContent = desc;
    if (tvActiveLogo) {
        tvActiveLogo.src = channel.logo;
        tvActiveLogo.onerror = () => { tvActiveLogo.src = 'https://cdn-icons-png.flaticon.com/512/3233/3233508.png'; };
    }
    if (tvActiveTitle) tvActiveTitle.textContent = name;
    if (tvActiveDesc) tvActiveDesc.textContent = desc;
    if (tvActiveCategory) tvActiveCategory.textContent = channel.category_label;
    if (tvActiveCountry) tvActiveCountry.textContent = channel.country;
}

function playTvChannel(channel, autoPlay = true) {
    if (!channel) return;
    setTvChannelDetails(channel);

    // Pause audio player smoothly so there's no sound overlap
    if (audioElement && !audioElement.paused) {
        audioElement.pause();
        playerPlayBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
        playerArtwork.classList.add('paused');
    }

    if (tvCentralPlayBtn) {
        tvCentralPlayBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i>';
        tvCentralPlayBtn.classList.remove('is-playing');
    }

    if (Hls.isSupported()) {
        if (hlsInstance) {
            hlsInstance.destroy();
        }
        hlsInstance = new Hls({
            enableWorker: true,
            lowLatencyMode: true,
            backBufferLength: 60,
            maxBufferLength: 30
        });

        hlsInstance.loadSource(channel.url);
        hlsInstance.attachMedia(tvVideoElement);

        hlsInstance.on(Hls.Events.MANIFEST_PARSED, () => {
            if (autoPlay) {
                tvVideoElement.play().catch(() => {
                    // Auto-play policy might require mute on first user interaction
                    tvVideoElement.muted = true;
                    tvVideoElement.play().catch(e => console.log('Autoplay muted attempt:', e));
                });
            }
        });

        hlsInstance.on(Hls.Events.ERROR, (event, data) => {
            if (data.fatal) {
                switch (data.type) {
                    case Hls.ErrorTypes.NETWORK_ERROR:
                        console.warn('TV HLS Network Error, attempting recovery with backup source...');
                        if (channel.backup_url && channel.url !== channel.backup_url) {
                            hlsInstance.loadSource(channel.backup_url);
                        } else {
                            hlsInstance.startLoad();
                        }
                        break;
                    case Hls.ErrorTypes.MEDIA_ERROR:
                        console.warn('TV HLS Media Error, recovering...');
                        hlsInstance.recoverMediaError();
                        break;
                    default:
                        hlsInstance.destroy();
                        break;
                }
            }
        });
    } else if (tvVideoElement.canPlayType('application/vnd.apple.mpegurl')) {
        // Native Safari / iOS HLS
        tvVideoElement.src = channel.url;
        if (autoPlay) {
            tvVideoElement.play().catch(e => console.log('Native HLS play error:', e));
        }
    }
}

function toggleTvPlayback() {
    if (!tvVideoElement) return;
    if (tvVideoElement.paused) {
        if (audioElement && !audioElement.paused) audioElement.pause();
        tvVideoElement.play().catch(e => console.log('TV Play Error:', e));
    } else {
        tvVideoElement.pause();
    }
}

function toggleTvMute() {
    if (!tvVideoElement) return;
    tvVideoElement.muted = !tvVideoElement.muted;
    if (tvVideoElement.muted) {
        tvVolumeSlider.value = 0;
        tvMuteBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
    } else {
        const vol = (tvVideoElement.volume * 100) || 90;
        tvVolumeSlider.value = vol;
        tvMuteBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
    }
}

function reloadTvStream() {
    if (!currentTvChannel) return;
    showToast(getTranslation('tv_reload'), 'info', 2000);
    playTvChannel(currentTvChannel, true);
}

function toggleTvFullscreen() {
    const container = $('video-container');
    const video = tvVideoElement;
    if (!container) return;

    const isFullscreen = !!(
        document.fullscreenElement ||
        document.webkitFullscreenElement ||
        document.mozFullScreenElement ||
        document.msFullscreenElement
    );

    if (!isFullscreen) {
        // iOS Safari: use video element's webkitEnterFullscreen
        if (video && video.webkitEnterFullscreen) {
            video.webkitEnterFullscreen();
        } else if (container.requestFullscreen) {
            container.requestFullscreen().catch(() => {});
        } else if (container.webkitRequestFullscreen) {
            container.webkitRequestFullscreen();
        } else if (container.mozRequestFullScreen) {
            container.mozRequestFullScreen();
        } else if (container.msRequestFullscreen) {
            container.msRequestFullscreen();
        }

        // Lock to landscape on mobile (supported browsers)
        if (screen.orientation && screen.orientation.lock) {
            screen.orientation.lock('landscape').catch(() => {});
        }

        // Update icon
        const btn = $('tv-fullscreen-btn');
        if (btn) btn.querySelector('i').className = 'fa-solid fa-compress';

    } else {
        if (document.exitFullscreen) document.exitFullscreen();
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
        else if (document.mozCancelFullScreen) document.mozCancelFullScreen();
        else if (document.msExitFullscreen) document.msExitFullscreen();

        // Unlock orientation
        if (screen.orientation && screen.orientation.unlock) {
            screen.orientation.unlock();
        }

        // Update icon
        const btn = $('tv-fullscreen-btn');
        if (btn) btn.querySelector('i').className = 'fa-solid fa-expand';
    }
}

// Listen for fullscreen change to sync icon state
document.addEventListener('fullscreenchange', () => {
    const btn = $('tv-fullscreen-btn');
    if (!btn) return;
    const icon = btn.querySelector('i');
    if (document.fullscreenElement) {
        icon.className = 'fa-solid fa-compress';
    } else {
        icon.className = 'fa-solid fa-expand';
        if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock();
    }
});
document.addEventListener('webkitfullscreenchange', () => {
    const btn = $('tv-fullscreen-btn');
    if (!btn) return;
    const icon = btn.querySelector('i');
    if (document.webkitFullscreenElement) {
        icon.className = 'fa-solid fa-compress';
    } else {
        icon.className = 'fa-solid fa-expand';
    }
});


async function toggleTvPiP() {
    try {
        if (document.pictureInPictureElement) {
            await document.exitPictureInPicture();
        } else if (document.pictureInPictureEnabled && tvVideoElement) {
            await tvVideoElement.requestPictureInPicture();
        }
    } catch (e) {
        console.warn('PiP error:', e);
    }
}

// ==========================================================================
// 13. AUDIO ENGINE & GLOBAL PLAYER
// ==========================================================================

function buildAudioUrl(baseUrl, surahId) {
    let url = baseUrl.replace(/^http:\/\//i, 'https://');
    if (!url.endsWith('/')) url += '/';
    return `${url}${surahId.toString().padStart(3, '0')}.mp3`;
}

function playAudio(url, surahId, subtitle, title) {
    // Pause TV video if playing to avoid conflicting audio streams
    if (tvVideoElement && !tvVideoElement.paused) {
        tvVideoElement.pause();
    }

    audioPlayerContainer.style.display = 'flex';
    document.body.classList.add('player-open');

    playerTitle.textContent = title;
    playerSubtitle.textContent = subtitle;

    let targetUrl = url;
    if (surahId) {
        isRadioStream = false;
        targetUrl = buildAudioUrl(url, surahId);
    }

    playerArtwork.classList.remove('paused');
    audioElement.src = targetUrl;
    audioElement.playbackRate = currentPlaybackRate;

    audioElement.play().catch(e => {
        // Ignore AbortError when switching rapidly between tracks or pausing
        if (e.name !== 'AbortError') {
            console.error('Audio play failed:', e);
            showToast(getTranslation('audio_error'), 'error');
            playerArtwork.classList.add('paused');
        }
    });

    playerPlayBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';

    // Hide progress bar on live radio streams
    const progressContainer = document.querySelector('.player-progress-container');
    if (isRadioStream) {
        progressContainer.style.visibility = 'hidden';
    } else {
        progressContainer.style.visibility = 'visible';
    }

    // Media Session API for Lock screen & media keys
    if ('mediaSession' in navigator) {
        navigator.mediaSession.metadata = new MediaMetadata({
            title: title,
            artist: subtitle,
            album: 'Al-Quran Platform',
            artwork: [
                { src: 'https://cdn-icons-png.flaticon.com/512/3233/3233508.png', sizes: '512x512', type: 'image/png' }
            ]
        });

        navigator.mediaSession.setActionHandler('play', () => audioElement.play());
        navigator.mediaSession.setActionHandler('pause', () => audioElement.pause());
        navigator.mediaSession.setActionHandler('previoustrack', () => playPrevTrack());
        navigator.mediaSession.setActionHandler('nexttrack', () => playNextTrack());
    }
}

function playNextTrack() {
    if (currentPlaylist.length === 0) return;
    currentPlaylistIndex = (currentPlaylistIndex + 1) % currentPlaylist.length;
    const item = currentPlaylist[currentPlaylistIndex];
    playAudio(item.url, null, item.subtitle, item.title);
}

function playPrevTrack() {
    if (currentPlaylist.length === 0) return;
    currentPlaylistIndex = (currentPlaylistIndex - 1 + currentPlaylist.length) % currentPlaylist.length;
    const item = currentPlaylist[currentPlaylistIndex];
    playAudio(item.url, null, item.subtitle, item.title);
}

function toggleAudioPlayback() {
    if (!audioElement.src) return;
    if (audioElement.paused) {
        audioElement.play().catch(e => {
            if (e.name !== 'AbortError') showToast(getTranslation('audio_error'), 'error');
        });
        playerPlayBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        playerArtwork.classList.remove('paused');
    } else {
        audioElement.pause();
        playerPlayBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
        playerArtwork.classList.add('paused');
    }
}

function cyclePlaybackSpeed() {
    const currentIdx = SPEED_OPTIONS.indexOf(currentPlaybackRate);
    const nextIdx = (currentIdx + 1) % SPEED_OPTIONS.length;
    currentPlaybackRate = SPEED_OPTIONS[nextIdx];
    audioElement.playbackRate = currentPlaybackRate;
    playerSpeedBtn.textContent = `${currentPlaybackRate}x`;
    showToast(`${getTranslation('speed_toast')}${currentPlaybackRate}x`, 'info', 1500);
}

function toggleRepeat() {
    isAudioRepeating = !isAudioRepeating;
    audioElement.loop = isAudioRepeating;
    playerRepeatBtn.classList.toggle('active', isAudioRepeating);
    showToast(isAudioRepeating ? getTranslation('repeat_on') : getTranslation('repeat_off'), 'info', 1500);
}

// Audio Element Event Listeners
audioElement.addEventListener('playing', () => {
    playerArtwork.classList.remove('paused');
    playerPlayBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
});

audioElement.addEventListener('pause', () => {
    playerArtwork.classList.add('paused');
    playerPlayBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
});

audioElement.addEventListener('timeupdate', () => {
    if (isRadioStream) return;
    playerTimeCurrent.textContent = formatTime(audioElement.currentTime);
    if (audioElement.duration && isFinite(audioElement.duration)) {
        playerTimeTotal.textContent = formatTime(audioElement.duration);
        playerProgress.value = (audioElement.currentTime / audioElement.duration) * 100;
    }
});

audioElement.addEventListener('ended', () => {
    if (isAudioRepeating) return;
    if (currentPlaylist.length > 0 && currentPlaylistIndex < currentPlaylist.length - 1) {
        playNextTrack();
    } else {
        playerPlayBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
        playerProgress.value = 0;
        playerArtwork.classList.add('paused');
    }
});

audioElement.addEventListener('error', (e) => {
    // Only show error toast if src is valid and error was not user aborted
    if (!audioElement.src || audioElement.src === window.location.href) return;
    if (audioElement.error && audioElement.error.code === MediaError.MEDIA_ERR_ABORTED) return;
    showToast(getTranslation('audio_error'), 'error');
    playerArtwork.classList.add('paused');
    playerPlayBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
});

playerProgress.addEventListener('input', (e) => {
    if (audioElement.duration && isFinite(audioElement.duration)) {
        audioElement.currentTime = (e.target.value / 100) * audioElement.duration;
    }
});

playerVolumeSlider.addEventListener('input', (e) => {
    const val = Number(e.target.value);
    audioElement.volume = val / 100;
    if (val === 0) volumeIcon.className = 'fa-solid fa-volume-xmark';
    else if (val < 50) volumeIcon.className = 'fa-solid fa-volume-low';
    else volumeIcon.className = 'fa-solid fa-volume-high';
});

volumeIcon.addEventListener('click', () => {
    if (audioElement.volume > 0) {
        audioElement.volume = 0;
        playerVolumeSlider.value = 0;
        volumeIcon.className = 'fa-solid fa-volume-xmark';
    } else {
        audioElement.volume = 0.85;
        playerVolumeSlider.value = 85;
        volumeIcon.className = 'fa-solid fa-volume-high';
    }
});

playerCloseBtn.addEventListener('click', () => {
    audioElement.pause();
    audioElement.removeAttribute('src');
    audioPlayerContainer.style.display = 'none';
    document.body.classList.remove('player-open');
    if (currentRadioCardEl) {
        currentRadioCardEl.classList.remove('radio-active');
        currentRadioCardEl = null;
    }
    isRadioStream = false;
    currentPlaylist = [];
});

// ==========================================================================
// 14. BULK & SINGLE DOWNLOAD LOGIC
// ==========================================================================

async function downloadAudio(url, filename, btnEl) {
    if (btnEl.classList.contains('downloading')) return;
    btnEl.classList.add('downloading');
    btnEl.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';
    showToast(getTranslation('download_started'), 'info');

    try {
        const resp = await fetch(url);
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const blob = await resp.blob();
        const blobUrl = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = blobUrl;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);

        showToast(getTranslation('download_complete'), 'success');
    } catch (e) {
        console.error('Download error:', e);
        showToast(getTranslation('download_error'), 'error');
    } finally {
        btnEl.classList.remove('downloading');
        btnEl.innerHTML = '<i class="fa-solid fa-download"></i>';
    }
}

async function bulkDownloadSurahs() {
    if (currentReciterSurahsToDownload.length === 0) return;

    if (!window.showDirectoryPicker) {
        showToast(getTranslation('download_all_not_supported'), 'info', 5000);
        fallbackSequentialDownload();
        return;
    }

    let successCount = 0;
    let failCount = 0;
    let wasAborted = false;

    try {
        const dirHandle = await window.showDirectoryPicker({ mode: 'readwrite' });
        activeBulkDownload = true;
        downloadModal.style.display = 'flex';
        downloadProgressFill.style.width = '0%';

        const total = currentReciterSurahsToDownload.length;

        for (let i = 0; i < total; i++) {
            if (!activeBulkDownload) {
                wasAborted = true;
                break;
            }

            const item = currentReciterSurahsToDownload[i];
            downloadModalStatus.textContent = `${i + 1} / ${total}`;
            downloadProgressFill.style.width = `${((i + 1) / total) * 100}%`;
            downloadModalFilename.textContent = item.filename;

            try {
                const response = await fetch(item.url);
                if (!response.ok) throw new Error(`Failed ${item.filename}`);
                const blob = await response.blob();
                const fileHandle = await dirHandle.getFileHandle(item.filename, { create: true });
                const writable = await fileHandle.createWritable();
                await writable.write(blob);
                await writable.close();
                successCount++;
            } catch (err) {
                failCount++;
                console.error('File write error:', item.filename, err);
            }
        }
    } catch (e) {
        wasAborted = true;
        if (e.name !== 'AbortError') {
            console.error('Directory error:', e);
            showToast(getTranslation('folder_error'), 'error');
        }
    } finally {
        activeBulkDownload = false;
        downloadModal.style.display = 'none';
        if (!wasAborted && successCount > 0 && failCount === 0) {
            showToast(getTranslation('download_complete'), 'success');
        } else if (failCount > 0 && successCount === 0) {
            showToast(getTranslation('download_error'), 'error');
        } else if (failCount > 0 && successCount > 0) {
            showToast(`${getTranslation('download_complete')} (${successCount}/${successCount + failCount})`, 'info');
        }
    }
}

async function fallbackSequentialDownload() {
    activeBulkDownload = true;
    downloadModal.style.display = 'flex';
    const total = currentReciterSurahsToDownload.length;

    for (let i = 0; i < total; i++) {
        if (!activeBulkDownload) break;
        const item = currentReciterSurahsToDownload[i];
        downloadModalStatus.textContent = `${i + 1} / ${total}`;
        downloadProgressFill.style.width = `${((i + 1) / total) * 100}%`;
        downloadModalFilename.textContent = item.filename;

        const a = document.createElement('a');
        a.href = item.url;
        a.download = item.filename;
        a.target = '_blank';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        await new Promise(r => setTimeout(r, 1400));
    }

    activeBulkDownload = false;
    downloadModal.style.display = 'none';
}

// ==========================================================================
// 14B. PROPHETIC HADITH ENGINE (HadeethEnc API Integration)
// ==========================================================================

const HADITH_CATEGORY_ICONS = {
    '1': 'fa-book-quran',
    '2': 'fa-scroll',
    '3': 'fa-kaaba',
    '4': 'fa-scale-balanced',
    '5': 'fa-heart',
    '6': 'fa-bullhorn',
    '7': 'fa-landmark-dome',
    'default': 'fa-book-open'
};

function getHadithCategoryIcon(catId, title = '') {
    if (HADITH_CATEGORY_ICONS[catId]) return HADITH_CATEGORY_ICONS[catId];
    const t = (title || '').toLowerCase();
    if (t.includes('قرآن') || t.includes('quran')) return 'fa-book-quran';
    if (t.includes('عقيدة') || t.includes('creed') || t.includes('faith') || t.includes('إيمان')) return 'fa-kaaba';
    if (t.includes('فقه') || t.includes('jurisprudence') || t.includes('صلاة') || t.includes('طهارة')) return 'fa-scale-balanced';
    if (t.includes('فضائل') || t.includes('آداب') || t.includes('virtue') || t.includes('manner') || t.includes('أخلاق')) return 'fa-heart';
    if (t.includes('دعوة') || t.includes('dawah')) return 'fa-bullhorn';
    if (t.includes('سيرة') || t.includes('تاريخ') || t.includes('seerah') || t.includes('history')) return 'fa-landmark-dome';
    if (t.includes('ذكر') || t.includes('دعاء') || t.includes('dhikr') || t.includes('supplication')) return 'fa-hands-praying';
    return HADITH_CATEGORY_ICONS.default;
}

function showHadithSpinner(show = true) {
    const spinner = $('hadith-loading-spinner');
    if (spinner) spinner.style.display = show ? 'block' : 'none';
}

function switchHadithSubview(viewName) {
    const views = {
        roots: $('hadith-roots-view'),
        subcategories: $('hadith-subcategories-view'),
        list: $('hadith-list-view'),
        search: $('hadith-search-view'),
        detail: $('hadith-detail-view')
    };

    Object.keys(views).forEach(key => {
        if (views[key]) {
            views[key].style.display = (key === viewName) ? 'block' : 'none';
            views[key].classList.toggle('active', key === viewName);
        }
    });

    updateHadithBreadcrumbs(viewName);
}

function updateHadithBreadcrumbs(viewName) {
    const navRoots = $('hadith-nav-roots');
    const navSubcat = $('hadith-nav-subcat');
    const navCurrent = $('hadith-nav-current');
    const sep1 = $('hadith-breadcrumb-sep1');
    const sep2 = $('hadith-breadcrumb-sep2');

    if (!navRoots) return;

    navRoots.classList.toggle('active', viewName === 'roots');

    if (viewName === 'roots') {
        if (sep1) sep1.style.display = 'none';
        if (navSubcat) navSubcat.style.display = 'none';
        if (sep2) sep2.style.display = 'none';
        if (navCurrent) navCurrent.style.display = 'none';
    } else if (viewName === 'subcategories' && currentHadithRoot) {
        if (sep1) sep1.style.display = 'inline';
        if (navSubcat) {
            navSubcat.style.display = 'inline';
            navSubcat.textContent = currentHadithRoot.title;
            navSubcat.classList.add('active');
        }
        if (sep2) sep2.style.display = 'none';
        if (navCurrent) navCurrent.style.display = 'none';
    } else if (viewName === 'list' && currentHadithCategory) {
        if (sep1) sep1.style.display = 'inline';
        if (navSubcat) {
            navSubcat.style.display = 'inline';
            navSubcat.textContent = currentHadithRoot ? currentHadithRoot.title : getTranslation('hadith_categories_title');
            navSubcat.classList.remove('active');
        }
        if (sep2) sep2.style.display = 'inline';
        if (navCurrent) {
            navCurrent.style.display = 'inline';
            navCurrent.textContent = currentHadithCategory.title;
        }
    } else if (viewName === 'detail' && activeHadithDetail) {
        if (sep1) sep1.style.display = 'inline';
        if (navSubcat) {
            navSubcat.style.display = 'inline';
            navSubcat.textContent = currentHadithCategory ? currentHadithCategory.title : getTranslation('hadith_categories_title');
            navSubcat.classList.remove('active');
        }
        if (sep2) sep2.style.display = 'inline';
        if (navCurrent) {
            navCurrent.style.display = 'inline';
            navCurrent.textContent = '#' + activeHadithDetail.id;
        }
    } else if (viewName === 'search') {
        if (sep1) sep1.style.display = 'inline';
        if (navSubcat) {
            navSubcat.style.display = 'none';
        }
        if (sep2) sep2.style.display = 'none';
        if (navCurrent) {
            navCurrent.style.display = 'inline';
            navCurrent.textContent = getTranslation('search_results') + ': "' + hadithSearchQuery + '"';
        }
    } 
}

// 1. Fetch Root Categories
async function fetchHadithRoots() {
    try {
        showHadithSpinner(true);
        const lang = currentLang;
        const res = await fetch(HADEETH_API_BASE + '/categories/roots/?language=' + lang);
        if (!res.ok) throw new Error('Failed to fetch roots');
        const data = await res.json();
        hadithRoots = Array.isArray(data) ? data : [];
        renderHadithRoots(hadithRoots);
    } catch (err) {
        console.error('Hadith roots error:', err);
    } finally {
        showHadithSpinner(false);
    }
}

// 2. Fetch All Categories for Subcategory resolution
async function fetchHadithAllCategories() {
    try {
        const lang = currentLang;
        const res = await fetch(HADEETH_API_BASE + '/categories/list/?language=' + lang);
        if (!res.ok) throw new Error('Failed to fetch all categories');
        const data = await res.json();
        hadithAllCategories = Array.isArray(data) ? data : [];
    } catch (err) {
        console.error('Hadith all categories error:', err);
    }
}

// 3. Render Root Categories
function renderHadithRoots(roots) {
    const grid = $('hadith-roots-grid');
    const countBadge = $('hadith-roots-count');
    if (!grid) return;

    grid.innerHTML = '';
    if (countBadge) {
        countBadge.textContent = roots.length + ' ' + getTranslation('hadith_categories_title');
    }

    roots.forEach(cat => {
        const card = document.createElement('div');
        card.className = 'hadith-category-card glass-card';
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        const icon = getHadithCategoryIcon(cat.id, cat.title);

        card.innerHTML = `
            <div class="hadith-cat-icon-box">
                <i class="fa-solid ${icon}"></i>
            </div>
            <div class="hadith-cat-info">
                <h4>${escapeHtml(cat.title)}</h4>
                <span class="hadith-cat-count">${cat.hadeeths_count || 0} ${getTranslation('hadith_count_label')}</span>
            </div>
            <div class="hadith-cat-arrow">
                <i class="fa-solid ${document.documentElement.dir === 'rtl' ? 'fa-arrow-left' : 'fa-arrow-right'}"></i>
            </div>
        `;

        const onSelect = () => openHadithRootCategory(cat);
        card.addEventListener('click', onSelect);
        card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') onSelect(); });

        grid.appendChild(card);
    });
}

// 4. Open Root Category & check subcategories
async function openHadithRootCategory(rootCat) {
    currentHadithRoot = rootCat;
    if (hadithAllCategories.length === 0) {
        await fetchHadithAllCategories();
    }

    const subcats = hadithAllCategories.filter(c => String(c.parent_id) === String(rootCat.id));

    if (subcats.length > 0) {
        renderHadithSubcategories(rootCat, subcats);
        switchHadithSubview('subcategories');
    } else {
        openHadithCategory(rootCat);
    }
}

// 5. Render Subcategories Grid
function renderHadithSubcategories(rootCat, subcats) {
    const grid = $('hadith-subcategories-grid');
    const titleEl = $('hadith-active-root-title');
    const countBadge = $('hadith-subcat-count');

    if (titleEl) titleEl.textContent = rootCat.title;
    if (countBadge) countBadge.textContent = subcats.length + ' ' + getTranslation('hadith_subcategories_title');
    if (!grid) return;

    grid.innerHTML = '';

    const allInRootCard = document.createElement('div');
    allInRootCard.className = 'hadith-category-card glass-card';
    allInRootCard.style.borderColor = 'rgba(245, 158, 11, 0.4)';
    allInRootCard.innerHTML = `
        <div class="hadith-cat-icon-box" style="background: rgba(245, 158, 11, 0.15); color: #fbbf24;">
            <i class="fa-solid fa-layer-group"></i>
        </div>
        <div class="hadith-cat-info">
            <h4 style="color: #fbbf24;">${getTranslation('hadith_filter_all')} (${escapeHtml(rootCat.title)})</h4>
            <span class="hadith-cat-count">${rootCat.hadeeths_count || 0} ${getTranslation('hadith_count_label')}</span>
        </div>
        <div class="hadith-cat-arrow"><i class="fa-solid ${document.documentElement.dir === 'rtl' ? 'fa-arrow-left' : 'fa-arrow-right'}"></i></div>
    `;
    allInRootCard.addEventListener('click', () => openHadithCategory(rootCat));
    grid.appendChild(allInRootCard);

    subcats.forEach(sub => {
        const card = document.createElement('div');
        card.className = 'hadith-category-card glass-card';
        const icon = getHadithCategoryIcon(sub.id, sub.title);

        card.innerHTML = `
            <div class="hadith-cat-icon-box">
                <i class="fa-solid ${icon}"></i>
            </div>
            <div class="hadith-cat-info">
                <h4>${escapeHtml(sub.title)}</h4>
                <span class="hadith-cat-count">${sub.hadeeths_count || 0} ${getTranslation('hadith_count_label')}</span>
            </div>
            <div class="hadith-cat-arrow">
                <i class="fa-solid ${document.documentElement.dir === 'rtl' ? 'fa-arrow-left' : 'fa-arrow-right'}"></i>
            </div>
        `;

        card.addEventListener('click', () => openHadithCategory(sub));
        grid.appendChild(card);
    });
}

// 6. Open Specific Category and Fetch Hadiths List
async function openHadithCategory(category, page = 1) {
    currentHadithCategory = category;
    currentHadithPage = page;
    switchHadithSubview('list');

    const titleEl = $('hadith-active-category-title');
    if (titleEl) titleEl.textContent = category.title;

    await fetchHadithsByCategory(category.id, page, currentHadithPerPage, currentLang);
}

// 7. Fetch Hadiths List by Category
async function fetchHadithsByCategory(categoryId, page = 1, perPage = 20, lang = currentLang) {
    try {
        showHadithSpinner(true);
        const listContainer = $('hadith-cards-list');
        if (listContainer) listContainer.innerHTML = '';

        const url = HADEETH_API_BASE + '/hadeeths/list/?language=' + lang + '&category_id=' + categoryId + '&page=' + page + '&per_page=' + perPage;
        const res = await fetch(url);
        if (!res.ok) throw new Error('Failed to fetch hadiths list');
        const json = await res.json();

        currentHadithsList = json.data || [];
        const meta = json.meta || { current_page: page, last_page: 1, total_items: currentHadithsList.length, per_page: perPage };

        renderHadithsList(currentHadithsList, meta);
        renderHadithPagination(meta);
    } catch (err) {
        console.error('Fetch hadiths error:', err);
        showToast(getTranslation('hadith_no_results'), 'error');
    } finally {
        showHadithSpinner(false);
    }
}

// 8. Render Hadiths List
function renderHadithsList(hadiths, meta) {
    const listContainer = $('hadith-cards-list');
    const totalCountEl = $('hadith-list-total-count');
    if (!listContainer) return;

    listContainer.innerHTML = '';
    if (totalCountEl) {
        totalCountEl.textContent = (meta.total_items || hadiths.length) + ' ' + getTranslation('hadith_count_label');
    }

    if (hadiths.length === 0) {
        listContainer.innerHTML = `
            <div class="empty-state-card">
                <i class="fa-solid fa-book-open"></i>
                <h4>${getTranslation('hadith_no_results')}</h4>
            </div>
        `;
        return;
    }

    const frag = document.createDocumentFragment();

    hadiths.forEach((h, index) => {
        const itemNumber = ((meta.current_page - 1) * meta.per_page) + index + 1;
        const card = document.createElement('div');
        card.className = 'hadith-item-card glass-card';
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');

        const transPills = (h.translations || []).slice(0, 6).map(t => `<span class="trans-pill">${t}</span>`).join('');

        card.innerHTML = `
            <div class="hadith-item-header">
                <span class="hadith-item-number">#${itemNumber}</span>
                <span class="hadith-id-badge">ID: ${h.id}</span>
            </div>
            <h4 class="hadith-item-title">${escapeHtml(h.title)}</h4>
            <div class="hadith-item-footer">
                <div class="hadith-translations-pills">${transPills}</div>
                <button class="btn-primary-xs" onclick="event.stopPropagation(); openHadithDetail('${h.id}', '${currentLang}')">
                    <i class="fa-solid fa-book-open-reader"></i> ${getTranslation('hadith_view_details')}
                </button>
            </div>
        `;

        const onOpen = () => openHadithDetail(h.id, currentLang);
        card.addEventListener('click', onOpen);
        card.addEventListener('keydown', (e) => { if (e.key === 'Enter') onOpen(); });

        frag.appendChild(card);
    });

    listContainer.appendChild(frag);
}

// 9. Render Pagination Bar
function renderHadithPagination(meta) {
    const bar = $('hadith-pagination-bar');
    const currEl = $('hadith-page-current');
    const lastEl = $('hadith-page-last');
    const totalEl = $('hadith-page-total-items');
    const prevBtn = $('hadith-prev-page-btn');
    const nextBtn = $('hadith-next-page-btn');
    const pillsContainer = $('hadith-pagination-pills');

    if (!bar) return;

    const curPage = Number(meta.current_page) || 1;
    const lastPage = Number(meta.last_page) || 1;
    currentHadithTotalPages = lastPage;
    currentHadithTotalItems = Number(meta.total_items) || 0;

    if (currEl) currEl.textContent = curPage;
    if (lastEl) lastEl.textContent = lastPage;
    if (totalEl) totalEl.textContent = currentHadithTotalItems;

    if (prevBtn) {
        prevBtn.disabled = curPage <= 1;
        prevBtn.onclick = () => {
            if (curPage > 1) {
                openHadithCategory(currentHadithCategory, curPage - 1);
                window.scrollTo({ top: $('tab-hadith').offsetTop - 60, behavior: 'smooth' });
            }
        };
    }

    if (nextBtn) {
        nextBtn.disabled = curPage >= lastPage;
        nextBtn.onclick = () => {
            if (curPage < lastPage) {
                openHadithCategory(currentHadithCategory, curPage + 1);
                window.scrollTo({ top: $('tab-hadith').offsetTop - 60, behavior: 'smooth' });
            }
        };
    }

    if (pillsContainer) {
        pillsContainer.innerHTML = '';
        const pagesToShow = [];
        const start = Math.max(1, curPage - 2);
        const end = Math.min(lastPage, curPage + 2);

        for (let p = start; p <= end; p++) {
            pagesToShow.push(p);
        }

        pagesToShow.forEach(p => {
            const btn = document.createElement('button');
            btn.className = 'page-pill-btn ' + (p === curPage ? 'active' : '');
            btn.textContent = p;
            btn.onclick = () => {
                if (p !== curPage) {
                    openHadithCategory(currentHadithCategory, p);
                    window.scrollTo({ top: $('tab-hadith').offsetTop - 60, behavior: 'smooth' });
                }
            };
            pillsContainer.appendChild(btn);
        });
    }
}

// 10. Fetch Single Hadith Detail
async function fetchHadithDetail(id, lang = currentLang) {
    const cacheKey = id + '_' + lang;
    if (hadithDetailCache.has(cacheKey)) {
        return hadithDetailCache.get(cacheKey);
    }

    const res = await fetch(HADEETH_API_BASE + '/hadeeths/one/?language=' + lang + '&id=' + id);
    if (!res.ok) throw new Error('Failed to fetch hadith details');
    const data = await res.json();
    hadithDetailCache.set(cacheKey, data);
    return data;
}

// 11. Open and Render Full Hadith Detail View
async function openHadithDetail(id, lang = currentLang) {
    try {
        showHadithSpinner(true);
        activeHadithLang = lang;
        const data = await fetchHadithDetail(id, lang);
        activeHadithDetail = data;

        renderHadithDetail(data);
        switchHadithSubview('detail');
        window.scrollTo({ top: $('tab-hadith').offsetTop - 60, behavior: 'smooth' });
    } catch (err) {
        console.error('Open hadith detail error:', err);
        showToast(getTranslation('hadith_no_results'), 'error');
    } finally {
        showHadithSpinner(false);
    }
}

// 12. Render Hadith Detail View
function renderHadithDetail(data) {
    const titleEl = $('hadith-detail-title');
    const idEl = $('hadith-detail-id');
    const gradeEl = $('hadith-detail-grade');
    const attrEl = $('hadith-detail-attribution');
    const introEl = $('hadith-detail-intro');
    const matnEl = $('hadith-detail-matn');
    const explEl = $('hadith-detail-explanation');
    const hintsEl = $('hadith-detail-hints');
    const wordsEl = $('hadith-detail-words');
    const refEl = $('hadith-detail-reference');
    const langSelectEl = $('hadith-lang-select');

    if (titleEl) titleEl.textContent = data.title || '';
    if (idEl) idEl.textContent = '#' + data.id;
    
    if (gradeEl) {
        const gradeText = data.grade || getTranslation('hadith_grade');
        gradeEl.textContent = gradeText;
        gradeEl.className = 'hadith-grade-badge ' + ((gradeText.includes('صحيح') || gradeText.toLowerCase().includes('sahih')) ? 'sahih' : 'hasan');
    }
    if (attrEl) {
        attrEl.textContent = data.attribution || '';
        attrEl.style.display = data.attribution ? 'inline-flex' : 'none';
    }

    if (introEl) {
        introEl.textContent = data.hadeeth_intro || '';
        introEl.style.display = data.hadeeth_intro ? 'block' : 'none';
    }
    if (matnEl) {
        matnEl.textContent = data.hadeeth || data.title || '';
    }

    if (explEl) {
        explEl.textContent = data.explanation || getTranslation('hadith_hints_empty');
    }

    if (hintsEl) {
        hintsEl.innerHTML = '';
        const hints = Array.isArray(data.hints) ? data.hints : [];
        if (hints.length === 0) {
            hintsEl.innerHTML = `<p class="hadith-empty-notice">${getTranslation('hadith_hints_empty')}</p>`;
        } else {
            hints.forEach((h, idx) => {
                const hintCard = document.createElement('div');
                hintCard.className = 'hadith-hint-card glass-card';
                hintCard.innerHTML = `
                    <div class="hadith-hint-number">${idx + 1}</div>
                    <div class="hadith-hint-text">${escapeHtml(h)}</div>
                `;
                hintsEl.appendChild(hintCard);
            });
        }
    }

    if (wordsEl) {
        wordsEl.innerHTML = '';
        const words = Array.isArray(data.words_meanings) ? data.words_meanings : [];
        if (words.length === 0) {
            wordsEl.innerHTML = `<p class="hadith-empty-notice">${getTranslation('hadith_meanings_empty')}</p>`;
        } else {
            words.forEach(w => {
                const wordCard = document.createElement('div');
                wordCard.className = 'hadith-word-card glass-card';
                wordCard.innerHTML = `
                    <div class="hadith-word-term">${escapeHtml(w.word)}</div>
                    <div class="hadith-word-def">${escapeHtml(w.meaning)}</div>
                `;
                wordsEl.appendChild(wordCard);
            });
        }
    }

    if (refEl) {
        refEl.textContent = data.reference || getTranslation('hadith_source_attribution');
    }

    if (langSelectEl) {
        langSelectEl.innerHTML = '';
        const availableCodes = (data.translations && data.translations.length > 0) ? [...data.translations] : ['ar'];
        if (!availableCodes.includes('ar')) availableCodes.unshift('ar');

        availableCodes.forEach(code => {
            const opt = document.createElement('option');
            opt.value = code;
            const langObj = SUPPORTED_LANGUAGES.find(l => l.code === code);
            opt.textContent = langObj ? langObj.name : code.toUpperCase();
            if (code === activeHadithLang) opt.selected = true;
            langSelectEl.appendChild(opt);
        });

        langSelectEl.onchange = (e) => {
            openHadithDetail(data.id, e.target.value);
        };
    }

    switchHadithDetailTab('hadith-pane-explanation');
}

// 13. Switch Hadith Detail Tabs
function switchHadithDetailTab(paneId) {
    const tabBtns = document.querySelectorAll('.hadith-tab-btn');
    const panes = document.querySelectorAll('.hadith-pane');

    tabBtns.forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-hadith-tab') === paneId);
    });

    panes.forEach(pane => {
        pane.style.display = (pane.id === paneId) ? 'block' : 'none';
        pane.classList.toggle('active', pane.id === paneId);
    });
}

// 14. Search Hadiths via Keyword API
async function performHadithSearch(query) {
    if (!query || !query.trim()) return;
    hadithSearchQuery = query.trim();

    try {
        showHadithSpinner(true);
        switchHadithSubview('search');

        const queryDisplay = $('hadith-search-query-display');
        const resultsList = $('hadith-search-results-list');
        const emptyState = $('hadith-search-empty-state');
        const countBadge = $('hadith-search-results-count');

        if (queryDisplay) queryDisplay.textContent = hadithSearchQuery;
        if (resultsList) resultsList.innerHTML = '';

        const url = HADEETH_API_BASE + '/hadeeths/search/?phrase=' + encodeURIComponent(hadithSearchQuery) + '&language=' + currentLang;
        const res = await fetch(url);
        if (!res.ok) throw new Error('Search failed');
        const data = await res.json();

        hadithSearchResults = Array.isArray(data) ? data : [];

        if (countBadge) {
            countBadge.textContent = hadithSearchResults.length + ' ' + getTranslation('search_results');
        }

        if (hadithSearchResults.length === 0) {
            if (emptyState) emptyState.style.display = 'block';
            return;
        }

        if (emptyState) emptyState.style.display = 'none';
        const frag = document.createDocumentFragment();

        hadithSearchResults.forEach((h, idx) => {
            const card = document.createElement('div');
            card.className = 'hadith-item-card glass-card';
            card.innerHTML = `
                <div class="hadith-item-header">
                    <span class="hadith-item-number">#${idx + 1}</span>
                    <span class="hadith-id-badge">ID: ${h.id}</span>
                </div>
                <h4 class="hadith-item-title">${escapeHtml(h.title)}</h4>
                <div class="hadith-item-snippet">${h.hadith_text_highlights || escapeHtml(h.hadith_text || '')}</div>
                <div class="hadith-item-footer">
                    <button class="btn-primary-xs" onclick="openHadithDetail('${h.id}', '${currentLang}')">
                        <i class="fa-solid fa-book-open-reader"></i> ${getTranslation('hadith_view_details')}
                    </button>
                </div>
            `;

            card.addEventListener('click', () => openHadithDetail(h.id, currentLang));
            frag.appendChild(card);
        });

        resultsList.appendChild(frag);
    } catch (err) {
        console.error('Search hadiths error:', err);
        showToast(getTranslation('hadith_no_results'), 'error');
    } finally {
        showHadithSpinner(false);
    }
}

// 15. Fetch & Render Hadith of the Day
async function fetchDailyHadith() {
    try {
        const featuredIds = ['4560', '2962', '2758', '2932', '2941', '2935'];
        const dayIndex = new Date().getDate() % featuredIds.length;
        const targetId = featuredIds[dayIndex];

        const data = await fetchHadithDetail(targetId, currentLang);
        dailyHadithData = data;

        const gradeEl = $('daily-hadith-grade');
        const attrEl = $('daily-hadith-attr');
        const introEl = $('daily-hadith-intro');
        const textEl = $('daily-hadith-text');
        const explEl = $('daily-hadith-explanation');

        if (gradeEl) gradeEl.textContent = data.grade || 'صحيح';
        if (attrEl) attrEl.textContent = data.attribution || 'متفق عليه';
        if (introEl) introEl.textContent = data.hadeeth_intro || '';
        if (textEl) textEl.textContent = '«' + (data.title || data.hadeeth || '') + '»';
        if (explEl) explEl.textContent = data.explanation || '';
    } catch (err) {
        console.error('Daily hadith error:', err);
    }
}

// 16. Quick Hadith Modal Pop-up
async function openHadithModal(id) {
    const modal = $('hadith-modal');
    const loading = $('hadith-modal-loading');
    const body = $('hadith-modal-body');
    if (!modal) return;

    modal.style.display = 'flex';
    if (loading) loading.style.display = 'block';
    if (body) body.style.display = 'none';

    try {
        const data = await fetchHadithDetail(id, currentLang);
        $('modal-hadith-grade').textContent = data.grade || 'صحيح';
        $('modal-hadith-attribution').textContent = data.attribution || '';
        $('modal-hadith-title').textContent = data.title || '';
        $('modal-hadith-intro').textContent = data.hadeeth_intro || '';
        $('modal-hadith-matn').textContent = data.hadeeth || data.title || '';
        $('modal-hadith-explanation').textContent = data.explanation || '';

        const hintsList = $('modal-hadith-hints');
        const hintsSection = $('modal-hadith-hints-section');
        if (hintsList && hintsSection) {
            hintsList.innerHTML = '';
            const hints = Array.isArray(data.hints) ? data.hints : [];
            if (hints.length > 0) {
                hintsSection.style.display = 'block';
                hints.forEach(h => {
                    const li = document.createElement('li');
                    li.textContent = h;
                    hintsList.appendChild(li);
                });
            } else {
                hintsSection.style.display = 'none';
            }
        }

        $('modal-hadith-full-btn').onclick = () => {
            modal.style.display = 'none';
            switchTab('tab-hadith');
            openHadithDetail(data.id, currentLang);
        };

        $('modal-hadith-copy-btn').onclick = () => {
            const textToCopy = (data.hadeeth_intro || '') + ' ' + (data.hadeeth || data.title) + '\n[' + (data.grade || '') + ' - ' + (data.attribution || '') + ']';
            navigator.clipboard.writeText(textToCopy).then(() => {
                showToast(getTranslation('hadith_copied_toast'), 'success');
            });
        };

        if (loading) loading.style.display = 'none';
        if (body) body.style.display = 'block';
    } catch (e) {
        console.error('Modal error:', e);
        modal.style.display = 'none';
    }
}

// ==========================================================================
// 15. EVENT LISTENERS & ENHANCED MULTI-ATTRIBUTE SEARCH
// ==========================================================================

function setupEventListeners() {
    // Hadith Navigation & Breadcrumbs
    const navRootsBtn = $('hadith-nav-roots');
    if (navRootsBtn) {
        navRootsBtn.addEventListener('click', () => switchHadithSubview('roots'));
    }
    const navSubcatBtn = $('hadith-nav-subcat');
    if (navSubcatBtn) {
        navSubcatBtn.addEventListener('click', () => {
            if (currentHadithRoot) openHadithRootCategory(currentHadithRoot);
        });
    }

    // Back Buttons
    const backToRootsBtn = $('hadith-back-to-roots-btn');
    if (backToRootsBtn) backToRootsBtn.addEventListener('click', () => switchHadithSubview('roots'));

    const backToSubcatBtn = $('hadith-back-to-subcat-btn');
    if (backToSubcatBtn) {
        backToSubcatBtn.addEventListener('click', () => {
            if (currentHadithRoot) switchHadithSubview('subcategories');
            else switchHadithSubview('roots');
        });
    }

    const backToListBtn = $('hadith-back-to-list-btn');
    if (backToListBtn) {
        backToListBtn.addEventListener('click', () => {
            if (currentHadithCategory) switchHadithSubview('list');
            else switchHadithSubview('roots');
        });
    }

    const backFromSearchBtn = $('hadith-back-from-search-btn');
    if (backFromSearchBtn) backFromSearchBtn.addEventListener('click', () => switchHadithSubview('roots'));

    // Hadith Search Box
    const hadithSearchInp = $('hadith-search-input');
    const hadithSearchSubmit = $('hadith-search-submit-btn');
    const hadithSearchClear = $('hadith-search-clear');

    if (hadithSearchSubmit && hadithSearchInp) {
        hadithSearchSubmit.addEventListener('click', () => performHadithSearch(hadithSearchInp.value));
        hadithSearchInp.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') performHadithSearch(hadithSearchInp.value);
        });
        hadithSearchInp.addEventListener('input', (e) => {
            if (hadithSearchClear) hadithSearchClear.style.display = e.target.value ? 'flex' : 'none';
        });
    }

    if (hadithSearchClear && hadithSearchInp) {
        hadithSearchClear.addEventListener('click', () => {
            hadithSearchInp.value = '';
            hadithSearchClear.style.display = 'none';
            switchHadithSubview('roots');
        });
    }

    // Hadith Detail Tabs
    document.querySelectorAll('.hadith-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetPane = btn.getAttribute('data-hadith-tab');
            switchHadithDetailTab(targetPane);
        });
    });

    // Hadith Detail Copy & Bookmark
    const detailCopyTextBtn = $('hadith-detail-copy-text-btn');
    if (detailCopyTextBtn) {
        detailCopyTextBtn.addEventListener('click', () => {
            if (!activeHadithDetail) return;
            const text = (activeHadithDetail.hadeeth_intro || '') + ' ' + (activeHadithDetail.hadeeth || activeHadithDetail.title) + '\n[' + (activeHadithDetail.grade || '') + ' - ' + (activeHadithDetail.attribution || '') + ']';
            navigator.clipboard.writeText(text).then(() => showToast(getTranslation('hadith_copied_toast'), 'success'));
        });
    }

    const detailCopyAllBtn = $('hadith-detail-copy-all-btn');
    if (detailCopyAllBtn) {
        detailCopyAllBtn.addEventListener('click', () => {
            if (!activeHadithDetail) return;
            const hintsText = (activeHadithDetail.hints || []).map((h, i) => (i + 1) + '. ' + h).join('\n');
            const fullText = (activeHadithDetail.hadeeth_intro || '') + ' ' + (activeHadithDetail.hadeeth || activeHadithDetail.title) + '\n\n[' + getTranslation('hadith_explanation_tab') + ']:\n' + (activeHadithDetail.explanation || '') + '\n\n[' + getTranslation('hadith_hints_tab') + ']:\n' + hintsText + '\n\n[' + (activeHadithDetail.grade || '') + ' - ' + (activeHadithDetail.attribution || '') + ' - HadeethEnc.com]';
            navigator.clipboard.writeText(fullText).then(() => showToast(getTranslation('hadith_copied_toast'), 'success'));
        });
    }

    const detailBookmarkBtn = $('hadith-detail-bookmark-btn');
    if (detailBookmarkBtn) {
        detailBookmarkBtn.addEventListener('click', () => {
            showToast(getTranslation('hadith_bookmarked_toast'), 'success');
        });
    }

    // Daily Hadith Action Buttons
    const dailyViewBtn = $('daily-hadith-view-btn');
    if (dailyViewBtn) {
        dailyViewBtn.addEventListener('click', () => {
            if (dailyHadithData) {
                openHadithDetail(dailyHadithData.id, currentLang);
            }
        });
    }

    const dailyCopyBtn = $('daily-hadith-copy-btn');
    if (dailyCopyBtn) {
        dailyCopyBtn.addEventListener('click', () => {
            if (!dailyHadithData) return;
            const text = (dailyHadithData.hadeeth_intro || '') + ' ' + (dailyHadithData.hadeeth || dailyHadithData.title) + '\n[' + (dailyHadithData.grade || '') + ' - ' + (dailyHadithData.attribution || '') + ']';
            navigator.clipboard.writeText(text).then(() => showToast(getTranslation('hadith_copied_toast'), 'success'));
        });
    }

    const dailyBookmarkBtn = $('daily-hadith-bookmark-btn');
    if (dailyBookmarkBtn) {
        dailyBookmarkBtn.addEventListener('click', () => {
            showToast(getTranslation('hadith_bookmarked_toast'), 'success');
        });
    }

    // Per Page Select
    const perPageSelect = $('hadith-per-page-select');
    if (perPageSelect) {
        perPageSelect.addEventListener('change', (e) => {
            currentHadithPerPage = Number(e.target.value) || 20;
            if (currentHadithCategory) {
                openHadithCategory(currentHadithCategory, 1);
            }
        });
    }

    // Hadith Modal Close
    const closeHadithModalBtn = $('close-hadith-modal-btn');
    const hadithModalEl = $('hadith-modal');
    if (closeHadithModalBtn && hadithModalEl) {
        closeHadithModalBtn.addEventListener('click', () => hadithModalEl.style.display = 'none');
        window.addEventListener('click', (e) => {
            if (e.target === hadithModalEl) hadithModalEl.style.display = 'none';
        });
    }

    // Theme Toggle (Desktop & Mobile Header)
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    if (mobileThemeToggle) {
        mobileThemeToggle.addEventListener('click', toggleTheme);
    }

    // Drawer Segmented Theme Controls
    if (drawerThemeDark) {
        drawerThemeDark.addEventListener('click', () => setTheme('dark'));
    }
    if (drawerThemeLight) {
        drawerThemeLight.addEventListener('click', () => setTheme('light'));
    }

    // Desktop Language Selector
    if (langSelect) {
        langSelect.addEventListener('change', (e) => applyLanguageChange(e.target.value));
    }
    if (mobileLangSelect) {
        mobileLangSelect.addEventListener('change', (e) => applyLanguageChange(e.target.value));
    }

    // Mobile Language Trigger (Header Pill & Drawer Button)
    if (mobileLangTrigger) {
        mobileLangTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            openMobileLangModal();
        });
    }
    if (drawerLangBtn) {
        drawerLangBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            openMobileLangModal();
        });
    }

    // Mobile Language Modal Controls
    if (mobileLangModalClose) {
        mobileLangModalClose.addEventListener('click', (e) => {
            e.stopPropagation();
            closeMobileLangModal();
        });
    }
    if (mobileLangModalOverlay) {
        mobileLangModalOverlay.addEventListener('click', (e) => {
            e.stopPropagation();
            closeMobileLangModal();
        });
    }

    // Font Scaler
    fontDecreaseBtn.addEventListener('click', () => adjustFontSize(-0.2));
    fontIncreaseBtn.addEventListener('click', () => adjustFontSize(0.2));
    fontResetBtn.addEventListener('click', resetFontSize);

    // Navigation Tabs
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            switchTab(btn.getAttribute('data-tab'));
            searchInput.value = '';
            searchClearBtn.style.display = 'none';
        });
    });

    // Mobile Drawer Toggle (Toggle on click)
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleMobileDrawer();
        });
    }
    if (mobileDrawerClose) {
        mobileDrawerClose.addEventListener('click', (e) => {
            e.stopPropagation();
            closeMobileDrawer();
        });
    }
    if (mobileDrawerOverlay) {
        mobileDrawerOverlay.addEventListener('click', (e) => {
            e.stopPropagation();
            closeMobileDrawer();
        });
    }

    // Global Click: Close Drawer when clicking anywhere outside
    document.addEventListener('click', (e) => {
        if (mobileDrawer && mobileDrawer.classList.contains('open')) {
            if (!mobileDrawer.contains(e.target) && (!mobileMenuToggle || !mobileMenuToggle.contains(e.target))) {
                closeMobileDrawer();
            }
        }
    });

    // Mobile Drawer Navigation Items
    mobileDrawerItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.stopPropagation();
            const tabId = item.getAttribute('data-tab');
            switchTab(tabId);
            searchInput.value = '';
            searchClearBtn.style.display = 'none';
            closeMobileDrawer();
        });
    });

    // Touch Gestures: Swipe-to-close Mobile Drawer
    if (mobileDrawer) {
        let drawerTouchStartX = 0;
        let drawerTouchStartY = 0;
        mobileDrawer.addEventListener('touchstart', (e) => {
            drawerTouchStartX = e.touches[0].clientX;
            drawerTouchStartY = e.touches[0].clientY;
        }, { passive: true });

        mobileDrawer.addEventListener('touchend', (e) => {
            const touchEndX = e.changedTouches[0].clientX;
            const touchEndY = e.changedTouches[0].clientY;
            const deltaX = touchEndX - drawerTouchStartX;
            const deltaY = touchEndY - drawerTouchStartY;

            // Only trigger if horizontal swipe is dominant
            if (Math.abs(deltaX) > Math.abs(deltaY) * 1.5) {
                const isRtl = document.documentElement.dir === 'rtl';
                // In RTL, drawer is on the right -> swipe right (deltaX > 60) closes it
                // In LTR, drawer is on the left -> swipe left (deltaX < -60) closes it
                if ((isRtl && deltaX > 60) || (!isRtl && deltaX < -60)) {
                    closeMobileDrawer();
                }
            }
        }, { passive: true });
    }

    // Touch Gestures: Swipe-down to close Language Sheet Modal
    if (mobileLangModal) {
        let sheetTouchStartY = 0;
        mobileLangModal.addEventListener('touchstart', (e) => {
            sheetTouchStartY = e.touches[0].clientY;
        }, { passive: true });

        mobileLangModal.addEventListener('touchend', (e) => {
            const sheetTouchEndY = e.changedTouches[0].clientY;
            const deltaY = sheetTouchEndY - sheetTouchStartY;
            if (deltaY > 70) {
                closeMobileLangModal();
            }
        }, { passive: true });
    }

    // Keyboard Accessibility: Escape key closes active drawer or modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (mobileLangModal && mobileLangModal.classList.contains('open')) {
                closeMobileLangModal();
            } else if (mobileDrawer && mobileDrawer.classList.contains('open')) {
                closeMobileDrawer();
            }
        }
    });

    // Surah Filter Chips
    filterChipBtns.forEach(chip => {
        chip.addEventListener('click', () => {
            filterChipBtns.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            currentSurahFilter = chip.getAttribute('data-filter');
            applySurahFilter();
        });
    });

    // Reciter Riwayah Filter Chips
    reciterFilterChipBtns.forEach(chip => {
        chip.addEventListener('click', () => {
            reciterFilterChipBtns.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            currentReciterFilter = chip.getAttribute('data-rewaya-filter');
            applyReciterFilter();
        });
    });

    // TV Filter Chips
    tvFilterChipBtns.forEach(chip => {
        chip.addEventListener('click', () => {
            tvFilterChipBtns.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            currentTvFilter = chip.getAttribute('data-tv-filter');
            applyTvFilter();
        });
    });

    // Smart Multi-Attribute Search Input with Debounce
    const handleSearchInput = debounce((e) => {
        const q = e.target.value.toLowerCase().trim();
        searchClearBtn.style.display = q ? 'flex' : 'none';

        let count = 0;

        // 1. Reader Tab
        if ($('tab-reader').classList.contains('active')) {
            if (surahDetailView.classList.contains('active')) switchReaderView('list');
            if (!q) { 
                applySurahFilter(); 
                if (searchResultsCounter) searchResultsCounter.style.display = 'none';
                return; 
            }
            const filtered = allSurahs.filter(s =>
                `${s.name_simple} ${s.name_arabic} ${s.translated_name?.name || ''} ${s.id}`.toLowerCase().includes(q)
            );
            count = filtered.length;
            renderSurahs(filtered);
        }

        // 2. Reciters Tab (Searches Sheikh name AND Riwayah)
        if ($('tab-reciters').classList.contains('active')) {
            if (reciterDetailView.classList.contains('active')) switchReciterView('list');
            if (!q) { 
                applyReciterFilter(); 
                if (searchResultsCounter) searchResultsCounter.style.display = 'none';
                return; 
            }
            const filtered = allReciters.filter(r => {
                const moshafNames = (r.moshaf || []).map(m => m.name).join(' ');
                return `${r.name} ${moshafNames}`.toLowerCase().includes(q);
            });
            count = filtered.length;
            renderReciters(filtered);
        }

        // 3. Radios Tab
        if ($('tab-radios').classList.contains('active')) {
            if (!q) { 
                renderRadios(allRadios); 
                if (searchResultsCounter) searchResultsCounter.style.display = 'none';
                return; 
            }
            const filtered = allRadios.filter(r => r.name.toLowerCase().includes(q));
            count = filtered.length;
            renderRadios(filtered);
        }

        // 4. Hadith Tab
        if ($('tab-hadith').classList.contains('active')) {
            if (!q) { 
                switchHadithSubview('roots'); 
                if (searchResultsCounter) searchResultsCounter.style.display = 'none';
                return; 
            }
            performHadithSearch(q);
            return;
        }

        // 5. TV Channels Tab
        if ($('tab-tv').classList.contains('active')) {
            if (!q) { 
                applyTvFilter(); 
                if (searchResultsCounter) searchResultsCounter.style.display = 'none';
                return; 
            }
            const filtered = TV_CHANNELS.filter(ch =>
                `${ch.name} ${ch.name_en} ${ch.desc} ${ch.desc_en} ${ch.country} ${ch.category_label}`.toLowerCase().includes(q)
            );
            count = filtered.length;
            renderTvChannels(filtered);
        }

        // Update Results Counter Pill
        if (searchResultsCounter) {
            if (q) {
                searchResultsCounter.textContent = `${count}`;
                searchResultsCounter.style.display = 'inline-flex';
            } else {
                searchResultsCounter.style.display = 'none';
            }
        }
    }, 120);

    searchInput.addEventListener('input', (e) => {
        searchClearBtn.style.display = e.target.value.trim() ? 'flex' : 'none';
        handleSearchInput(e);
    });

    searchClearBtn.addEventListener('click', () => {
        searchInput.value = '';
        searchClearBtn.style.display = 'none';
        if (searchResultsCounter) searchResultsCounter.style.display = 'none';
        searchInput.focus();
        if ($('tab-reader').classList.contains('active')) applySurahFilter();
        else if ($('tab-reciters').classList.contains('active')) applyReciterFilter();
        else if ($('tab-radios').classList.contains('active')) renderRadios(allRadios);
        else if ($('tab-tv').classList.contains('active')) applyTvFilter();
    });

    // Back Buttons
    backButton.addEventListener('click', () => switchReaderView('list'));
    reciterBackButton.addEventListener('click', () => switchReciterView('list'));

    // Bulk Download
    downloadAllBtn.addEventListener('click', bulkDownloadSurahs);
    cancelDownloadBtn.addEventListener('click', () => {
        activeBulkDownload = false;
        downloadModal.style.display = 'none';
        showToast(getTranslation('cancel'), 'info');
    });

    // Brand Logo -> Go Home
    brandLogo.addEventListener('click', () => {
        switchTab('tab-reader');
        switchReaderView('list');
        searchInput.value = '';
        searchClearBtn.style.display = 'none';
        applySurahFilter();
    });
    brandLogo.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') brandLogo.click();
    });

    // Player Buttons
    playerPlayBtn.addEventListener('click', toggleAudioPlayback);
    playerNextBtn.addEventListener('click', playNextTrack);
    playerPrevBtn.addEventListener('click', playPrevTrack);
    playerSpeedBtn.addEventListener('click', cyclePlaybackSpeed);
    playerRepeatBtn.addEventListener('click', toggleRepeat);

    // Modals
    closeTafsirBtn.addEventListener('click', () => {
        tafsirModal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === tafsirModal) tafsirModal.style.display = 'none';
        if (e.target === downloadModal) {
            activeBulkDownload = false;
            downloadModal.style.display = 'none';
        }
    });

    // Keyboard Shortcuts
    window.addEventListener('keydown', (e) => {
        const isInput = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName);

        // Escape -> Close Modals & Blur Search
        if (e.key === 'Escape') {
            closeMobileDrawer();
            tafsirModal.style.display = 'none';
            if (activeBulkDownload) {
                activeBulkDownload = false;
                downloadModal.style.display = 'none';
            }
            if (document.activeElement === searchInput) searchInput.blur();
            return;
        }

        // Focus Search: / or Ctrl+K
        if ((e.key === '/' || (e.ctrlKey && e.key.toLowerCase() === 'k')) && !isInput) {
            e.preventDefault();
            searchInput.focus();
            return;
        }

        // Space -> Toggle Audio or TV (when not in input)
        if (e.code === 'Space' && !isInput) {
            e.preventDefault();
            if ($('tab-tv').classList.contains('active')) {
                toggleTvPlayback();
            } else {
                toggleAudioPlayback();
            }
            return;
        }

        // Arrow Seek
        if (!isInput && audioElement.src && !isRadioStream && !$('tab-tv').classList.contains('active')) {
            if (e.key === 'ArrowRight') {
                audioElement.currentTime = Math.min(audioElement.duration, audioElement.currentTime + 5);
            } else if (e.key === 'ArrowLeft') {
                audioElement.currentTime = Math.max(0, audioElement.currentTime - 5);
            }
        }
    });

    // Floating Back to Top Button Listener
    const floatingBackToTopBtn = $('floating-back-to-top');
    if (floatingBackToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 350) {
                floatingBackToTopBtn.classList.add('visible');
            } else {
                floatingBackToTopBtn.classList.remove('visible');
            }
        }, { passive: true });

        floatingBackToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

// ==========================================================================
// 16. APPLICATION BOOTSTRAP
// ==========================================================================
document.addEventListener('DOMContentLoaded', init);
