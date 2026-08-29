/* ==========================================================================
   AL-QURAN PLATFORM — INTERNATIONALIZATION & TRANSLATIONS
   Comprehensive translation dictionary supporting 8 languages:
   Arabic, English, French, Urdu, Indonesian, Turkish, Russian, Bengali
   ========================================================================== */

const UI_TRANSLATIONS = {
    // --------------------------------------------------------------------------
    // 1. ARABIC (العربية) - Default RTL
    // --------------------------------------------------------------------------
    'ar': {
        app_title: 'القرآن الكريم',
        app_tagline: 'نور وهداية وتلاوة',
        search_placeholder: 'ابحث عن سورة، قارئ، أو إذاعة...',
        theme_toggle_title: 'تبديل المظهر الليلي والفاتح',
        lang_select_title: 'اختر لغة المنصة',
        
        // Main Navigation Tabs
        tab_read: 'المصحف الشريف',
        tab_listen: 'أصوات القراء',
        tab_radios: 'الإذاعات المباشرة',
        tab_bookmarks: 'المفضلة والعلامات',
        
        // Hero Section & Stats
        hero_title: 'القرآن الكريم',
        hero_subtitle: 'اقرأ، تدبر، واستمع إلى آيات الذكر الحكيم بأجمل التلاوات القرآنية.',
        stat_surahs: 'سورة كريمة',
        stat_verses: 'آية مباركة',
        stat_reciters: 'قارئ وشيخ',
        stat_radios: 'إذاعة حية',
        daily_verse: 'آية وتدبر',
        
        // Quick Filters
        filter_all: 'جميع السور (114)',
        filter_meccan: 'السور المكية',
        filter_medinan: 'السور المدنية',
        filter_popular: 'الأكثر قراءة',
        
        // Surah List & Detail
        back_to_surahs: 'العودة للسور',
        play_surah: 'استماع للسورة',
        verses: 'آيات',
        meccan: 'مكية',
        medinan: 'مدنية',
        font_size: 'حجم الخط',
        listen_ayah: 'استمع للآية',
        tafsir_ayah: 'تفسير الآية',
        copy_ayah: 'نسخ الآية',
        bookmark_ayah: 'حفظ في المفضلة',
        no_surahs_found: 'لا توجد سور مطابقة لخيارات البحث.',
        
        // Reciters Tab
        reciters_title: 'أصوات القراء والتلاوات',
        reciters_subtitle: 'استمع لأعذب التلاوات القرآنية المرتلة والمجودة لكبار قراء العالم الإسلامي.',
        back_to_reciters: 'العودة للقراء',
        download_all: 'تحميل المصحف كاملاً',
        download: 'تحميل',
        play: 'تشغيل',
        no_reciters_found: 'لم يتم العثور على قراء مطابقين.',
        surahs_available: 'سورة متاحة',
        
        // Radios Tab
        radios_title: 'الإذاعات القرآنية المباشرة',
        radios_subtitle: 'بث قرآني مباشر عالي النقاء على مدار 24 ساعة بمختلف الروايات والتفاسير.',
        listen_live: 'بث مباشر',
        no_radios_found: 'لم يتم العثور على إذاعات مطابقة.',
        
        // Bookmarks Tab
        bookmarks_title: 'العلامات المرجعية والمفضلة',
        bookmarks_subtitle: 'الآيات والسور المحفوظة للمتابعة والقراءة لاحقاً.',
        no_bookmarks: 'لم تقم بحفظ أي آيات مرجعية بعد. اضغط على أيقونة العلامة المرجعية بجانب أي آية لحفظها هنا.',
        read_surah: 'قراءة السورة',
        remove_bookmark: 'إزالة من المفضلة',
        
        // Global Audio Player
        repeat: 'تكرار التشغيل',
        previous: 'المقطع السابق',
        play_pause: 'تشغيل / إيقاف',
        next: 'المقطع التالي',
        playback_speed: 'سرعة التشغيل',
        volume: 'مستوى الصوت',
        close_player: 'إغلاق المشغل',
        now_playing: 'يُعرض الآن',
        
        // Tafsir Modal
        tafsir_title: 'تفسير الآية الكريمة',
        close: 'إغلاق',
        tafsir_loading: 'جاري جلب التفسير الميسر...',
        tafsir_not_available: 'التفسير غير متوفر لهذه الآية حالياً.',
        
        // Bulk Download Modal & Toasts
        downloading_files: 'جاري تحميل السور...',
        cancel: 'إلغاء التحميل',
        download_all_not_supported: 'متصفحك لا يدعم اختيار المجلدات. سيبدأ التحميل التتابعي للملفات.',
        download_started: 'بدأ تحميل الملف...',
        download_complete: 'اكتمل التحميل بنجاح!',
        download_error: 'تعذر التحميل، يرجى المحاولة لاحقاً.',
        ayah_copied: 'تم نسخ الآية الكريمة إلى الحافظة بنجاح!',
        ayah_bookmarked: 'تم حفظ الآية في المفضلة!',
        ayah_unbookmarked: 'تمت إزالة الآية من المفضلة.',
        audio_error: 'حدث خطأ أثناء تشغيل الصوت. جاري المحاولة من مصدر بديل.',
        error_loading: 'تعذر تحميل البيانات، يرجى التحقق من اتصال الإنترنت.',
        error_verses: 'تعذر تحميل آيات السورة.',
        speed_toast: 'سرعة التشغيل: ',
        repeat_on: 'تم تفعيل التكرار',
        repeat_off: 'تم إلغاء التكرار',
        folder_error: 'تعذر حفظ الملفات في المجلد المختار.',
        copy_error: 'تعذر النسخ إلى الحافظة',
        
        // Footer
        built_with: 'تم التصميم والتطوير بعناية فائقة',
        by: 'لخدمة كتاب الله العزيز'
    },

    // --------------------------------------------------------------------------
    // 2. ENGLISH - LTR
    // --------------------------------------------------------------------------
    'en': {
        app_title: 'The Holy Quran',
        app_tagline: 'Light, Guidance & Recitation',
        search_placeholder: 'Search for surah, reciter, or radio...',
        theme_toggle_title: 'Toggle Dark / Light Theme',
        lang_select_title: 'Select Language',
        
        tab_read: 'The Quran',
        tab_listen: 'Reciters',
        tab_radios: 'Live Radios',
        tab_bookmarks: 'Bookmarks',
        
        hero_title: 'The Holy Quran',
        hero_subtitle: 'Read, contemplate, and listen to the noble Quran with beautiful recitations.',
        stat_surahs: 'Surahs',
        stat_verses: 'Verses',
        stat_reciters: 'Reciters',
        stat_radios: 'Live Radios',
        daily_verse: 'Daily Ayah',
        
        filter_all: 'All Surahs (114)',
        filter_meccan: 'Meccan Surahs',
        filter_medinan: 'Medinan Surahs',
        filter_popular: 'Most Read',
        
        back_to_surahs: 'Back to Surahs',
        play_surah: 'Play Surah',
        verses: 'Verses',
        meccan: 'Meccan',
        medinan: 'Medinan',
        font_size: 'Font Size',
        listen_ayah: 'Listen to Ayah',
        tafsir_ayah: 'Verse Tafsir',
        copy_ayah: 'Copy Verse',
        bookmark_ayah: 'Bookmark Verse',
        no_surahs_found: 'No matching surahs found.',
        
        reciters_title: 'Audio Recitations',
        reciters_subtitle: 'Listen to recitations from world-renowned Quran reciters.',
        back_to_reciters: 'Back to Reciters',
        download_all: 'Download Complete Quran',
        download: 'Download',
        play: 'Play',
        no_reciters_found: 'No matching reciters found.',
        surahs_available: 'Surahs available',
        
        radios_title: '24/7 Live Radios',
        radios_subtitle: 'Continuous high-quality Quran live broadcasts in various recitations.',
        listen_live: 'Live Stream',
        no_radios_found: 'No matching radios found.',
        
        bookmarks_title: 'Bookmarks & Favorites',
        bookmarks_subtitle: 'Saved verses and surahs for quick reflection and reading.',
        no_bookmarks: 'You have not saved any bookmarks yet. Click the bookmark icon beside any verse to save it here.',
        read_surah: 'Read Surah',
        remove_bookmark: 'Remove from bookmarks',
        
        repeat: 'Repeat Track',
        previous: 'Previous Track',
        play_pause: 'Play / Pause',
        next: 'Next Track',
        playback_speed: 'Playback Speed',
        volume: 'Volume Level',
        close_player: 'Close Player',
        now_playing: 'Now Playing',
        
        tafsir_title: 'Verse Tafsir & Commentary',
        close: 'Close',
        tafsir_loading: 'Loading Tafsir commentary...',
        tafsir_not_available: 'Tafsir is not currently available for this verse.',
        
        downloading_files: 'Downloading Surahs...',
        cancel: 'Cancel Download',
        download_all_not_supported: 'Your browser does not support folder picking. Sequential downloads will start.',
        download_started: 'Download started...',
        download_complete: 'Download completed successfully!',
        download_error: 'Download failed. Please try again.',
        ayah_copied: 'Verse copied to clipboard successfully!',
        ayah_bookmarked: 'Verse added to bookmarks!',
        ayah_unbookmarked: 'Verse removed from bookmarks.',
        audio_error: 'Audio playback error. Please try another source.',
        error_loading: 'Failed to load data. Please check your internet connection.',
        error_verses: 'Failed to load surah verses.',
        speed_toast: 'Playback speed: ',
        repeat_on: 'Repeat enabled',
        repeat_off: 'Repeat disabled',
        folder_error: 'Failed to save files to the selected folder.',
        copy_error: 'Failed to copy to clipboard',
        
        built_with: 'Crafted with devotion and precision',
        by: 'for the Holy Quran'
    },

    // --------------------------------------------------------------------------
    // 3. FRENCH (Français) - LTR
    // --------------------------------------------------------------------------
    'fr': {
        app_title: 'Le Saint Coran',
        app_tagline: 'Lumière, Guide & Récitation',
        search_placeholder: 'Rechercher une sourate, un récitateur, une radio...',
        theme_toggle_title: 'Changer de thème (Sombre / Clair)',
        lang_select_title: 'Choisir la langue',
        
        tab_read: 'Le Coran',
        tab_listen: 'Récitateurs',
        tab_radios: 'Radios en direct',
        tab_bookmarks: 'Favoris',
        
        hero_title: 'Le Saint Coran',
        hero_subtitle: 'Lisez, méditez et écoutez les versets sacrés avec de magnifiques récitations.',
        stat_surahs: 'Sourates',
        stat_verses: 'Versets',
        stat_reciters: 'Récitateurs',
        stat_radios: 'Radios en direct',
        daily_verse: 'Verset du jour',
        
        filter_all: 'Toutes les sourates (114)',
        filter_meccan: 'Sourates mecquoises',
        filter_medinan: 'Sourates médinoises',
        filter_popular: 'Les plus lues',
        
        back_to_surahs: 'Retour aux sourates',
        play_surah: 'Écouter la sourate',
        verses: 'Versets',
        meccan: 'Mecquoise',
        medinan: 'Médinoise',
        font_size: 'Taille du texte',
        listen_ayah: 'Écouter le verset',
        tafsir_ayah: 'Exégèse (Tafsir)',
        copy_ayah: 'Copier le verset',
        bookmark_ayah: 'Ajouter aux favoris',
        no_surahs_found: 'Aucune sourate trouvée.',
        
        reciters_title: 'Récitations Audio',
        reciters_subtitle: 'Écoutez les récitations des plus grands cheikhs du monde islamique.',
        back_to_reciters: 'Retour aux récitateurs',
        download_all: 'Télécharger le Coran complet',
        download: 'Télécharger',
        play: 'Lire',
        no_reciters_found: 'Aucun récitateur trouvé.',
        surahs_available: 'Sourates disponibles',
        
        radios_title: 'Radios Coraniques 24/7',
        radios_subtitle: 'Diffusions coraniques continues en direct en haute définition.',
        listen_live: 'En direct',
        no_radios_found: 'Aucune radio trouvée.',
        
        bookmarks_title: 'Favoris et Signets',
        bookmarks_subtitle: 'Vos versets et sourates enregistrés pour une lecture ultérieure.',
        no_bookmarks: 'Aucun favori enregistré pour le moment. Cliquez sur le signet à côté d\'un verset pour le sauvegarder.',
        read_surah: 'Lire la sourate',
        remove_bookmark: 'Retirer des favoris',
        
        repeat: 'Répéter la piste',
        previous: 'Piste précédente',
        play_pause: 'Lecture / Pause',
        next: 'Piste suivante',
        playback_speed: 'Vitesse de lecture',
        volume: 'Volume',
        close_player: 'Fermer le lecteur',
        now_playing: 'En cours de lecture',
        
        tafsir_title: 'Exégèse du verset',
        close: 'Fermer',
        tafsir_loading: 'Chargement de l\'exégèse...',
        tafsir_not_available: 'Exégèse non disponible actuellement.',
        
        downloading_files: 'Téléchargement des sourates...',
        cancel: 'Annuler',
        download_all_not_supported: 'Votre navigateur ne supporte pas le choix de dossier. Le téléchargement séquentiel va commencer.',
        download_started: 'Téléchargement commencé...',
        download_complete: 'Téléchargement terminé avec succès !',
        download_error: 'Échec du téléchargement. Veuillez réessayer.',
        ayah_copied: 'Verset copié dans le presse-papier !',
        ayah_bookmarked: 'Verset ajouté aux favoris !',
        ayah_unbookmarked: 'Verset retiré des favoris.',
        audio_error: 'Erreur audio. Tentative avec une autre source.',
        error_loading: 'Erreur de chargement. Veuillez vérifier votre connexion.',
        error_verses: 'Erreur lors du chargement des versets.',
        speed_toast: 'Vitesse de lecture : ',
        repeat_on: 'Répétition activée',
        repeat_off: 'Répétition désactivée',
        folder_error: 'Impossible d\'enregistrer dans le dossier sélectionné.',
        copy_error: 'Échec de la copie',
        
        built_with: 'Conçu et développé avec soin',
        by: 'au service du Noble Coran'
    },

    // --------------------------------------------------------------------------
    // 4. URDU (اردو) - RTL
    // --------------------------------------------------------------------------
    'ur': {
        app_title: 'قرآن مجید',
        app_tagline: 'نور، ہدایت اور تلاوت',
        search_placeholder: 'سورۃ، قاری یا ریڈیو تلاش کریں...',
        theme_toggle_title: 'ڈارک / لائٹ موڈ تبدیل کریں',
        lang_select_title: 'زبان منتخب کریں',
        
        tab_read: 'قرآن مجید',
        tab_listen: 'قراء کرام',
        tab_radios: 'لائیو ریڈیو',
        tab_bookmarks: 'پسندیدہ آیات',
        
        hero_title: 'قرآن مجید',
        hero_subtitle: 'قرآن مجید پڑھیں، غور کریں اور خوبصورت ترین تلاوت سنیں۔',
        stat_surahs: 'سورتیں',
        stat_verses: 'آیات',
        stat_reciters: 'قراء',
        stat_radios: 'لائیو ریڈیو',
        daily_verse: 'آج کی آیت',
        
        filter_all: 'تمام سورتیں (114)',
        filter_meccan: 'مکی سورتیں',
        filter_medinan: 'مدنی سورتیں',
        filter_popular: 'زیادہ پڑھی جانے والی',
        
        back_to_surahs: 'سورتوں کی فہرست',
        play_surah: 'مکمل سورۃ سنیں',
        verses: 'آیات',
        meccan: 'مکی',
        medinan: 'مدنی',
        font_size: 'فونٹ سائز',
        listen_ayah: 'آیت سنیں',
        tafsir_ayah: 'تفسیر',
        copy_ayah: 'آیت کاپی کریں',
        bookmark_ayah: 'بک مارک کریں',
        no_surahs_found: 'کوئی سورۃ نہیں ملی۔',
        
        reciters_title: 'قرآنی تلاوتیں',
        reciters_subtitle: 'دنیا کے مشہور ترین قراء کی آواز میں تلاوت سنیں۔',
        back_to_reciters: 'قراء کی فہرست',
        download_all: 'مکمل قرآن ڈاؤن لوڈ کریں',
        download: 'ڈاؤن لوڈ',
        play: 'چلائیں',
        no_reciters_found: 'کوئی قاری نہیں ملا۔',
        surahs_available: 'دستیاب سورتیں',
        
        radios_title: '24/7 لائیو قرآنی ریڈیو',
        radios_subtitle: 'چوبیس گھنٹے براہ راست قرآنی نشریات سنیں۔',
        listen_live: 'براہ راست سنیں',
        no_radios_found: 'کوئی ریڈیو نہیں ملا۔',
        
        bookmarks_title: 'بک مارکس اور پسندیدہ',
        bookmarks_subtitle: 'محفوظ شدہ آیات بعد میں پڑھنے کے لیے۔',
        no_bookmarks: 'آپ نے ابھی تک کوئی آیت محفوظ نہیں کی۔ آیت کے ساتھ بک مارک آئیکن پر کلک کریں۔',
        read_surah: 'سورۃ پڑھیں',
        remove_bookmark: 'بک مارک ہٹائیں',
        
        repeat: 'دہرائیں',
        previous: 'پچھلا',
        play_pause: 'چلائیں / روکیں',
        next: 'اگلا',
        playback_speed: 'رفتار',
        volume: 'آواز',
        close_player: 'پلیئر بند کریں',
        now_playing: 'اب چل رہا ہے',
        
        tafsir_title: 'آیت کی تفسیر',
        close: 'بند کریں',
        tafsir_loading: 'تفسیر لوڈ ہو رہی ہے...',
        tafsir_not_available: 'اس آیت کی تفسیر فی الحال دستیاب نہیں ہے۔',
        
        downloading_files: 'سورتیں ڈاؤن لوڈ ہو رہی ہیں...',
        cancel: 'منسوخ کریں',
        download_all_not_supported: 'آپ کا براؤزر فولڈر منتخب کرنے کی اجازت نہیں دیتا۔ عام ڈاؤن لوڈ شروع ہوگا۔',
        download_started: 'ڈاؤن لوڈ شروع ہو گیا...',
        download_complete: 'ڈاؤن لوڈ مکمل ہو گیا!',
        download_error: 'ڈاؤن لوڈ ناکام ہو گیا۔ دوبارہ کوشش کریں۔',
        ayah_copied: 'آیت کاپی کر لی گئی!',
        ayah_bookmarked: 'آیت محفوظ کر لی گئی!',
        ayah_unbookmarked: 'آیت کو محفوظ فہرست سے ہٹا دیا گیا۔',
        audio_error: 'آڈیو چلانے میں خرابی۔',
        error_loading: 'ڈیٹا لوڈ کرنے میں خرابی۔ انٹرنیٹ کنکشن چیک کریں۔',
        error_verses: 'آیات لوڈ کرنے میں خرابی۔',
        speed_toast: 'پلے بیک کی رفتار: ',
        repeat_on: 'تکرار فعال ہے',
        repeat_off: 'تکرار غیر فعال ہے',
        folder_error: 'فولڈر میں محفوظ کرنے میں ناکامی۔',
        copy_error: 'کاپی کرنے میں ناکامی',
        
        built_with: 'خلوص اور محنت سے تیار کیا گیا',
        by: 'خدمت قرآن مجید کے لیے'
    },

    // --------------------------------------------------------------------------
    // 5. INDONESIAN (Bahasa Indonesia) - LTR
    // --------------------------------------------------------------------------
    'id': {
        app_title: 'Al-Qur\'an Al-Karim',
        app_tagline: 'Cahaya, Petunjuk & Tilawah',
        search_placeholder: 'Cari surah, qari, atau radio...',
        theme_toggle_title: 'Ganti Tema Gelap / Terang',
        lang_select_title: 'Pilih Bahasa',
        
        tab_read: 'Al-Qur\'an',
        tab_listen: 'Qari',
        tab_radios: 'Radio Langsung',
        tab_bookmarks: 'Favorit',
        
        hero_title: 'Al-Qur\'an Al-Karim',
        hero_subtitle: 'Baca, tadaburi, dan dengarkan lantunan ayat suci Al-Qur\'an dengan merdu.',
        stat_surahs: 'Surah',
        stat_verses: 'Ayat',
        stat_reciters: 'Qari',
        stat_radios: 'Radio Langsung',
        daily_verse: 'Ayat Hari Ini',
        
        filter_all: 'Semua Surah (114)',
        filter_meccan: 'Surah Makkiyah',
        filter_medinan: 'Surah Madaniyah',
        filter_popular: 'Sering Dibaca',
        
        back_to_surahs: 'Kembali ke Surah',
        play_surah: 'Putar Surah',
        verses: 'Ayat',
        meccan: 'Makkiyah',
        medinan: 'Madaniyah',
        font_size: 'Ukuran Font',
        listen_ayah: 'Dengarkan Ayat',
        tafsir_ayah: 'Tafsir Ayat',
        copy_ayah: 'Salin Ayat',
        bookmark_ayah: 'Tandai Ayat',
        no_surahs_found: 'Surah tidak ditemukan.',
        
        reciters_title: 'Lantunan Qari',
        reciters_subtitle: 'Dengarkan bacaan merdu dari para qari ternama di dunia Islam.',
        back_to_reciters: 'Kembali ke Qari',
        download_all: 'Unduh Seluruh Al-Qur\'an',
        download: 'Unduh',
        play: 'Putar',
        no_reciters_found: 'Qari tidak ditemukan.',
        surahs_available: 'Surah tersedia',
        
        radios_title: 'Radio Al-Qur\'an 24/7',
        radios_subtitle: 'Siaran langsung murottal Al-Qur\'an non-stop 24 jam berkualitas tinggi.',
        listen_live: 'Dengar Langsung',
        no_radios_found: 'Radio tidak ditemukan.',
        
        bookmarks_title: 'Tanda & Favorit',
        bookmarks_subtitle: 'Ayat yang disimpan untuk dibaca kembali.',
        no_bookmarks: 'Belum ada ayat yang ditandai. Klik ikon penanda pada ayat untuk menyimpannya di sini.',
        read_surah: 'Baca Surah',
        remove_bookmark: 'Hapus dari favorit',
        
        repeat: 'Ulangi Lagu',
        previous: 'Sebelumnya',
        play_pause: 'Putar / Jeda',
        next: 'Berikutnya',
        playback_speed: 'Kecepatan',
        volume: 'Volume',
        close_player: 'Tutup Pemutar',
        now_playing: 'Sedang Diputar',
        
        tafsir_title: 'Tafsir Ayat',
        close: 'Tutup',
        tafsir_loading: 'Memuat tafsir...',
        tafsir_not_available: 'Tafsir belum tersedia untuk ayat ini.',
        
        downloading_files: 'Mengunduh surah...',
        cancel: 'Batal',
        download_all_not_supported: 'Browser Anda tidak mendukung pemilihan folder. Unduhan berurutan akan dimulai.',
        download_started: 'Unduhan dimulai...',
        download_complete: 'Unduhan berhasil diselesaikan!',
        download_error: 'Gagal mengunduh. Silakan coba lagi.',
        ayah_copied: 'Ayat berhasil disalin ke papan klip!',
        ayah_bookmarked: 'Ayat berhasil disimpan ke favorit!',
        ayah_unbookmarked: 'Ayat dihapus dari favorit.',
        audio_error: 'Terjadi kesalahan pemutaran audio.',
        error_loading: 'Gagal memuat data. Periksa koneksi internet Anda.',
        error_verses: 'Gagal memuat ayat surah.',
        speed_toast: 'Kecepatan pemutaran: ',
        repeat_on: 'Pengulangan aktif',
        repeat_off: 'Pengulangan nonaktif',
        folder_error: 'Gagal menyimpan ke folder yang dipilih.',
        copy_error: 'Gagal menyalin',
        
        built_with: 'Didesain dan dikembangkan dengan penuh keikhlasan',
        by: 'untuk melayani Kitab Suci Al-Qur\'an'
    },

    // --------------------------------------------------------------------------
    // 6. TURKISH (Türkçe) - LTR
    // --------------------------------------------------------------------------
    'tr': {
        app_title: 'Kur\'an-ı Kerim',
        app_tagline: 'Nur, Hidayet ve Tilavet',
        search_placeholder: 'Sure, kâri veya radyo ara...',
        theme_toggle_title: 'Karanlık / Aydınlık Temayı Değiştir',
        lang_select_title: 'Dil Seçin',
        
        tab_read: 'Kur\'an-ı Kerim',
        tab_listen: 'Kâriler',
        tab_radios: 'Canlı Radyolar',
        tab_bookmarks: 'Yer İmleri',
        
        hero_title: 'Kur\'an-ı Kerim',
        hero_subtitle: 'Yüce Kur\'an ayetlerini okuyun, tefekkür edin ve eşsiz tilavetleri dinleyin.',
        stat_surahs: 'Sure',
        stat_verses: 'Ayet',
        stat_reciters: 'Kâri',
        stat_radios: 'Canlı Radyo',
        daily_verse: 'Günün Ayeti',
        
        filter_all: 'Tüm Sureler (114)',
        filter_meccan: 'Mekkî Sureler',
        filter_medinan: 'Medenî Sureler',
        filter_popular: 'En Çok Okunanlar',
        
        back_to_surahs: 'Surelere Dön',
        play_surah: 'Sureyi Dinle',
        verses: 'Ayet',
        meccan: 'Mekkî',
        medinan: 'Medenî',
        font_size: 'Yazı Boyutu',
        listen_ayah: 'Ayeti Dinle',
        tafsir_ayah: 'Tefsir',
        copy_ayah: 'Ayeti Kopyala',
        bookmark_ayah: 'Yer İmlerine Ekle',
        no_surahs_found: 'Eşleşen sure bulunamadı.',
        
        reciters_title: 'Kur\'an Tilavetleri',
        reciters_subtitle: 'İslam dünyasının en meşhur kârilerinden tilavetler dinleyin.',
        back_to_reciters: 'Kârilere Dön',
        download_all: 'Tüm Kur\'an\'ı İndir',
        download: 'İndir',
        play: 'Oynat',
        no_reciters_found: 'Eşleşen kâri bulunamadı.',
        surahs_available: 'Mevcut sureler',
        
        radios_title: '7/24 Canlı Kur\'an Radyoları',
        radios_subtitle: 'Kesintisiz ve yüksek kaliteli canlı Kur\'an yayınları.',
        listen_live: 'Canlı Dinle',
        no_radios_found: 'Eşleşen radyo bulunamadı.',
        
        bookmarks_title: 'Yer İmleri ve Favoriler',
        bookmarks_subtitle: 'Daha sonra okumak için kaydettiğiniz ayetler.',
        no_bookmarks: 'Henüz kayıtlı yer iminiz yok. Bir ayeti kaydetmek için yanındaki yer imi simgesine tıklayın.',
        read_surah: 'Sureyi Oku',
        remove_bookmark: 'Favorilerden kaldır',
        
        repeat: 'Tekrarla',
        previous: 'Önceki',
        play_pause: 'Oynat / Duraklat',
        next: 'Sonraki',
        playback_speed: 'Oynatma Hızı',
        volume: 'Ses Seviyesi',
        close_player: 'Oynatıcıyı Kapat',
        now_playing: 'Şimdi Çalıyor',
        
        tafsir_title: 'Ayet Tefsiri',
        close: 'Kapat',
        tafsir_loading: 'Tefsir yükleniyor...',
        tafsir_not_available: 'Bu ayet için tefsir bulunmamaktadır.',
        
        downloading_files: 'Sureler indiriliyor...',
        cancel: 'İptal Et',
        download_all_not_supported: 'Tarayıcınız klasör seçimini desteklemiyor. Sıralı indirme başlatılacak.',
        download_started: 'İndirme başladı...',
        download_complete: 'İndirme başarıyla tamamlandı!',
        download_error: 'İndirme başarısız oldu. Lütfen tekrar deneyin.',
        ayah_copied: 'Ayet panoya kopyalandı!',
        ayah_bookmarked: 'Ayet yer imlerine eklendi!',
        ayah_unbookmarked: 'Ayet yer imlerinden kaldırıldı.',
        audio_error: 'Ses oynatma hatası oluştu.',
        error_loading: 'Veriler yüklenemedi. İnternet bağlantınızı kontrol edin.',
        error_verses: 'Sure ayetleri yüklenemedi.',
        speed_toast: 'Oynatma hızı: ',
        repeat_on: 'Tekrar açık',
        repeat_off: 'Tekrar kapalı',
        folder_error: 'Seçilen klasöre kaydedilemedi.',
        copy_error: 'Kopyalama başarısız',
        
        built_with: 'Büyük bir özenle tasarlandı ve geliştirildi',
        by: 'Yüce Kur\'an-ı Kerim\'e hizmet için'
    },

    // --------------------------------------------------------------------------
    // 7. RUSSIAN (Русский) - LTR
    // --------------------------------------------------------------------------
    'ru': {
        app_title: 'Священный Коран',
        app_tagline: 'Свет, Руководство и Чтение',
        search_placeholder: 'Поиск суры, чтеца или радио...',
        theme_toggle_title: 'Сменить тему (Тёмная / Светлая)',
        lang_select_title: 'Выберите язык',
        
        tab_read: 'Коран',
        tab_listen: 'Чтецы',
        tab_radios: 'Прямой эфир',
        tab_bookmarks: 'Закладки',
        
        hero_title: 'Священный Коран',
        hero_subtitle: 'Читайте, размышляйте и слушайте прекрасные чтения Священного Корана.',
        stat_surahs: 'Сур',
        stat_verses: 'Аятов',
        stat_reciters: 'Чтецов',
        stat_radios: 'Радиостанций',
        daily_verse: 'Аят дня',
        
        filter_all: 'Все суры (114)',
        filter_meccan: 'Мекканские суры',
        filter_medinan: 'Мединские суры',
        filter_popular: 'Популярные',
        
        back_to_surahs: 'К списку сур',
        play_surah: 'Слушать суру',
        verses: 'Аятов',
        meccan: 'Мекканская',
        medinan: 'Мединская',
        font_size: 'Размер шрифта',
        listen_ayah: 'Слушать аят',
        tafsir_ayah: 'Тафсир аята',
        copy_ayah: 'Скопировать аят',
        bookmark_ayah: 'Добавить в закладки',
        no_surahs_found: 'Суры не найдены.',
        
        reciters_title: 'Аудио чтения',
        reciters_subtitle: 'Слушайте чтения известных чтецов исламского мира.',
        back_to_reciters: 'К списку чтецов',
        download_all: 'Скачать весь Коран',
        download: 'Скачать',
        play: 'Слушать',
        no_reciters_found: 'Чтецы не найдены.',
        surahs_available: 'Доступно сур',
        
        radios_title: 'Круглосуточное радио 24/7',
        radios_subtitle: 'Непрерывное прямое вещание Священного Корана в высоком качестве.',
        listen_live: 'Прямой эфир',
        no_radios_found: 'Радиостанции не найдены.',
        
        bookmarks_title: 'Закладки и избранное',
        bookmarks_subtitle: 'Сохраненные аяты для последующего чтения и размышления.',
        no_bookmarks: 'У вас пока нет закладок. Нажмите значок закладки рядом с любым аятом, чтобы сохранить его.',
        read_surah: 'Читать суру',
        remove_bookmark: 'Удалить из закладок',
        
        repeat: 'Повтор трека',
        previous: 'Предыдущий трек',
        play_pause: 'Воспроизведение / Пауза',
        next: 'Следующий трек',
        playback_speed: 'Скорость',
        volume: 'Громкость',
        close_player: 'Закрыть плеер',
        now_playing: 'Сейчас играет',
        
        tafsir_title: 'Тафсир аята',
        close: 'Закрыть',
        tafsir_loading: 'Загрузка тафсира...',
        tafsir_not_available: 'Тафсир для этого аята временно недоступен.',
        
        downloading_files: 'Скачивание сур...',
        cancel: 'Отмена',
        download_all_not_supported: 'Ваш браузер не поддерживает выбор папки. Начнется последовательная загрузка.',
        download_started: 'Загрузка началась...',
        download_complete: 'Загрузка успешно завершена!',
        download_error: 'Ошибка загрузки. Пожалуйста, попробуйте снова.',
        ayah_copied: 'Аят скопирован в буфер обмена!',
        ayah_bookmarked: 'Аят добавлен в закладки!',
        ayah_unbookmarked: 'Аят удален из закладок.',
        audio_error: 'Ошибка воспроизведения аудио.',
        error_loading: 'Не удалось загрузить данные. Проверьте интернет-соединение.',
        error_verses: 'Не удалось загрузить аяты суры.',
        speed_toast: 'Скорость воспроизведения: ',
        repeat_on: 'Повтор включен',
        repeat_off: 'Повтор выключен',
        folder_error: 'Не удалось сохранить в выбранную папку.',
        copy_error: 'Не удалось скопировать',
        
        built_with: 'Создано с заботой и усердием',
        by: 'на благо Священного Корана'
    },

    // --------------------------------------------------------------------------
    // 8. BENGALI (বাংলা) - LTR
    // --------------------------------------------------------------------------
    'bn': {
        app_title: 'আল-কুরআনুল কারীম',
        app_tagline: 'নূর, হেদায়েত ও তিলাওয়াত',
        search_placeholder: 'সূরা, কারী বা রেডিও অনুসন্ধান করুন...',
        theme_toggle_title: 'ডার্ক / লাইট থিম পরিবর্তন',
        lang_select_title: 'ভাষা নির্বাচন করুন',
        
        tab_read: 'পবিত্র কুরআন',
        tab_listen: 'কারীগণ',
        tab_radios: 'লাইভ রেডিও',
        tab_bookmarks: 'বুকমার্ক',
        
        hero_title: 'পবিত্র কুরআনুল কারীম',
        hero_subtitle: 'পবিত্র কুরআনের আয়াতসমূহ পড়ুন, চিন্তা করুন এবং সুন্দর তিলাওয়াত শুনুন।',
        stat_surahs: 'সূরা',
        stat_verses: 'আয়াত',
        stat_reciters: 'কারী',
        stat_radios: 'লাইভ রেডিও',
        daily_verse: 'আজকের আয়াত',
        
        filter_all: 'সকল সূরা (১১৪)',
        filter_meccan: 'মাক্কী সূরা',
        filter_medinan: 'মাদানী সূরা',
        filter_popular: 'জনপ্রিয় সূরা',
        
        back_to_surahs: 'সূরা তালিকায় ফিরুন',
        play_surah: 'সম্পূর্ণ সূরা শুনুন',
        verses: 'আয়াত',
        meccan: 'মাক্কী',
        medinan: 'মাদানী',
        font_size: 'ফন্ট সাইজ',
        listen_ayah: 'আয়াত শুনুন',
        tafsir_ayah: 'তাফসীর',
        copy_ayah: 'আয়াত কপি করুন',
        bookmark_ayah: 'বুকমার্ক করুন',
        no_surahs_found: 'কোন সূরা পাওয়া যায়নি।',
        
        reciters_title: 'কুরআন তিলাওয়াত',
        reciters_subtitle: 'বিশ্ববিখ্যাত ক্বারীদের সুললিত কণ্ঠে তিলাওয়াত শুনুন।',
        back_to_reciters: 'কারী তালিকায় ফিরুন',
        download_all: 'সম্পূর্ণ কুরআন ডাউনলোড করুন',
        download: 'ডাউনলোড',
        play: 'শুনুন',
        no_reciters_found: 'কোন কারী পাওয়া যায়নি।',
        surahs_available: 'উপলব্ধ সূরা',
        
        radios_title: '২৪/৭ লাইভ কুরআন রেডিও',
        radios_subtitle: 'সার্বক্ষণিক নিরবচ্ছিন্ন উচ্চমানের সরাসরি কুরআন সম্প্রচার।',
        listen_live: 'সরাসরি শুনুন',
        no_radios_found: 'কোন রেডিও পাওয়া যায়নি।',
        
        bookmarks_title: 'বুকমার্ক ও সংরক্ষিত আয়াত',
        bookmarks_subtitle: 'পরবর্তীতে পড়ার জন্য সংরক্ষিত আয়াতসমূহ।',
        no_bookmarks: 'আপনি এখনও কোন আয়াত বুকমার্ক করেননি। যেকোনো আয়াতের পাশের বুকমার্ক আইকনে ক্লিক করুন।',
        read_surah: 'সূরা পড়ুন',
        remove_bookmark: 'বুকমার্ক থেকে মুছুন',
        
        repeat: 'পুনরাবৃত্তি',
        previous: 'পূর্ববর্তী',
        play_pause: 'চালান / থামান',
        next: 'পরবর্তী',
        playback_speed: 'গতি',
        volume: 'ভলিউম',
        close_player: 'প্লেয়ার বন্ধ করুন',
        now_playing: 'এখন বাজছে',
        
        tafsir_title: 'আয়াতের তাফসীর',
        close: 'বন্ধ করুন',
        tafsir_loading: 'তাফসীর লোড হচ্ছে...',
        tafsir_not_available: 'এই আয়াতের জন্য বর্তমানে তাফসীর উপলব্ধ নেই।',
        
        downloading_files: 'সূরা ডাউনলোড হচ্ছে...',
        cancel: 'বাতিল করুন',
        download_all_not_supported: 'আপনার ব্রাউজার ফোল্ডার নির্বাচন সমর্থন করে না। স্বাভাবিক ডাউনলোড শুরু হবে।',
        download_started: 'ডাউনলোড শুরু হয়েছে...',
        download_complete: 'ডাউনলোড সফলভাবে সম্পন্ন হয়েছে!',
        download_error: 'ডাউনলোড ব্যর্থ হয়েছে। আবার চেষ্টা করুন।',
        ayah_copied: 'আয়াত ক্লিপবোর্ডে কপি করা হয়েছে!',
        ayah_bookmarked: 'আয়াত বুকমার্কে সংরক্ষণ করা হয়েছে!',
        ayah_unbookmarked: 'আয়াত বুকমার্ক থেকে সরানো হয়েছে।',
        audio_error: 'অডিও প্লেয়ার ত্রুটি।',
        error_loading: 'ডাটা লোড করতে ব্যর্থ হয়েছে। ইন্টারনেট সংযোগ পরীক্ষা করুন।',
        error_verses: 'সূরার আয়াত লোড করতে ব্যর্থ হয়েছে।',
        speed_toast: 'প্লেব্যাক গতি: ',
        repeat_on: 'পুনরাবৃত্তি চালু',
        repeat_off: 'পুনরাবৃত্তি বন্ধ',
        folder_error: 'ফোল্ডারে সংরক্ষণ করা যায়নি।',
        copy_error: 'কপি করা যায়নি',
        
        built_with: 'অত্যন্ত যত্ন ও নিষ্ঠার সাথে নির্মিত',
        by: 'পবিত্র কুরআনুল কারীমের সেবায়'
    }
};

// Expose globally
if (typeof window !== 'undefined') {
    window.UI_TRANSLATIONS = UI_TRANSLATIONS;
}
