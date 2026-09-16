// Arabic translations (العربية). RTL direction is set via the language provider.

export default {
  meta: {
    name: 'العربية',
    shortName: 'ع',
    title: 'سلمى القاضي | مطوّرة ويب Full-Stack',
  },

  nav: {
    home: 'الرئيسية',
    about: 'من أنا',
    education: 'التعليم',
    experience: 'الخبرة',
    projects: 'المشاريع',
    skills: 'المهارات',
    contact: 'اتصل بي',
    menu: 'فتح القائمة',
    close: 'إغلاق القائمة',
    theme: 'تبديل المظهر',
    language: 'اختر اللغة',
    backToTop: 'العودة إلى الأعلى',
    github: 'GitHub',
  },

  hero: {
    greeting: 'مرحباً، أنا',
    typed: [
      'مطوّرة ويب Full-Stack',
      'شغوفة بـ Laravel و React',
      'مبدعة حلول الويب',
      'متعلّمة شغوفة',
    ],
    desc: [
      'شغوفة بتطوير الويب، أُبدع تطبيقات فعّالة وقابلة للتوسّع باستخدام ',
      { text: 'Laravel', strong: true },
      ' و ',
      { text: 'React', strong: true },
      ' و ',
      { text: 'MySQL', strong: true },
      '. أحب التعلّم وحل المشاكل الواقعية.',
    ],
    badge: 'متاحة للعمل',
    stats: [
      { target: 10, suffix: '+', label: 'مشروع' },
      { target: 2, suffix: '', label: 'تدريب داخلي' },
      { target: 3, suffix: '', label: 'سنوات دراسة' },
    ],
    buttons: {
      cv: 'تحميل السيرة الذاتية',
      contact: 'تواصل معي',
    },
    scroll: 'مرّر',
  },

  about: {
    tag: 'من أنا؟',
    titleA: 'من',
    titleB: 'أنا',
    paragraphs: [
      [
        'مطوّرة ويب Full-Stack مبتدئة متخصّصة في ',
        { text: 'Laravel', strong: true },
        ' و ',
        { text: 'React', strong: true },
        ' و ',
        { text: 'PHP', strong: true },
        '. أدفعني الشغف إلى إيجاد حلول ويب حديثة ونظيفة وفعّالة.',
      ],
      [
        'في تعلّم مستمر، أحب مواجهة التحديات التقنية والمساهمة في مشاريع ذات تأثير حقيقي. أجمع بين الدقة التقنية والإحساس بالتصميم لتقديم منتجات عالية الجودة.',
      ],
    ],
    cards: [
      {
        icon: 'code',
        title: 'اللغات وأطر العمل',
        text: 'HTML, CSS, JavaScript, React.js, PHP, Laravel',
      },
      {
        icon: 'graduation',
        title: 'التعليم',
        text: 'دبلوم الهندسة المعلوماتية — EST الدار البيضاء',
      },
      {
        icon: 'layout',
        title: 'المشاريع المنجزة',
        text: '+10 مشاريع Full-Stack مطوّرة',
      },
      {
        icon: 'clock',
        title: 'التوفّر',
        text: 'مفتوحة للفرص والتداريب',
      },
    ],
    cta: 'لنعمل معاً',
  },

  education: {
    tag: 'مساري التعليمي',
    titleA: 'التع',
    titleB: 'ليم',
    items: [
      {
        date: '2026 — 2027',
        title: 'DBT — شهادة البكالوريوس في التكنولوجيا',
        org: 'ESTC — المدرسة العليا للتكنولوجيا بالدار البيضاء (جامعة الحسن الثاني بالدار البيضاء)',
        desc: 'الشعبة: تطوير التطبيقات والذكاء الاصطناعي',
        tags: [],
      },
      {
        date: 'ماي 2026 — إلى الآن',
        title: 'تدريب مكثّف في تطوير الويب Full-Stack — MERN',
        org: 'Wings By Digital، مؤسسة جدارة — الدار البيضاء',
        desc: '',
        tags: [],
      },
      {
        date: 'يوليوز 2025 — يناير 2026',
        title: 'تدريب مكثّف في تطوير الويب Full-Stack والويب المحمول',
        org: 'Simplon Maghreb، الدار البيضاء',
        desc: 'تدريب مكثّف يركّز على التقنيات الحديثة للويب: React و Laravel.',
        tags: ['React', 'Laravel'],
      },
      {
        date: '2021 — 2023',
        title: 'دبلوم الجامعة في الهندسة المعلوماتية (DUT)',
        org: 'المدرسة العليا للتقنية، جامعة الحسن الثاني',
        desc: 'أساسات متينة في الخوارزميات، البرمجة، قواعد البيانات والشبكات.',
        tags: ['PHP', 'MySQL', 'UML', 'Java'],
      },
      {
        date: '2021',
        title: 'بكالوريا في العلوم الفيزيائية — خيار فرنسي',
        org: 'ثانوية محمد الخاط، الدار البيضاء',
        desc: '',
        tags: [],
      },
    ],
  },

  experience: {
    tag: 'خبرتي العملية',
    titleA: 'الخب',
    titleB: 'رة',
    items: [
      {
        icon: 'monitor',
        title: 'تدريب نهاية الدراسة',
        company: 'MODEP — قسم الإعلاميات، الدار البيضاء',
        date: 'أبريل — ماي 2023',
        bullets: [
          'تصميم وتطوير بوابة ويب كاملة لفائدة MODEP: تقديم التعاونية، الأخبار، الوثائق المفيدة ومركز معلومات المنخرطين.',
          'تطوير فضاء خاص بمزوّدي الرعاية الصحية: إنشاء الحساب، التوثيق، متابعة الملفات وإشعارات البريد الإلكتروني.',
        ],
        stack: ['Laravel', 'Angular', 'PHP', 'MySQL', 'UML'],
      },
      {
        icon: 'home',
        title: 'تدريب تعريفي',
        company: 'المحكمة الإدارية — قسم الإعلاميات، الدار البيضاء',
        date: 'غشت 2022',
        bullets: [
          'تصميم النظام بـ UML لتطبيق ويب خاص بتدبير الأحكام القضائية ورقمنتها والاطلاع عليها.',
          'إنشاء واجهات عملية: توثيق الدخول، إدراج ملفات PDF، جدول مع البحث، إحصائيات وتدبير الأحكام.',
        ],
        stack: ['PHP', 'MySQL', 'UML'],
      },
    ],
  },

  projects: {
    tag: 'ما صنعته',
    titleA: 'مشا',
    titleB: 'ريعي',
    imageAlt: 'معاينة المشروع',
    actions: {
      github: 'GitHub',
      demo: 'عرض مباشر',
    },
    items: [
      {
        number: '01',
        name: 'Lost & Found',
        desc: 'تطبيق ويب يتيح التصريح بالعناصر المفقودة أو الموجودة والبحث عنها وتدبيرها. ينشر المستخدمون الإعلانات، يصفّون العناصر ويديرون تصريحاتهم، بينما يملك المسؤولون تحكماً كاملاً.',
      },
      {
        number: '02',
        name: 'SkillBridge',
        desc: 'منصة لتبادل المهارات بين المستخدمين دون أي تعامل مالي. يتقاسم الأعضاء المهارات ويتعلمونها عبر نظام ائتماني مبتكر.',
      },
      {
        number: '03',
        name: 'Timyo',
        desc: 'تطبيق ويب لتدبير المواعيد — الحجز والاطلاع والإلغاء بكل بساطة.',
      },
      {
        number: '04',
        name: 'Podcast Finder',
        desc: 'واجهة برمجية RESTful للبحث عن البودكاست وحلقاته ومذيعيه والاستماع إليها وتدبيرها مع توثيق آمن.',
      },
      {
        number: '05',
        name: 'Maroc Digital Hub',
        desc: 'منصة تربط الشركات الناشئة والمستثمرين والمستخدمين لإنعاش النظام البيئي الرقمي المغربي.',
      },
      {
        number: '06',
        name: 'ArtConnect Maroc',
        desc: 'منصة ثقافية مكرّسة لاكتشاف وتقاسم الإرث الفني المغربي.',
      },
    ],
  },

  skills: {
    tag: 'أدواتي',
    titleA: 'المها',
    titleB: 'رات',
    technologyCount: 'تقنية',
    categories: [
      {
        category: 'الواجهة الأمامية',
        items: [
          { name: 'HTML / CSS', icon: 'html5' },
          { name: 'JavaScript', icon: 'javascript' },
          { name: 'React.js', icon: 'react' },
          { name: 'Tailwind CSS', icon: 'tailwind' },
        ],
      },
      {
        category: 'الواجهة الخلفية',
        items: [
          { name: 'PHP', icon: 'php' },
          { name: 'Laravel', icon: 'laravel' },
          { name: 'واجهات RESTful API', icon: 'api' },
        ],
      },
      {
        category: 'قواعد البيانات',
        items: [
          { name: 'MySQL', icon: 'mysql' },
          { name: 'SQL Server', icon: 'sqlserver' },
        ],
      },
      {
        category: 'الأدوات',
        items: [
          { name: 'Git / GitHub', icon: 'github' },
          { name: 'VS Code', icon: 'vscode' },
          { name: 'Postman', icon: 'postman' },
          { name: 'Figma', icon: 'figma' },
          { name: 'Jira / Trello', icon: 'jira' },
          { name: 'UML', icon: 'uml' },
        ],
      },
    ],
  },

  github: {
    tag: 'GitHub',
    titleA: 'Git',
    titleB: 'Hub',
    contributions: 'مساهمة خلال العام الماضي',
    visit: 'زيارة ملفي على GitHub',
    legend: {
      less: 'أقل',
      more: 'أكثر',
    },
    projectsTitle: 'أحدث مشاريع GitHub',
    noDescription: 'لا يوجد وصف متاح.',
  },

  contact: {
    tag: 'لنبقَ على تواصل',
    titleA: 'اتصل',
    titleB: 'بي',
    intro: 'لديك مشروع في ذهنك أو فرصة تودّ مشاركتها؟ سيسعدني التواصل معك!',
    labels: {
      email: 'البريد الإلكتروني',
      location: 'الموقع',
      github: 'GitHub',
      linkedin: 'LinkedIn',
    },
    location: 'الدار البيضاء، المغرب 🇲🇦',
    form: {
      name: 'اسمك',
      email: 'بريدك الإلكتروني',
      subject: 'الموضوع',
      message: 'رسالتك',
      namePlaceholder: 'مثال: أحمد أمين',
      emailPlaceholder: 'you@example.com',
      subjectPlaceholder: 'موضوع الرسالة',
      messagePlaceholder: 'صف مشروعك أو فرصتك…',
      submit: 'إرسال الرسالة',
      sending: 'جارٍ الإرسال…',
      validation: {
        nameRequired: 'الرجاء إدخال اسمك.',
        nameTooShort: 'يجب أن يتكون الاسم من حرفين على الأقل.',
        emailRequired: 'الرجاء إدخال بريدك الإلكتروني.',
        emailInvalid: 'الرجاء إدخال بريد إلكتروني صحيح.',
        subjectRequired: 'الرجاء إدخال الموضوع.',
        subjectTooShort: 'يجب أن يتكون الموضوع من 3 أحرف على الأقل.',
        messageRequired: 'الرجاء كتابة رسالتك.',
        messageTooShort: 'يجب أن تتكون رسالتك من 10 أحرف على الأقل.',
        botBlocked: 'تم رفض إرسالك تلقائياً.',
        unexpected: 'حدث خطأ غير متوقع.',
      },
      success: 'شكراً لك! تم إرسال رسالتك بنجاح، وسأردّ عليك قريباً.',
      error: 'عذراً، حدثت مشكلة أثناء إرسال الرسالة. يرجى المحاولة مجدداً بعد لحظات.',
      notConfigured:
        'نموذج الاتصال غير مهيّأ بعد لإرسال البريد. يرجى إعداد EmailJS أو FormSubmit (انظر README).',
      honeypotHint: 'اترك هذا الحقل فارغاً',
    },
  },

  footer: {
    logo: 'سلمى القاضي',
    copy: '© 2026 سلمى القاضي — جميع الحقوق محفوظة.',
    madeWith: 'صُمّم وبُني بشغف.',
  },
}