/* ==========================================================================
   AL-QURAN PLATFORM — APPLICATION SCRIPT
   Built with UI/UX Pro Max Architecture: Comprehensive State Management,
   Audio Engine, MediaSession API, Bookmark Sync, Font Scaler & I18N Engine
   ========================================================================== */

'use strict';

// ==========================================================================
// 1. CONSTANTS & API ENDPOINTS
// ==========================================================================
const API_BASE = 'https://api.quran.com/api/v4';
const AUDIO_API_BASE = 'https://www.mp3quran.net/api/v3';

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
            ur: "کہہ دو: اے میرے بندو جنہوں نے اپنی جانوں پر زیادتی کی ہے! اللہ کی رحمت سے مایوس نہ ہو。",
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
// 2. APPLICATION STATE
// ==========================================================================
let currentLang = 'ar';
let currentTheme = 'dark';
let currentFilter = 'all';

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
const themeToggle = $('theme-toggle');
const langSelect = $('lang-select');
const tabBtns = document.querySelectorAll('.tab-btn');
const tabPanes = document.querySelectorAll('.tab-pane');

// Filter Chips
const filterChipBtns = document.querySelectorAll('.chip-btn');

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
const reciterBackButton = $('reciter-back-button');
const downloadAllBtn = $('download-all-btn');

// Radios Tab
const radiosGrid = $('radios-grid');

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
    langSelect.innerHTML = '';
    SUPPORTED_LANGUAGES.forEach(l => {
        const opt = document.createElement('option');
        opt.value = l.code;
        opt.textContent = l.name;
        if (l.code === currentLang) opt.selected = true;
        langSelect.appendChild(opt);
    });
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
}

function updateThemeIcon(theme) {
    themeToggle.querySelector('i').className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}

function toggleTheme() {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('qran_theme', currentTheme);
    updateThemeIcon(currentTheme);
}

let activeDailyAyahIndex = 0;

function setupDailyAyah() {
    const item = DAILY_AYAHS[activeDailyAyahIndex];
    if (!item) return;

    dailyAyahText.textContent = item.arabic;
    
    // Choose translation in user's current language or fallback to English
    const transText = item.trans[currentLang] || item.trans['en'] || item.trans['ar'];
    const refText = item.ref[currentLang] || item.ref['ar'] || item.ref['en'];
    
    dailyAyahTrans.textContent = transText;
    dailyAyahCard.querySelector('.daily-ayah-ref span').textContent = refText;

    dailyAyahPlayBtn.onclick = (e) => {
        e.stopPropagation();
        playAudio(item.audio, null, refText, item.arabic);
    };
}

// ==========================================================================
// 6. FONT SIZE CONTROLS
// ==========================================================================

let currentScaleNum = 2.2;

function adjustFontSize(delta) {
    currentScaleNum = Math.min(Math.max(1.6, currentScaleNum + delta), 3.4);
    const newScale = `${currentScaleNum.toFixed(2)}rem`;
    document.documentElement.style.setProperty('--quran-font-scale', newScale);
    localStorage.setItem('qran_font_scale', newScale);
}

function resetFontSize() {
    currentScaleNum = 2.2;
    const defaultScale = '2.2rem';
    document.documentElement.style.setProperty('--quran-font-scale', defaultScale);
    localStorage.setItem('qran_font_scale', defaultScale);
}

// ==========================================================================
// 7. BOOKMARKS MANAGEMENT
// ==========================================================================

function loadBookmarks() {
    try {
        bookmarks = JSON.parse(localStorage.getItem('qran_bookmarks')) || [];
    } catch {
        bookmarks = [];
    }
    renderBookmarks();
}

function toggleBookmark(verseObj) {
    const index = bookmarks.findIndex(b => b.surahId === verseObj.surahId && b.verseNumber === verseObj.verseNumber);
    if (index > -1) {
        bookmarks.splice(index, 1);
        showToast(getTranslation('ayah_unbookmarked'), 'info');
    } else {
        bookmarks.unshift(verseObj);
        showToast(getTranslation('ayah_bookmarked'), 'success');
    }
    localStorage.setItem('qran_bookmarks', JSON.stringify(bookmarks));
    renderBookmarks();
    updateBookmarkButtonsState();
}

