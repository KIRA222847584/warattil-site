export type Lang = 'ar' | 'en';
export type Theme = 'dark' | 'light';

export interface FeatureItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  detailPoints: string[];
  span: 'wide' | 'standard';
}

export interface VideoChapter {
  id: string;
  time: string;
  title: string;
  caption: string;
  metricLabel: string;
  metricValue: string;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CounterStat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface TasmeeWord {
  text: string;
  verseEnd?: string;
  isError?: boolean;
}

export type PhoneTabId = 'mushaf' | 'wird' | 'tasmee' | 'library' | 'adhkar';

export interface Translations {
  metaTitle: string;
  brand: string;
  brandSub: string;
  domain: string;
  email: string;
  nav: {
    features: string;
    video: string;
    screens: string;
    howItWorks: string;
    faq: string;
    download: string;
    switchLangLabel: string;
    switchLangShort: string;
    switchToLight: string;
    switchToDark: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    verseWords: string[];
    verseRef: string;
    replayCalligraphy: string;
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    trustItems: string[];
  };
  marqueeItems: string[];
  counters: CounterStat[];
  tasmeeSection: {
    kicker: string;
    heading: string;
    subheading: string;
    surahLabel: string;
    riwayahLabel: string;
    playBtn: string;
    pauseBtn: string;
    replayBtn: string;
    continueAfterError: string;
    progressLabel: string;
    accuracyLabel: string;
    wordsRecitedLabel: string;
    statusIdle: string;
    statusReciting: string;
    statusError: string;
    statusComplete: string;
    tooltipTitle: string;
    tooltipExpected: string;
    tooltipNote: string;
    legendCorrect: string;
    legendError: string;
    legendUpcoming: string;
    words: TasmeeWord[];
  };
  features: {
    kicker: string;
    heading: string;
    subheading: string;
    items: FeatureItem[];
    tasmeeInteractive: {
      prompt: string;
      toggleError: string;
      toggleCorrect: string;
      correctBadge: string;
      errorBadge: string;
      noteError: string;
      noteCorrect: string;
    };
    libraryPreview: {
      tabs: { id: 'mutun' | 'tafsir' | 'warsh'; label: string }[];
      items: Record<'mutun' | 'tafsir' | 'warsh', { title: string; meta: string }[]>;
    };
  };
  video: {
    kicker: string;
    heading: string;
    subheading: string;
    playLabel: string;
    pauseLabel: string;
    replayLabel: string;
    durationLabel: string;
    previewModeNote: string;
    chaptersHeading: string;
    chapters: VideoChapter[];
  };
  screens: {
    kicker: string;
    heading: string;
    subheading: string;
    bottomNav: Record<PhoneTabId, string>;
    tabs: {
      id: PhoneTabId;
      label: string;
      title: string;
      caption: string;
    }[];
    floatingCards: {
      streakTitle: string;
      streakValue: string;
      streakSub: string;
      warshTitle: string;
      warshValue: string;
      warshSub: string;
      accuracyTitle: string;
      accuracyValue: string;
      accuracySub: string;
    };
    mockups: {
      mushaf: {
        juzLabel: string;
        hizbLabel: string;
        pageLabel: string;
        surahName: string;
        surahMeta: string;
        bismillah: string;
        bookmarkSaved: string;
        bookmarkAction: string;
        tafsirHint: string;
      };
      wird: {
        header: string;
        planName: string;
        wirdCardTitle: string;
        pagesDone: string;
        nextHizb: string;
        hifzRingTitle: string;
        hifzRingSub: string;
        streakLabel: string;
        streakValue: string;
        markDone: string;
        markedDone: string;
      };
      tasmee: {
        header: string;
        surah: string;
        pageInfo: string;
        accuracy: string;
        alertTitle: string;
        alertBody: string;
        footerAction: string;
        footerFixed: string;
      };
      library: {
        header: string;
        sectionWarsh: string;
        reciterName: string;
        reciterMeta: string;
        sectionTafsir: string;
        tafsirTitle: string;
        tafsirExcerpt: string;
        sectionMutun: string;
        mutunTitle: string;
        offlineSaved: string;
      };
      adhkar: {
        header: string;
        subtitle: string;
        items: {
          id: string;
          text: string;
          target: number;
          initial: number;
        }[];
        resetAll: string;
        doneLabel: string;
      };
    };
  };
  howItWorks: {
    kicker: string;
    heading: string;
    subheading: string;
    steps: StepItem[];
  };
  download: {
    kicker: string;
    heading: string;
    description: string;
    primaryBtn: string;
    secondaryBtn: string;
    androidLabel: string;
    iosLabel: string;
    notes: string[];
    feedbackTitle: string;
    feedbackBody: string;
    dismissBtn: string;
  };
  faq: {
    kicker: string;
    heading: string;
    subheading: string;
    items: FaqItem[];
  };
  footer: {
    closingVerse: string;
    description: string;
    linksTitle: string;
    contactTitle: string;
    contactHint: string;
    copyEmail: string;
    copiedEmail: string;
    copyright: string;
    waqfNote: string;
  };
}

const TASMEE_WORDS: TasmeeWord[] = [
  { text: 'يَا' },
  { text: 'أَيُّهَا' },
  { text: 'الْمُزَّمِّلُ', verseEnd: '١' },
  { text: 'قُمِ' },
  { text: 'اللَّيْلَ' },
  { text: 'إِلَّا' },
  { text: 'قَلِيلًا', verseEnd: '٢' },
  { text: 'نِّصْفَهُ' },
  { text: 'أَوِ' },
  { text: 'انقُصْ', isError: true },
  { text: 'مِنْهُ' },
  { text: 'قَلِيلًا', verseEnd: '٣' },
  { text: 'أَوْ' },
  { text: 'زِدْ' },
  { text: 'عَلَيْهِ' },
  { text: 'وَرَتِّلِ' },
  { text: 'الْقُرْآنَ' },
  { text: 'تَرْتِيلًا', verseEnd: '٤' },
];

export const TRANSLATIONS: Record<Lang, Translations> = {
  ar: {
    metaTitle: 'وَرَتِّل — Warattil | تطبيق حفظ القرآن الكريم وتلاوته دون إنترنت',
    brand: 'وَرَتِّل',
    brandSub: 'رفيق الحفظ والتلاوة',
    domain: 'warattil.eu.cc',
    email: 'admin@warattil.eu.cc',
    nav: {
      features: 'المميزات',
      video: 'العرض المرئي',
      screens: 'واجهات التطبيق',
      howItWorks: 'كيف يعمل',
      faq: 'الأسئلة الشائعة',
      download: 'حمّل التطبيق',
      switchLangLabel: 'Switch to English',
      switchLangShort: 'EN',
      switchToLight: 'التبديل إلى الوضع النهاري المضيء',
      switchToDark: 'التبديل إلى الوضع الزمردي الداكن',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
    },
    hero: {
      verseWords: ['«وَرَتِّلِ', 'الْقُرْآنَ', 'تَرْتِيلًا»'],
      verseRef: 'سُورَةُ الْمُزَّمِّلِ — الآية ٤',
      replayCalligraphy: 'إعادة إشراق الآية',
      headline: 'مساحتك الحيّة والهادئة لحفظ القرآن الكريم وتلاوته بإتقان',
      description:
        'تطبيقٌ متكامل يجمع بين المصحف الشريف، والتسميع الصوتي مع إبراز الأخطاء لحظياً، وخطط الحفظ والختمة، وحصن الأذكار، ومكتبة المتون والتفاسير وتلاوات برواية وَرْش — يعمل بالكامل دون إنترنت، مجانيٌّ خالٍ من الإعلانات.',
      primaryCta: 'حمّل التطبيق مجاناً',
      secondaryCta: 'جرّب التسميع الصوتي',
      trustItems: ['مجاني بالكامل', 'بدون إعلانات', 'يعمل دون إنترنت', 'يدعم رواية وَرْش وحَفْص'],
    },
    marqueeItems: [
      'التسميع الصوتي مع إبراز الأخطاء',
      'الوِرْد اليومي وخطط الخَتْمة',
      'الحفظ والمراجعة المتباعدة',
      'مكتبة المتون العلمية المشكولة',
      'التفاسير المعتمدة دون إنترنت',
      'تلاوات مرتّلة برواية وَرْش عن نافع',
      'حصن الأذكار اليومية بعدّاد لمسي',
      'مجانيٌّ بالكامل وبدون إعلانات',
    ],
    counters: [
      { id: 'pages', value: 604, suffix: '', label: 'صفحة مصحف كامل', sublabel: 'رسم واضح برواية ورش وحفص' },
      { id: 'hizb', value: 60, suffix: '', label: 'حزباً مقسّماً بدقة', sublabel: 'لمتابعة الورد اليومي والختمة' },
      { id: 'adhkar', value: 120, suffix: '+', label: 'ذكراً مشكولاً', sublabel: 'أذكار الصباح والمساء والنوم' },
      { id: 'offline', value: 100, suffix: '٪', label: 'يعمل دون إنترنت', sublabel: 'مجاني وخالٍ من الإعلانات' },
    ],
    tasmeeSection: {
      kicker: 'تجربة تفاعلية حيّة',
      heading: 'التسميع الصوتي كلمةً بكلمة مع إبراز الأخطاء فورياً',
      subheading:
        'اضغط «تشغيل التسميع» وشاهد كيف يتابع تطبيق وَرَتِّل تلاوتك؛ فتضيء الكلمات الصحيحة بالأخضر الزمردي ويُنبّهك فوراً عند أي خطأ بتلميح تصحيحي واضح.',
      surahLabel: 'سُورَةُ الْمُزَّمِّلِ · الآيات ١–٤',
      riwayahLabel: 'رواية ورش عن نافع · الحزب ٥٨',
      playBtn: 'تشغيل التسميع',
      pauseBtn: 'إيقاف مؤقت',
      replayBtn: 'إعادة من البداية',
      continueAfterError: 'تم التصحيح — متابعة',
      progressLabel: 'تقدّم المقطع',
      accuracyLabel: 'دقّة التلاوة',
      wordsRecitedLabel: 'الكلمات المتلوة',
      statusIdle: 'جاهز لبدء التسميع الصوتي',
      statusReciting: 'جارٍ تتبّع التلاوة كلمةً بكلمة…',
      statusError: 'تم رصد خطأ في كلمة «انقُصْ»',
      statusComplete: 'أحسنت! اكتمل تسميع المقطع بنجاح',
      tooltipTitle: 'تنبيه ضبط في التلاوة',
      tooltipExpected: 'النطق الصحيح: «أَوِ انقُصْ مِنْهُ»',
      tooltipNote: 'تأكد من إخفاء النون الساكنة بغنّة مفخّمة قبل القاف وتفخيم الصاد.',
      legendCorrect: 'كلمة صحيحة',
      legendError: 'خطأ مُكتشف مع تصحيح',
      legendUpcoming: 'كلمة تالية',
      words: TASMEE_WORDS,
    },
    features: {
      kicker: 'إمكانات مُصمَّمة بخشوع وإتقان',
      heading: 'كل ما يحتاجه حافظُ القرآن والقارئ في مكانٍ واحد',
      subheading:
        'بُني تطبيق وَرَتِّل ليزيل التشتيت ويُعينك على الثبات مع كتاب الله؛ من الورد اليومي الهادئ إلى التسميع الصوتي ومكتبة العلم الشرعي دون اتصال.',
      tasmeeInteractive: {
        prompt: 'جرّب معاينة إبراز الخطأ:',
        toggleError: 'تنبيه خطأ',
        toggleCorrect: 'تلاوة صحيحة',
        correctBadge: 'التلاوة متطابقة تماماً',
        errorBadge: 'تنبيه: اختلاف في كلمة «تَرْتِيلًا»',
        noteError: 'يُميَّز الموضع باللون والإشارة النصية لتصحيح التلاوة دون مقاطعة خشوعك.',
        noteCorrect: 'تنتقل الآية بسلاسة عند إتمام التلاوة الصحيحة مع حفظ تقدّمك تلقائياً.',
      },
      libraryPreview: {
        tabs: [
          { id: 'warsh', label: 'تلاوات وَرْش' },
          { id: 'tafsir', label: 'التفاسير' },
          { id: 'mutun', label: 'المتون العلمية' },
        ],
        items: {
          warsh: [
            { title: 'الشيخ محمود خليل الحصري', meta: 'رواية ورش عن نافع · مصحف كامل دون إنترنت' },
            { title: 'الشيخ عمر القزابري', meta: 'رواية ورش · تلاوة مرتّلة عالية النقاء' },
            { title: 'الشيخ ياسين الجزائري', meta: 'رواية ورش · مثالي للحفظ والتكرار' },
          ],
          tafsir: [
            { title: 'التفسير المُيَسَّر', meta: 'معاني واضحة وموجزة لكل آية' },
            { title: 'تيسير الكريم الرحمن (السعدي)', meta: 'أسلوب تربوي قريب للفهم والتدبّر' },
            { title: 'تفسير القرآن العظيم (ابن كثير)', meta: 'تفسير بالمأثور مع فهرسة سريعة' },
          ],
          mutun: [
            { title: 'تحفة الأطفال والغلمان', meta: 'في علم التجويد · نص مضبوط ومُشكَّل' },
            { title: 'المقدمة الجزرية', meta: 'في مخارج الحروف وصفاتها' },
            { title: 'الأربعون النووية والأصول الثلاثة', meta: 'متون محفوظة للقراءة والمراجعة دون اتصال' },
          ],
        },
      },
      items: [
        {
          id: 'tasmee',
          number: '٠١',
          title: 'التسميع الصوتي مع إبراز الأخطاء',
          subtitle: 'اختبر حفظك بصوتك وتلقَّ تصحيحاً فورياً',
          description:
            'اقرأ غيباً من حفظك بينما يتابع التطبيق تلاوتك كلمةً بكلمة؛ فيكشف الكلمات المتلوة ويُبرز أيّ خطأ في الكلمة أو الحركة بوضوح لتصوّبه فوراً وتثبّت الحفظ.',
          detailPoints: ['إخفاء تدريجي للآيات أثناء الاختبار', 'تنبيه بصري ونصي دقيق لموضع الخطأ', 'سجل للأخطاء المتكررة لمراجعتها لاحقاً'],
          span: 'wide',
        },
        {
          id: 'memorization',
          number: '٠٢',
          title: 'الحفظ والمراجعة المنهجية',
          subtitle: 'تثبيت المحفوظ بجدول مراجعة متوازن',
          description:
            'حدّد مقدار حفظك الجديد ومراجعتك القريبة والبعيدة، مع تكرار مقطعي للآيات وتتبّع نسبة إتقان كل سورة وثُمن لتبقى صلتك بمحفوظك حيّة.',
          detailPoints: ['تكرار الآية والمقطع بالعدد الذي تختاره', 'تذكير لطيف بمواعيد المراجعة المتباعدة'],
          span: 'standard',
        },
        {
          id: 'wird',
          number: '٠٣',
          title: 'الوِرْد اليومي',
          subtitle: 'ثباتٌ هادئ مع كتاب الله كل يوم',
          description:
            'اضبط وِردك اليومي بالصفحة أو الثُّمن أو الحزب، وتابع إنجازك بواجهة مريحة للعين مع فواصل حفظ تلقائية تعيدك مباشرةً إلى آخر آية توقفت عندها.',
          detailPoints: ['وضعان نهاري وليلي مريحان للعين', 'تتبّع سلسلة الالتزام اليومي دون إزعاج'],
          span: 'standard',
        },
        {
          id: 'khatma',
          number: '٠٤',
          title: 'خُطط الخَتْمة المرنة',
          subtitle: 'ختمات شهرية، رمضانية، أو بوتيرتك الخاصة',
          description:
            'أنشئ خطة ختمة تناسب وقتك — في شهر أو شهرين أو مدة مخصصة — ليقسّم التطبيق الأوراد تلقائياً ويعيد موازنة خطتك برفق إن فاتك يوم.',
          detailPoints: ['توزيع تلقائي للصفحات والأحزاب', 'إمكانية إدارة أكثر من ختمة في آنٍ واحد'],
          span: 'standard',
        },
        {
          id: 'adhkar',
          number: '٠٥',
          title: 'حصن الأذكار اليومية',
          subtitle: 'أذكار الصباح والمساء وما بعد الصلاة',
          description:
            'أذكارٌ مشكولةٌ بدقة ومخرّجة من السُّنة النبوية، مع عدّاد لمسي هادئ يرافقك في الصباح والمساء والنوم والاستيقاظ، بلا تشتيت أو ازدحام.',
          detailPoints: ['ضبط كامل بالتشكيل وخط عربي واضح', 'عدّاد لمسي سلس مع حفظ التقدّم'],
          span: 'standard',
        },
        {
          id: 'library',
          number: '٠٦',
          title: 'مكتبة المتون والتفاسير والتلاوات برواية وَرْش',
          subtitle: 'زادٌ علميٌّ وتلاوات مغاربية ومشرقية أصيلة',
          description:
            'مكتبة مدمجة تضمّ نخبة من تلاوات رواية ورش عن نافع، وأمهات التفاسير الموثوقة، وأهم المتون العلمية والتجويدية مضبوطةً بالشكل وجاهزة للرجوع إليها في أي وقت.',
          detailPoints: ['تلاوات مرتلة ومجودة برواية ورش عن نافع', 'التفسير الميسر والسعدي وابن كثير', 'متون التجويد والعقيدة والحديث مشكولة'],
          span: 'wide',
        },
        {
          id: 'offline',
          number: '٠٧',
          title: 'يعمل بالكامل دون إنترنت',
          subtitle: 'قرآنك ومكتبتك معك في كل مكان',
          description:
            'المصحف الشريف، والتفاسير، والمتون، والأذكار، والتلاوات المحمّلة، ومخطط الحفظ كلها متاحة محلياً على جهازك — في السفر، أو المسجد، أو حيث لا تغطية.',
          detailPoints: ['سرعة فورية دون انتظار تحميل الصفحات', 'حفظ محلي كامل للبيانات وخصوصية تامة'],
          span: 'standard',
        },
        {
          id: 'free',
          number: '٠٨',
          title: 'مجانيٌّ بالكامل وبدون إعلانات',
          subtitle: 'خالصٌ لخدمة كتاب الله بلا أي مقابل',
          description:
            'لا إعلانات تقطع خشوعك، ولا اشتراكات مقفلة، ولا تتبّع لسلوكك. تطبيق وَرَتِّل مجانيٌّ مفتوحُ النفع لكل مسلم ومسلمة يرجو القرب من القرآن.',
          detailPoints: ['صفر إعلانات وصفر نوافذ منبثقة', 'لا يتطلب إنشاء حساب للبدء'],
          span: 'standard',
        },
      ],
    },
    video: {
      kicker: 'جولة مرئية داخل التطبيق',
      heading: 'تعرّف على تجربة وَرَتِّل في دقيقة',
      subheading:
        'استعرض هدوء الواجهة، وسلاسة التسميع الصوتي، وتنظيم الورد اليومي ومكتبة ورش في العرض التعريفي الرسمي للتطبيق.',
      playLabel: 'تشغيل العرض التعريفي',
      pauseLabel: 'إيقاف مؤقت',
      replayLabel: 'إعادة العرض',
      durationLabel: '٠١:٢٠',
      previewModeNote: 'معاينة تفاعلية جاهزة — يُدمج ملف الفيديو الرسمي عند النشر',
      chaptersHeading: 'فصول العرض التعريفي',
      chapters: [
        {
          id: 'ch-1',
          time: '٠٠:٠٠',
          title: 'واجهة مصحف هادئة بلا تشتيت',
          caption: 'تصفّح صفحات المصحف برسمٍ واضح وتباين مدروس يريح العين في الوضعين النهاري والليلي.',
          metricLabel: 'دعم الروايات',
          metricValue: 'وَرْش وحَفْص',
        },
        {
          id: 'ch-2',
          time: '٠٠:٢٢',
          title: 'التسميع الصوتي وإبراز الأخطاء',
          caption: 'استمع لتلاوتك وهي تُتابَع لحظياً مع إبراز واضح للكلمات التي تحتاج إلى مراجعة.',
          metricLabel: 'استجابة التسميع',
          metricValue: 'تصحيح فوري',
        },
        {
          id: 'ch-3',
          time: '٠٠:٤٥',
          title: 'خطط الختمة والورد والمراجعة',
          caption: 'تنظيم تلقائي للأوراد اليومية ومراجعة المحفوظ مع متابعة دقيقة لتقدّم الأحزاب.',
          metricLabel: 'تخصيص الورد',
          metricValue: 'مرن ويومي',
        },
        {
          id: 'ch-4',
          time: '٠١:٠٥',
          title: 'مكتبة المتون والتفاسير دون إنترنت',
          caption: 'تلاوات ورش، التفاسير المعتمدة، والمتون العلمية والأذكار بين يديك دون اتصال بالشبكة.',
          metricLabel: 'العمل دون اتصال',
          metricValue: '١٠٠٪ محلياً',
        },
      ],
    },
    screens: {
      kicker: 'تطبيق وَرَتِّل الحقيقي بين يديك',
      heading: 'جرّب شاشات التطبيق الخمس مباشرةً داخل الهاتف',
      subheading:
        'تنقّل من الشريط السفلي داخل الهاتف بين المصحف، والورد، والتسميع، والمكتبة، والأذكار وجرّب التفاعل الحي داخل كل واجهة.',
      bottomNav: {
        mushaf: 'المصحف',
        wird: 'الورد',
        tasmee: 'التسميع',
        library: 'المكتبة',
        adhkar: 'الأذكار',
      },
      tabs: [
        {
          id: 'mushaf',
          label: 'المصحف',
          title: 'صفحة المصحف الشريف بإطارٍ مُزخرف',
          caption: 'عنوان سورة مُزخرف بالتذهيب، فواصل آيات واضحة، وخط أميري عربي مريح للعين.',
        },
        {
          id: 'wird',
          label: 'الورد والحفظ',
          title: 'الورد اليومي وحلقة إتقان الحفظ',
          caption: 'بطاقة الورد اليومي مع حلقة تقدّم الحفظ والمراجعة وسلسلة الأيام المتتالية.',
        },
        {
          id: 'tasmee',
          label: 'التسميع',
          title: 'التسميع الصوتي مع إبراز الأخطاء',
          caption: 'اختبر حفظك بصوتك وشاهد التنبيه الفوري على الكلمة مع توضيح الصواب.',
        },
        {
          id: 'library',
          label: 'المكتبة',
          title: 'تلاوات وَرْش والتفاسير والمتون',
          caption: 'مشغّل صوتي لرواية ورش دون إنترنت، إلى جانب التفسير الميسر والمتون المشكولة.',
        },
        {
          id: 'adhkar',
          label: 'الأذكار',
          title: 'قائمة الأذكار اليومية بعدّادات لمسية',
          caption: 'اضغط على أي ذكر لإحصاء تسبيحك بلمسة ناعمة مع حفظ فوري للعدد.',
        },
      ],
      floatingCards: {
        streakTitle: 'ثبات الوِرْد اليومي',
        streakValue: '٢١ يوماً متتالياً',
        streakSub: 'ختمة ٣٠ يوماً · الحزب ٢٤',
        warshTitle: 'تلاوات برواية وَرْش',
        warshValue: 'محفوظة دون إنترنت',
        warshSub: 'الشيخ الحصري · جودة نقية',
        accuracyTitle: 'دقّة التسميع الصوتي',
        accuracyValue: '٩٧٪ إتقان',
        accuracySub: 'كشف فوري للأخطاء والحركات',
      },
      mockups: {
        mushaf: {
          juzLabel: 'الجزء ٢٩',
          hizbLabel: 'الحزب ٥٧',
          pageLabel: 'صفحة ٥٦٢',
          surahName: 'سُورَةُ الْمُلْكِ',
          surahMeta: 'مَكِّيَّةٌ · آيَاتُهَا ٣٠',
          bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
          bookmarkSaved: 'تم حفظ الفاصل عند الآية ٢',
          bookmarkAction: 'حفظ علامة التوقف',
          tafsirHint: 'اضغط مطولاً على أي آية لعرض التفسير الميسّر',
        },
        wird: {
          header: 'الورد والحفظ',
          planName: 'ختمة ٣٠ يوماً — رواية ورش',
          wirdCardTitle: 'وِرد اليوم · سورة النور',
          pagesDone: '١٤ من ٢٠ صفحة',
          nextHizb: 'الحزب ٢٤ · الربع ٣',
          hifzRingTitle: 'إتقان الحفظ والمراجعة',
          hifzRingSub: '٨٤٪ من المحفوظ مثبّت',
          streakLabel: 'سلسلة الالتزام',
          streakValue: '٢١ يوماً',
          markDone: 'تسجيل إتمام وِرد اليوم',
          markedDone: 'تقبّل الله — أتممت وِرد اليوم',
        },
        tasmee: {
          header: 'التسميع الصوتي',
          surah: 'سُورَةُ الْمُلْكِ',
          pageInfo: 'الجزء ٢٩ · صفحة ٥٦٢',
          accuracy: 'دقّة ٩٧٪',
          alertTitle: 'موضع ضبط في التلاوة',
          alertBody: 'كلمة «لِيَبْلُوَكُمْ» — تأكّد من إتمام ضمّة الواو ووضوح الميم.',
          footerAction: 'تصحيح وإعادة المقطع',
          footerFixed: 'ممتاز — تم ضبط الموضع',
        },
        library: {
          header: 'مكتبة وَرَتِّل',
          sectionWarsh: 'تلاوة برواية وَرْش',
          reciterName: 'الشيخ محمود خليل الحصري',
          reciterMeta: 'سورة مريم · متاحة دون إنترنت',
          sectionTafsir: 'التفسير المُيَسَّر',
          tafsirTitle: 'تفسير قوله تعالى: ﴿وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا﴾',
          tafsirExcerpt: 'أي: اقرأه بتؤدة وتمهّل مبيناً للحروف، مع تدبّر لمعانيه وخشوع للقلب.',
          sectionMutun: 'المتون العلمية المشكولة',
          mutunTitle: 'تحفة الأطفال · المقدمة الجزرية · الأربعون النووية',
          offlineSaved: 'دون إنترنت',
        },
        adhkar: {
          header: 'أذكار الصباح والمساء',
          subtitle: 'اضغط على أي بطاقة للعدّ',
          items: [
            {
              id: 'dh-1',
              text: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
              target: 33,
              initial: 12,
            },
            {
              id: 'dh-2',
              text: 'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ وَأَتُوبُ إِلَيْهِ',
              target: 10,
              initial: 4,
            },
            {
              id: 'dh-3',
              text: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ',
              target: 3,
              initial: 1,
            },
          ],
          resetAll: 'تصفير الكل',
          doneLabel: 'تم بحمد الله',
        },
      },
    },
    howItWorks: {
      kicker: 'بدايةٌ يسيرة في أقل من دقيقة',
      heading: 'كيف يرافقك وَرَتِّل في رحلتك مع القرآن؟',
      subheading: 'أربع خطوات بسيطة بلا تسجيل معقّد ولا إعدادات مُرهِقة لتبدأ وردك وحفظك فوراً.',
      steps: [
        {
          number: '٠١',
          title: 'اختر روايتك ومقدار وِردك اليومي',
          description:
            'حدّد روايتك المفضلة — ورش عن نافع أو حفص عن عاصم — واختر هدفك اليومي سواء كان حفظاً جديداً أو ختمة تلاوة منتظمة.',
        },
        {
          number: '٠٢',
          title: 'اقرأ واحفظ بتركيز تام دون تشتيت',
          description:
            'تصفّح المصحف بواجهة هادئة خالية من الإعلانات، واستمع إلى تلاوات ورش المحمّلة مسبقاً لتكرار الآيات وضبط المخارج.',
        },
        {
          number: '٠٣',
          title: 'سمّع بصوتك وصحّح أخطاءك فوراً',
          description:
            'فعّل التسميع الصوتي واقرأ غيباً؛ يتابع وَرَتِّل تلاوتك ويُبرز أي موضع يحتاج إلى ضبط لتثبيت الحفظ قبل الانتقال للمقطع التالي.',
        },
        {
          number: '٠٤',
          title: 'داوم على المراجعة والأذكار والمكتبة دون إنترنت',
          description:
            'حافظ على محفوظك بجدول المراجعة اليومي، وتدبّر المعاني عبر التفاسير والمتون والأذكار المتاحة معك في كل وقت ومكان.',
        },
      ],
    },
    download: {
      kicker: 'ابدأ رحلتك اليوم',
      heading: 'حمّل تطبيق وَرَتِّل مجاناً واجعل القرآن أنيسَ يومك',
      description:
        'نسخة خفيفة وسريعة، تعمل بالكامل دون إنترنت، بلا إعلانات ولا اشتراكات. متاح عبر الموقع الرسمي warattil.eu.cc.',
      primaryBtn: 'تحميل تطبيق وَرَتِّل',
      secondaryBtn: 'تواصل معنا عبر البريد',
      androidLabel: 'حزمة Android المباشرة (APK)',
      iosLabel: 'نسخة iOS والويب التقدمي',
      notes: ['حجم خفيف', 'خصوصية كاملة بلا حساب', 'تحديثات مجانية مستمرة'],
      feedbackTitle: 'رابط التحميل الرسمي قيد التجهيز على warattil.eu.cc',
      feedbackBody:
        'يمكنك ربط هذا الزر مباشرةً بحزمة التطبيق عند الإطلاق، أو مراسلتنا على admin@warattil.eu.cc للحصول على أحدث إصدار فور صدوره.',
      dismissBtn: 'حسناً',
    },
    faq: {
      kicker: 'إجاباتٌ واضحة ووافية',
      heading: 'الأسئلة الشائعة حول تطبيق وَرَتِّل',
      subheading: 'كل ما قد يخطر ببالك عن آلية العمل دون إنترنت، والتسميع الصوتي، ورواية ورش، والمجانية الكاملة.',
      items: [
        {
          id: 'free-forever',
          question: 'هل تطبيق وَرَتِّل مجانيٌّ حقاً وبدون أي إعلانات أو اشتراكات؟',
          answer:
            'نعم، تطبيق وَرَتِّل مجانيٌّ بالكامل وسيبقى كذلك بإذن الله؛ لا يحتوي على أي إعلانات أو عمليات شراء داخل التطبيق أو مزايا مقفلة، وقد بُني ليكون عوناً خالصاً على تلاوة كتاب الله وحفظه.',
        },
        {
          id: 'offline-support',
          question: 'هل يعمل التطبيق بالكامل دون اتصال بالإنترنت؟',
          answer:
            'نعم، جميع الوظائف الأساسية — بما في ذلك المصحف الشريف، والورد اليومي، وخطط الختمة، وجدول الحفظ والمراجعة، والأذكار، والتفاسير والمتون — تعمل محلياً دون حاجة إلى إنترنت. كما يمكنك تنزيل تلاوات رواية ورش مرة واحدة للاستماع إليها في أي وقت دون اتصال.',
        },
        {
          id: 'voice-tasmee',
          question: 'كيف تعمل ميزة التسميع الصوتي وإبراز الأخطاء؟',
          answer:
            'عند تفعيل جلسة التسميع، تُخفى الآيات لتتلوها من حفظك، ويتابع التطبيق قراءتك كلمةً بكلمة؛ فإن أخطأت في كلمة أو أسقطت موضعاً أو تغيّرت حركة مؤثرة، يُبرز لك التطبيق الموضع بلون مميّز مع إشارة نصية واضحة لتصحيحه فوراً وتثبيته.',
        },
        {
          id: 'warsh-library',
          question: 'ما الذي تتضمنه مكتبة المتون والتفاسير وتلاوات ورش؟',
          answer:
            'تجمع المكتبة تلاوات مختارة برواية ورش عن نافع من أشهر القراء المتقنين، إلى جانب تفاسير معتمدة وميسّرة كالتفسير الميسر والسعدي وابن كثير، ومجموعة من المتون التأسيسية المشكولة مثل تحفة الأطفال، والمقدمة الجزرية، والأربعين النووية.',
        },
        {
          id: 'privacy',
          question: 'هل يحتاج التطبيق إلى إنشاء حساب أو جمع بياناتي الشخصية؟',
          answer:
            'لا يحتاج وَرَتِّل إلى إنشاء حساب لتبدأ القراءة أو الحفظ. تُحفظ أورادك، وسجل مراجعتك، وتفضيلاتك محلياً على جهازك بخصوصية تامة دون أي تتبّع إعلاني.',
        },
        {
          id: 'contact',
          question: 'كيف أتواصل مع فريق وَرَتِّل لتقديم اقتراح أو الإبلاغ عن ملاحظة؟',
          answer:
            'يسعدنا دائماً سماع ملاحظاتكم واقتراحاتكم لتحسين التطبيق وخدمة القرآن الكريم. يمكنكم مراسلتنا مباشرةً عبر البريد الرسمي: admin@warattil.eu.cc.',
        },
      ],
    },
    footer: {
      closingVerse: '«خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ»',
      description:
        'تطبيق مجاني وبدون إعلانات لحفظ القرآن الكريم ومراجعته وتلاوته برواية ورش وحفص دون إنترنت — متاح عبر warattil.eu.cc.',
      linksTitle: 'أقسام الصفحة',
      contactTitle: 'التواصل والدعم',
      contactHint: 'للملاحظات والاقتراحات وتصويب النصوص',
      copyEmail: 'نسخ البريد',
      copiedEmail: 'تم النسخ',
      copyright: '© ٢٠٢٦ وَرَتِّل — warattil.eu.cc · مجاني لخدمة كتاب الله',
      waqfNote: 'خالٍ من الإعلانات · يعمل دون إنترنت',
    },
  },
  en: {
    metaTitle: 'Warattil — وَرَتِّل | Free Offline Quran Memorization & Recitation App',
    brand: 'Warattil',
    brandSub: 'Quran Memorization & Recitation',
    domain: 'warattil.eu.cc',
    email: 'admin@warattil.eu.cc',
    nav: {
      features: 'Features',
      video: 'Preview',
      screens: 'App Screens',
      howItWorks: 'How It Works',
      faq: 'FAQ',
      download: 'Download App',
      switchLangLabel: 'التبديل إلى العربية',
      switchLangShort: 'عربي',
      switchToLight: 'Switch to Illuminated Light Mode',
      switchToDark: 'Switch to Deep Emerald Dark Mode',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      verseWords: ['«وَرَتِّلِ', 'الْقُرْآنَ', 'تَرْتِيلًا»'],
      verseRef: 'Surah Al-Muzzammil — 73:4 · “And recite the Quran with measured recitation.”',
      replayCalligraphy: 'Replay Calligraphy Glow',
      headline: 'A living, serene sanctuary for Quran memorization and measured recitation',
      description:
        'Warattil unites the Mushaf, real-time voice tasmee‘ with error highlighting, daily wird and khatma plans, vocalised adhkar, and an offline library of classical mutun, trusted tafsirs, and Warsh recitations — completely free, ad-free, and 100% offline.',
      primaryCta: 'Download Free',
      secondaryCta: 'Try Voice Tasmee‘',
      trustItems: ['Completely Free', 'Zero Ads', 'Works 100% Offline', 'Warsh & Hafs Support'],
    },
    marqueeItems: [
      'Voice Tasmee‘ with Instant Error Highlighting',
      'Daily Wird & Adaptive Khatma Plans',
      'Spaced Memorization & Review',
      'Diacritised Classical Mutun Library',
      'Trusted Offline Tafsirs',
      'Authentic Warsh ‘an Nafi‘ Recitations',
      'Daily Adhkar with Tactile Counters',
      '100% Free & Ad-Free Forever',
    ],
    counters: [
      { id: 'pages', value: 604, suffix: '', label: 'Complete Mushaf Pages', sublabel: 'Crisp Warsh & Hafs scripts' },
      { id: 'hizb', value: 60, suffix: '', label: 'Structured Hizbs', sublabel: 'Effortless daily wird & khatma' },
      { id: 'adhkar', value: 120, suffix: '+', label: 'Vocalised Adhkar', sublabel: 'Morning, evening & sleep' },
      { id: 'offline', value: 100, suffix: '%', label: 'Offline & Free', sublabel: 'Zero ads, zero subscriptions' },
    ],
    tasmeeSection: {
      kicker: 'Live Interactive Experience',
      heading: 'Word-by-word Voice Tasmee‘ with instant mistake detection',
      subheading:
        'Press Play Recitation to see how Warattil follows your voice — accurate words glow emerald green while a slipped word highlights in crimson with an actionable correction tooltip.',
      surahLabel: 'Surah Al-Muzzammil · Ayat 1–4',
      riwayahLabel: 'Riwayat Warsh ‘an Nafi‘ · Hizb 58',
      playBtn: 'Play Recitation',
      pauseBtn: 'Pause',
      replayBtn: 'Replay',
      continueAfterError: 'Corrected — Continue',
      progressLabel: 'Passage Progress',
      accuracyLabel: 'Recitation Accuracy',
      wordsRecitedLabel: 'Words Recited',
      statusIdle: 'Ready to start Voice Tasmee‘',
      statusReciting: 'Following recitation word by word…',
      statusError: 'Detected slip on word «انقُصْ»',
      statusComplete: 'Well done — passage recited cleanly',
      tooltipTitle: 'Recitation Correction',
      tooltipExpected: 'Expected: «أَوِ انقُصْ مِنْهُ» (Awinqus minhu)',
      tooltipNote: 'Apply heavy ikhfa‘ on the noon before qaf and maintain full elevation on the sad.',
      legendCorrect: 'Accurate word',
      legendError: 'Detected error + tooltip',
      legendUpcoming: 'Upcoming word',
      words: TASMEE_WORDS,
    },
    features: {
      kicker: 'Crafted for Presence and Precision',
      heading: 'Everything a memorizer and daily reader needs in one calm place',
      subheading:
        'Warattil removes distractions so you can stay steadfast with the Book of Allah — from quiet daily recitation to voice-guided review and an offline classical library.',
      tasmeeInteractive: {
        prompt: 'Preview error alert:',
        toggleError: 'Error State',
        toggleCorrect: 'Accurate State',
        correctBadge: 'Recitation matches cleanly',
        errorBadge: 'Alert: Check word «تَرْتِيلًا»',
        noteError: 'Highlights the exact word with a clear visual cue and written prompt without breaking focus.',
        noteCorrect: 'Verses advance naturally as you recite accurately, logging your mastery automatically.',
      },
      libraryPreview: {
        tabs: [
          { id: 'warsh', label: 'Warsh Recitations' },
          { id: 'tafsir', label: 'Tafsirs' },
          { id: 'mutun', label: 'Classical Mutun' },
        ],
        items: {
          warsh: [
            { title: 'Sheikh Mahmoud Khalil Al-Husary', meta: 'Riwayat Warsh ‘an Nafi‘ · Full Offline Audio' },
            { title: 'Sheikh Omar Al-Qazabri', meta: 'Riwayat Warsh · Clear Murattal Recitation' },
            { title: 'Sheikh Yassin Al-Jazaery', meta: 'Riwayat Warsh · Ideal for Memorization Loops' },
          ],
          tafsir: [
            { title: 'Al-Tafsir Al-Muyassar', meta: 'Concise, clear meaning for every ayah' },
            { title: 'Tafsir As-Sa‘di', meta: 'Reflective, accessible spiritual commentary' },
            { title: 'Tafsir Ibn Kathir', meta: 'Classical narration-based exegesis, indexed offline' },
          ],
          mutun: [
            { title: 'Tuhfat Al-Atfal', meta: 'Foundational Tajwid poem · Fully diacritised' },
            { title: 'Al-Muqaddimah Al-Jazariyyah', meta: 'Articulation points and letter characteristics' },
            { title: 'Al-Arba‘un An-Nawawiyyah & Al-Usul Ath-Thalathah', meta: 'Essential texts ready offline for study' },
          ],
        },
      },
      items: [
        {
          id: 'tasmee',
          number: '01',
          title: 'Voice Tasmee‘ with Error Highlighting',
          subtitle: 'Recite from memory and catch mistakes immediately',
          description:
            'Recite aloud with verses concealed while Warattil follows word by word. Missed words or vowel slips are highlighted immediately with clear text guidance so you correct and anchor every verse.',
          detailPoints: ['Progressive verse reveal as you recite', 'Dual color and text alerts for slip-ups', 'Automatic log of tricky verses for later review'],
          span: 'wide',
        },
        {
          id: 'memorization',
          number: '02',
          title: 'Structured Memorization & Review',
          subtitle: 'Retain what you memorize with balanced spaced revision',
          description:
            'Separate new memorization, near review, and distant review with customizable verse loops and per-surah mastery tracking so old portions stay firm.',
          detailPoints: ['Flexible ayah and passage repetition', 'Gentle spaced-review reminders'],
          span: 'standard',
        },
        {
          id: 'wird',
          number: '03',
          title: 'Daily Wird Tracker',
          subtitle: 'Quiet consistency with the Quran every day',
          description:
            'Set your daily reading by pages, thumn, or hizb. Return effortlessly to your exact verse with automatic bookmarks in both illuminated light and deep emerald night modes.',
          detailPoints: ['Illuminated daylight & dark emerald reading themes', 'Calm daily continuity tracking'],
          span: 'standard',
        },
        {
          id: 'khatma',
          number: '04',
          title: 'Flexible Khatma Plans',
          subtitle: '30-day, 60-day, Ramadan, or your own steady pace',
          description:
            'Design a complete Quran reading plan around your schedule. Warattil calculates daily targets automatically and gently rebalances your pace if you ever fall behind.',
          detailPoints: ['Automatic hizb and page distribution', 'Run multiple khatma plans side by side'],
          span: 'standard',
        },
        {
          id: 'adhkar',
          number: '05',
          title: 'Daily Adhkar Companion',
          subtitle: 'Morning, evening, sleep, and post-prayer remembrances',
          description:
            'Authentic, fully diacritised Prophetic adhkar arranged cleanly with a tactile repetition counter for peaceful morning and evening reflection.',
          detailPoints: ['Crisp, fully vocalised Arabic script', 'Smooth tactile counter with saved progress'],
          span: 'standard',
        },
        {
          id: 'library',
          number: '06',
          title: 'Library of Mutun, Tafsirs & Warsh Recitations',
          subtitle: 'Authentic Warsh audio paired with foundational Islamic texts',
          description:
            'Explore a curated offline library featuring renowned reciters in Riwayat Warsh ‘an Nafi‘, trusted tafsirs for reflection, and vocalised classical mutun in Tajwid, Hadith, and Creed.',
          detailPoints: ['Full Warsh ‘an Nafi‘ recitations', 'Al-Muyassar, As-Sa‘di, and Ibn Kathir tafsirs', 'Diacritised Tajwid & foundational mutun'],
          span: 'wide',
        },
        {
          id: 'offline',
          number: '07',
          title: 'Works Fully Offline',
          subtitle: 'Your Mushaf and library anywhere, anytime',
          description:
            'The complete Mushaf, tafsirs, mutun, adhkar, memorization schedules, and downloaded Warsh audio reside locally on your device — reliable in the masjid, in transit, or offline.',
          detailPoints: ['Instant page loading with zero buffering', 'Local-first storage for complete privacy'],
          span: 'standard',
        },
        {
          id: 'free',
          number: '08',
          title: 'Completely Free & Ad-Free',
          subtitle: 'Built solely in service of the Book of Allah',
          description:
            'No banner ads interrupting reflection, no subscription paywalls, and no behavioral tracking. Warattil is free and open to every reader and student of the Quran.',
          detailPoints: ['Zero ads and zero pop-ups forever', 'Start immediately without creating an account'],
          span: 'standard',
        },
      ],
    },
    video: {
      kicker: 'Inside the Experience',
      heading: 'See Warattil in motion',
      subheading:
        'Take a one-minute walkthrough of the serene Mushaf canvas, voice tasmee‘ error highlighting, daily khatma flow, and offline Warsh library.',
      playLabel: 'Play Promo Video',
      pauseLabel: 'Pause',
      replayLabel: 'Replay Preview',
      durationLabel: '01:20',
      previewModeNote: 'Interactive storyboard preview — official video embeds seamlessly at deploy time',
      chaptersHeading: 'Walkthrough Chapters',
      chapters: [
        {
          id: 'ch-1',
          time: '00:00',
          title: 'Distraction-Free Mushaf Canvas',
          caption: 'Read clearly in dark emerald or illuminated ivory parchment, crafted for long sessions without fatigue.',
          metricLabel: 'Riwayat',
          metricValue: 'Warsh & Hafs',
        },
        {
          id: 'ch-2',
          time: '00:22',
          title: 'Voice Tasmee‘ & Instant Error Highlight',
          caption: 'Recite from memory while Warattil follows word by word and flags slips with clear visual cues.',
          metricLabel: 'Feedback',
          metricValue: 'Real-Time',
        },
        {
          id: 'ch-3',
          time: '00:45',
          title: 'Daily Wird & Khatma Scheduling',
          caption: 'Stay consistent with structured daily portions, hizb milestones, and spaced review queues.',
          metricLabel: 'Planning',
          metricValue: 'Adaptive Pace',
        },
        {
          id: 'ch-4',
          time: '01:05',
          title: 'Offline Warsh, Tafsir & Mutun Library',
          caption: 'Access Warsh recitations, classical tafsirs, mutun, and daily adhkar with zero internet dependency.',
          metricLabel: 'Offline Ready',
          metricValue: '100% Local',
        },
      ],
    },
    screens: {
      kicker: 'The Real Warattil App Interface',
      heading: 'Explore all five Warattil screens live inside the phone',
      subheading:
        'Tap the bottom navigation bar inside the phone to switch between Mushaf, Wird, Tasmee‘, Library, and Adhkar — every control inside is live.',
      bottomNav: {
        mushaf: 'Mushaf',
        wird: 'Wird',
        tasmee: 'Tasmee‘',
        library: 'Library',
        adhkar: 'Adhkar',
      },
      tabs: [
        {
          id: 'mushaf',
          label: 'Mushaf',
          title: 'Illuminated Mushaf Page',
          caption: 'Ornamental gold Surah cartouche, crisp ayah medallions, and serene Amiri Arabic script.',
        },
        {
          id: 'wird',
          label: 'Wird & Hifz',
          title: 'Daily Wird & Memorization Ring',
          caption: 'Daily reading progress paired with a memorization mastery ring and streak tracking.',
        },
        {
          id: 'tasmee',
          label: 'Tasmee‘',
          title: 'Voice Tasmee‘ Error Catching',
          caption: 'Recite aloud from memory with instant word-level alerts and clear pronunciation hints.',
        },
        {
          id: 'library',
          label: 'Library',
          title: 'Warsh Audio, Tafsirs & Mutun',
          caption: 'Offline Warsh reciter playback alongside concise Tafsir Al-Muyassar and diacritised mutun.',
        },
        {
          id: 'adhkar',
          label: 'Adhkar',
          title: 'Daily Adhkar with Live Counters',
          caption: 'Tap each vocalised remembrance card to count cleanly with automatic completion feedback.',
        },
      ],
      floatingCards: {
        streakTitle: 'Daily Wird Streak',
        streakValue: '21 Days Steady',
        streakSub: '30-Day Khatma · Hizb 24',
        warshTitle: 'Warsh ‘an Nafi‘ Audio',
        warshValue: 'Saved 100% Offline',
        warshSub: 'Sheikh Al-Husary · Studio Clarity',
        accuracyTitle: 'Voice Tasmee‘ Accuracy',
        accuracyValue: '97% Mastery',
        accuracySub: 'Instant word & vowel detection',
      },
      mockups: {
        mushaf: {
          juzLabel: 'Juz 29',
          hizbLabel: 'Hizb 57',
          pageLabel: 'Page 562',
          surahName: 'سُورَةُ الْمُلْكِ',
          surahMeta: 'Meccan · 30 Ayat',
          bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
          bookmarkSaved: 'Bookmark saved at Ayah 2',
          bookmarkAction: 'Save Reading Bookmark',
          tafsirHint: 'Long-press any ayah for instant offline tafsir',
        },
        wird: {
          header: 'Wird & Memorization',
          planName: '30-Day Khatma — Riwayat Warsh',
          wirdCardTitle: 'Today’s Wird · Surah An-Nur',
          pagesDone: '14 of 20 pages',
          nextHizb: 'Hizb 24 · Quarter 3',
          hifzRingTitle: 'Memorization Mastery',
          hifzRingSub: '84% of portions solid',
          streakLabel: 'Active Streak',
          streakValue: '21 Days',
          markDone: 'Mark Today’s Wird Complete',
          markedDone: 'Masha’Allah — Daily Wird Logged',
        },
        tasmee: {
          header: 'Voice Tasmee‘',
          surah: 'Surah Al-Mulk',
          pageInfo: 'Juz 29 · Page 562',
          accuracy: '97% Accuracy',
          alertTitle: 'Recitation Note',
          alertBody: 'Word «لِيَبْلُوَكُمْ» — ensure clear dammah on the waw and full articulation of the mim.',
          footerAction: 'Correct & Replay Passage',
          footerFixed: 'Spotless — Slip Corrected',
        },
        library: {
          header: 'Warattil Library',
          sectionWarsh: 'Riwayat Warsh Audio',
          reciterName: 'Sheikh Mahmoud Khalil Al-Husary',
          reciterMeta: 'Surah Maryam · Saved Offline',
          sectionTafsir: 'Al-Tafsir Al-Muyassar',
          tafsirTitle: 'Commentary on ﴿وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا﴾',
          tafsirExcerpt: 'Recite it calmly and deliberately with clear pronunciation of every letter and mindful reflection.',
          sectionMutun: 'Vocalised Classical Mutun',
          mutunTitle: 'Tuhfat Al-Atfal · Al-Jazariyyah · 40 Hadith',
          offlineSaved: 'Offline Ready',
        },
        adhkar: {
          header: 'Morning & Evening Adhkar',
          subtitle: 'Tap any remembrance card to count',
          items: [
            {
              id: 'dh-1',
              text: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
              target: 33,
              initial: 12,
            },
            {
              id: 'dh-2',
              text: 'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ وَأَتُوبُ إِلَيْهِ',
              target: 10,
              initial: 4,
            },
            {
              id: 'dh-3',
              text: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ',
              target: 3,
              initial: 1,
            },
          ],
          resetAll: 'Reset All',
          doneLabel: 'Completed',
        },
      },
    },
    howItWorks: {
      kicker: 'Start in Under a Minute',
      heading: 'How Warattil accompanies your daily Quran routine',
      subheading: 'Four straightforward steps — no account creation, no clutter, just open and recite.',
      steps: [
        {
          number: '01',
          title: 'Choose your Riwayah and daily goal',
          description:
            'Select Riwayat Warsh ‘an Nafi‘ or Hafs ‘an ‘Asim, then pick your daily wird, khatma pace, or memorization target.',
        },
        {
          number: '02',
          title: 'Read and memorize without distractions',
          description:
            'Open a serene, ad-free Mushaf and play offline Warsh recitations with ayah repetition to internalize proper tajwid.',
        },
        {
          number: '03',
          title: 'Recite aloud with Voice Tasmee‘',
          description:
            'Test your memorization by voice as Warattil highlights missed words or vowel slips instantly so every verse is solid.',
        },
        {
          number: '04',
          title: 'Review, reflect, and stay consistent offline',
          description:
            'Keep prior memorization sharp with spaced review, study offline tafsirs and mutun, and complete your daily adhkar anywhere.',
        },
      ],
    },
    download: {
      kicker: 'Begin Today',
      heading: 'Download Warattil free and make the Quran part of every day',
      description:
        'Lightweight, fast, 100% offline, with zero ads and zero subscriptions. Officially distributed at warattil.eu.cc.',
      primaryBtn: 'Download Warattil',
      secondaryBtn: 'Contact via Email',
      androidLabel: 'Direct Android Package (APK)',
      iosLabel: 'iOS & Progressive Web Release',
      notes: ['Lightweight Install', 'Private & Account-Free', 'Free Ongoing Updates'],
      feedbackTitle: 'Official release package is linked at warattil.eu.cc',
      feedbackBody:
        'Point this download action to your final store or APK binary at deployment, or reach out to admin@warattil.eu.cc for early access builds.',
      dismissBtn: 'Got it',
    },
    faq: {
      kicker: 'Clear Answers',
      heading: 'Frequently Asked Questions',
      subheading: 'Everything you might want to know about offline support, voice tasmee‘, Warsh recitations, and privacy.',
      items: [
        {
          id: 'free-forever',
          question: 'Is Warattil genuinely free with no ads or paid tiers?',
          answer:
            'Yes. Warattil is 100% free and will remain free with no advertisements, no locked features, and no subscriptions. It is crafted purely as a service to help readers memorize and recite the Quran without interruption.',
        },
        {
          id: 'offline-support',
          question: 'Does the entire app work offline?',
          answer:
            'Yes. The Mushaf, daily wird tracker, khatma planner, spaced memorization schedule, daily adhkar, tafsirs, and classical mutun all work completely offline. Warsh recitations can also be downloaded once for full offline playback.',
        },
        {
          id: 'voice-tasmee',
          question: 'How does Voice Tasmee‘ highlight recitation errors?',
          answer:
            'During a tasmee‘ session, verses stay concealed while you recite from memory. As you read aloud, Warattil follows word by word and immediately highlights any skipped word, substitution, or vowel slip using both distinct color and a clear written prompt.',
        },
        {
          id: 'warsh-library',
          question: 'What is included in the Warsh, Tafsir, and Mutun library?',
          answer:
            'The library features curated recitations in Riwayat Warsh ‘an Nafi‘ by renowned reciters, trusted tafsirs including Al-Muyassar, As-Sa‘di, and Ibn Kathir, and vocalised foundational mutun such as Tuhfat Al-Atfal, Al-Muqaddimah Al-Jazariyyah, and An-Nawawi’s Forty Hadith.',
        },
        {
          id: 'privacy',
          question: 'Do I need to create an account or share personal data?',
          answer:
            'No account is required. Your daily wird, khatma milestones, bookmarks, and revision logs stay locally on your own device with zero ad tracking or data harvesting.',
        },
        {
          id: 'contact',
          question: 'How can I reach the Warattil team with feedback or suggestions?',
          answer:
            'We warmly welcome suggestions, corrections, and questions. Reach us directly anytime at admin@warattil.eu.cc.',
        },
      ],
    },
    footer: {
      closingVerse: '«خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ»',
      description:
        'A free, ad-free offline app for Quran memorization, voice tasmee‘, khatma plans, adhkar, and Warsh library — hosted at warattil.eu.cc.',
      linksTitle: 'Navigation',
      contactTitle: 'Contact & Support',
      contactHint: 'For feedback, text verification, or support',
      copyEmail: 'Copy email',
      copiedEmail: 'Copied',
      copyright: '© 2026 Warattil — warattil.eu.cc · Free in service of the Quran',
      waqfNote: 'Zero Ads · 100% Offline',
    },
  },
};