function isVerseBookmarked(surahId, verseNumber) {
    return bookmarks.some(b => b.surahId === surahId && b.verseNumber === verseNumber);
}

function updateBookmarkButtonsState() {
    document.querySelectorAll('.ayah-action-btn.bookmark-btn').forEach(btn => {
        const surahId = Number(btn.getAttribute('data-surah-id'));
        const verseNum = Number(btn.getAttribute('data-verse-num'));
        const active = isVerseBookmarked(surahId, verseNum);
        btn.classList.toggle('bookmarked', active);
        btn.querySelector('i').className = active ? 'fa-solid fa-bookmark' : 'fa-regular fa-bookmark';
    });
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

    bookmarks.forEach(b => {
        const card = document.createElement('div');
        card.className = 'verse-card glass-card';
        card.innerHTML = `
            <div class="verse-header">
                <div style="display:flex; align-items:center; gap:0.75rem;">
                    <div class="verse-number-circle">${b.verseNumber}</div>
                    <strong style="color:var(--color-primary);">${escapeHtml(b.surahName)} (${b.surahId}:${b.verseNumber})</strong>
                </div>
                <div class="verse-actions-toolbar">
                    <button class="ayah-action-btn" title="${escapeHtml(getTranslation('read_surah'))}" onclick="openSurah(${b.surahId})">
                        <i class="fa-solid fa-book-open" aria-hidden="true"></i>
                    </button>
                    <button class="ayah-action-btn" title="${escapeHtml(getTranslation('copy_ayah'))}" onclick="copyAyahText('${escapeHtml(b.arabic)}', '${escapeHtml(b.surahName)}', ${b.verseNumber})">
                        <i class="fa-regular fa-copy" aria-hidden="true"></i>
                    </button>
                    <button class="ayah-action-btn bookmarked" title="${escapeHtml(getTranslation('remove_bookmark'))}" onclick="toggleBookmark({surahId: ${b.surahId}, verseNumber: ${b.verseNumber}})">
                        <i class="fa-solid fa-trash-can" aria-hidden="true"></i>
                    </button>
                </div>
            </div>
            <div class="verse-arabic">${b.arabic}</div>
            ${b.translation ? `<div class="verse-translation">${b.translation}</div>` : ''}
        `;
        frag.appendChild(card);
    });

    bookmarksContainer.appendChild(frag);
}

function copyAyahText(arabic, surahName, verseNumber) {
    const textToCopy = `﴿ ${arabic} ﴾ [${surahName}: ${verseNumber}]`;
    navigator.clipboard.writeText(textToCopy).then(() => {
        showToast(getTranslation('ayah_copied'), 'success');
    }).catch(() => {
        showToast(getTranslation('copy_error'), 'error');
    });
}

// ==========================================================================
// 8. TAFSIR MODAL
// ==========================================================================

async function openTafsir(surahId, verseNumber, arabicText) {
    tafsirModal.style.display = 'flex';
    tafsirModalAyah.textContent = `﴿ ${arabicText} ﴾`;
    tafsirModalText.textContent = '';
    tafsirLoading.style.display = 'block';

    try {
        // Quran.com Tafsir endpoint (Tafseer Al-Muyassar = 16 (ar), Ibn Kathir = 169 (en))
        const tafsirId = currentLang === 'ar' ? 16 : 169;
        const resp = await fetch(`${API_BASE}/tafsirs/${tafsirId}/by_ayah/${surahId}:${verseNumber}`);
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const data = await resp.json();
        
        if (data.tafsir && data.tafsir.text) {
            tafsirModalText.innerHTML = data.tafsir.text;
        } else {
            tafsirModalText.textContent = getTranslation('tafsir_not_available');
        }
    } catch (e) {
        console.error('openTafsir error:', e);
        tafsirModalText.textContent = getTranslation('tafsir_not_available');
    } finally {
        tafsirLoading.style.display = 'none';
    }
}

// ==========================================================================
// 9. TAB & VIEW NAVIGATION
// ==========================================================================

function switchTab(targetId) {
    tabBtns.forEach(btn => {
        const active = btn.getAttribute('data-tab') === targetId;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', active);
    });
    tabPanes.forEach(pane => pane.classList.toggle('active', pane.id === targetId));
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function switchReaderView(view) {
    surahListView.classList.toggle('active', view === 'list');
    surahDetailView.classList.toggle('active', view === 'detail');
    if (view === 'list') {
        currentSurahId = null;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function switchReciterView(view) {
    recitersListView.classList.toggle('active', view === 'list');
    reciterDetailView.classList.toggle('active', view === 'detail');
    if (view === 'list') {
        currentReciter = null;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// ==========================================================================
// 10. SURAH READER LOGIC (QURAN.COM API)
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
    if (currentFilter === 'meccan') {
        filtered = filtered.filter(s => s.revelation_place === 'makkah');
    } else if (currentFilter === 'medinan') {
        filtered = filtered.filter(s => s.revelation_place === 'madinah');
    } else if (currentFilter === 'popular') {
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
        card.setAttribute('aria-label', s.name_arabic);
        
        const isMeccan = s.revelation_place === 'makkah';
        const typeLabel = isMeccan ? getTranslation('meccan') : getTranslation('medinan');
        const badgeClass = isMeccan ? 'meccan' : 'medinan';

        card.innerHTML = `
            <div class="surah-number-badge">${s.id}</div>
            <div class="surah-info">
                <h3>${escapeHtml(s.name_simple)}</h3>
                <div class="surah-meta-row">
                    <span class="revelation-badge ${badgeClass}">${typeLabel}</span>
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

// ==========================================================================
// 11. RECITERS LOGIC (MP3QURAN.NET API)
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
            renderReciters(allReciters);
        }
    } catch (e) {
        console.error('fetchReciters error:', e);
        recitersGrid.innerHTML = `<p style="text-align:center;grid-column:1/-1;padding:2rem;">${escapeHtml(getTranslation('error_loading'))}</p>`;
    } finally {
        recitersLoadingSpinner.style.display = 'none';
        recitersGrid.style.display = 'grid';
    }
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

function openReciter(reciter) {
    currentReciter = reciter;
    switchReciterView('detail');
    detailReciterName.textContent = reciter.name;
    const moshaf = reciter.moshaf && reciter.moshaf.length > 0 ? reciter.moshaf[0] : null;
    detailReciterRewaya.textContent = moshaf ? moshaf.name : '';

    reciterSurahsGrid.innerHTML = '';
    if (!moshaf || !moshaf.surah_list) return;

    const ids = moshaf.surah_list.split(',').map(Number);
    const frag = document.createDocumentFragment();
    currentReciterSurahsToDownload = [];
    currentPlaylist = [];

    ids.forEach((id, idx) => {
        const surah = allSurahs.find(s => s.id === id);
        const sName = surah ? surah.name_arabic : `سورة ${id}`;
        const sSimple = surah ? surah.name_simple : `Surah ${id}`;
        const audioUrl = buildAudioUrl(moshaf.server, id);

        const playlistItem = {
            id,
            url: audioUrl,
            title: `سورة ${sName}`,
            subtitle: `${reciter.name} • ${moshaf.name}`,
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
// 12. RADIOS LOGIC (MP3QURAN.NET API)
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
// 13. AUDIO ENGINE & GLOBAL PLAYER
// ==========================================================================

function buildAudioUrl(baseUrl, surahId) {
    let url = baseUrl;
    if (!url.endsWith('/')) url += '/';
    return `${url}${surahId.toString().padStart(3, '0')}.mp3`;
}

function playAudio(url, surahId, subtitle, title) {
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
        console.error('Audio play failed:', e);
        showToast(getTranslation('audio_error'), 'error');
        playerArtwork.classList.add('paused');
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
        audioElement.play().catch(() => showToast(getTranslation('audio_error'), 'error'));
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

audioElement.addEventListener('error', () => {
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
    audioElement.src = '';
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

        setTimeout(() => URL.revokeObjectURL(blobUrl), 6000);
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

    try {
        const dirHandle = await window.showDirectoryPicker({ mode: 'readwrite' });
        activeBulkDownload = true;
        downloadModal.style.display = 'flex';

        const total = currentReciterSurahsToDownload.length;

        for (let i = 0; i < total; i++) {
            if (!activeBulkDownload) break;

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
            } catch (err) {
                console.error('File write error:', item.filename, err);
            }
        }
    } catch (e) {
        if (e.name !== 'AbortError') {
            console.error('Directory error:', e);
            showToast(getTranslation('folder_error'), 'error');
        }
    } finally {
        activeBulkDownload = false;
        downloadModal.style.display = 'none';
        showToast(getTranslation('download_complete'), 'success');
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
// 15. EVENT LISTENERS & KEYBOARD SHORTCUTS
// ==========================================================================

function setupEventListeners() {
    // Theme Toggle
    themeToggle.addEventListener('click', toggleTheme);

    // Language Selector
    langSelect.addEventListener('change', async (e) => {
        currentLang = e.target.value;
        localStorage.setItem('qran_lang', currentLang);
        updateUIText();
        await Promise.allSettled([fetchSurahs(), fetchReciters(), fetchRadios()]);
        if (currentSurahId && surahDetailView.classList.contains('active')) {
            openSurah(currentSurahId);
        }
    });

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

    // Filter Chips
    filterChipBtns.forEach(chip => {
        chip.addEventListener('click', () => {
            filterChipBtns.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            currentFilter = chip.getAttribute('data-filter');
            applySurahFilter();
        });
    });

    // Search Input
    searchInput.addEventListener('input', (e) => {
        const q = e.target.value.toLowerCase().trim();
        searchClearBtn.style.display = q ? 'flex' : 'none';

        // Reader Tab
        if ($('tab-reader').classList.contains('active')) {
            if (surahDetailView.classList.contains('active')) switchReaderView('list');
            if (!q) { applySurahFilter(); return; }
            const filtered = allSurahs.filter(s =>
                `${s.name_simple} ${s.name_arabic} ${s.translated_name?.name || ''} ${s.id}`.toLowerCase().includes(q)
            );
            renderSurahs(filtered);
        }

        // Reciters Tab
        if ($('tab-reciters').classList.contains('active')) {
            if (reciterDetailView.classList.contains('active')) switchReciterView('list');
            if (!q) { renderReciters(allReciters); return; }
            renderReciters(allReciters.filter(r => r.name.toLowerCase().includes(q)));
        }

        // Radios Tab
        if ($('tab-radios').classList.contains('active')) {
            if (!q) { renderRadios(allRadios); return; }
            renderRadios(allRadios.filter(r => r.name.toLowerCase().includes(q)));
        }
    });

    searchClearBtn.addEventListener('click', () => {
        searchInput.value = '';
        searchClearBtn.style.display = 'none';
        searchInput.focus();
        if ($('tab-reader').classList.contains('active')) applySurahFilter();
        else if ($('tab-reciters').classList.contains('active')) renderReciters(allReciters);
        else if ($('tab-radios').classList.contains('active')) renderRadios(allRadios);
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

        // Space -> Toggle Audio (when not in input)
        if (e.code === 'Space' && !isInput) {
            e.preventDefault();
            toggleAudioPlayback();
            return;
        }

        // Arrow Seek
        if (!isInput && audioElement.src && !isRadioStream) {
            if (e.key === 'ArrowRight') {
                audioElement.currentTime = Math.min(audioElement.duration, audioElement.currentTime + 5);
            } else if (e.key === 'ArrowLeft') {
                audioElement.currentTime = Math.max(0, audioElement.currentTime - 5);
            }
        }
    });
}

// ==========================================================================
// 16. APPLICATION BOOTSTRAP
// ==========================================================================
document.addEventListener('DOMContentLoaded', init);
