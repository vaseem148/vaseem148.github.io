import type { Daytime } from '@/lib/sun';

export type Locale = 'en' | 'ar';

export interface Words {
  title: string;
  description: string;
  skip: string;
  nav: { work: string; ground: string; about: string; contact: string; other: string };
  hero: {
    heading: string;
    text: string;
    work: string;
    contact: string;
    hint: string;
    touch: string;
  };
  time: { label: string; now: string; inDubai: string; names: Record<Daytime, string> };
  tour: {
    heading: string;
    intro: string;
    building: string;
    details: string;
    backend: string;
    frontend: string;
    tests: (n: number) => string;
    index: string;
    api: string;
    web: string;
  };
  ground: {
    heading: string;
    text: string;
    uses: string;
    not: string;
    count: (n: number, all: number) => string;
  };
  about: { heading: string; text: string[]; facts: { term: string; value: string }[] };
  contact: {
    heading: string;
    text: string;
    email: string;
    whatsapp: string;
    linkedin: string;
    github: string;
    cv: string;
  };
  project: {
    back: string;
    hard: string;
    section: string;
    sectionText: string;
    roof: string;
    basement: string;
    measured: string;
    gallery: string;
    tests: string;
    testsText: string;
    all: (n: number) => string;
    next: string;
    open: string;
  };
  footer: { text: string; source: string };
  missing: { heading: string; text: string; home: string };
  still: string;
}

/** In both languages with the digits and the comma that people in the Gulf use for money and numbers. */
export const number = (n: number) => n.toLocaleString('en');

export const UI: Record<Locale, Words> = {
  en: {
    title: 'Mohamed Vaseem, full stack developer for Dubai',
    description:
      'A skyline of twenty-eight products, most of them for the Gulf. Every tower is a project by Mohamed Vaseem, every window is one of its automated tests, and the sky is the one over Dubai right now.',
    skip: 'Skip to the work',
    nav: {
      work: 'Work',
      ground: 'Foundations',
      about: 'About',
      contact: 'Contact',
      other: 'العربية',
    },
    hero: {
      heading: 'This skyline is my work.',
      text: 'I’m Mohamed Vaseem, a full stack developer moving to Dubai. Every tower is a product I built, most of them for the Gulf, and every window is one of its automated tests. The sky is the one over Dubai right now.',
      work: 'See the work',
      contact: 'Contact me',
      hint: 'Point at a window to read its test.',
      touch: 'Tap a window to read its test.',
    },
    time: {
      label: 'Time in Dubai',
      now: 'Now',
      inDubai: 'in Dubai',
      names: {
        night: 'night',
        dawn: 'dawn',
        morning: 'morning',
        noon: 'midday',
        afternoon: 'afternoon',
        sunset: 'sunset',
        dusk: 'dusk',
      },
    },
    tour: {
      heading: 'Twenty-eight towers, in the order they were built',
      intro:
        'Each one is a complete product with its own backend and frontend, most of them in English and Arabic. Where something is hard, a test makes it happen on purpose.',
      building: 'The tower',
      details: 'How it is built',
      backend: 'Backend code',
      frontend: 'Frontend code',
      tests: (n) => `${n} windows, ${n} tests`,
      index: 'Towers',
      api: 'Backend test',
      web: 'Frontend test',
    },
    ground: {
      heading: 'The foundations',
      text: 'A skyline needs piles. Each column is one tower, and each row is something that carries it.',
      uses: 'uses it',
      not: 'does not use it',
      count: (n, all) => `${n} of ${all}`,
    },
    about: {
      heading: 'About me',
      text: [
        'I am a full stack developer from Chennai with two years of experience, and I am moving to Dubai. So I built for Dubai first: rent that is paid by cheque, salaries the way UAE law counts them, car auctions, visitor passes for towers, bookings for the desert, dinner for the towers of the Marina, and most of it in Arabic as well as in English.',
        'What I like most is the moment where software usually breaks. Two people take the last seat. A bid comes in the last second. The network is gone. Each of my projects has a test that forces this moment to happen, and then it has to hold.',
        'I choose the stack for the problem. Rust where money has to be exact and fast, Go where many hands move the same stock, Elixir where many conversations are open at once, Python where statistics decide, and TypeScript for most of what people touch.',
      ],
      facts: [
        { term: 'Work', value: 'Full stack, database to interface' },
        {
          term: 'Languages',
          value: 'TypeScript, Python, Rust, Go, Java, Kotlin, C#, Elixir, Dart, SQL',
        },
        { term: 'Experience', value: '2 years' },
        { term: 'From', value: 'Chennai, India' },
        { term: 'Next', value: 'Dubai, United Arab Emirates' },
      ],
    },
    contact: {
      heading: 'The next plot is empty.',
      text: 'If you are looking for a full stack developer in Dubai, or have something in mind that should stand here, write to me.',
      email: 'Write an email',
      whatsapp: 'WhatsApp',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      cv: 'Download my CV',
    },
    project: {
      back: 'The skyline',
      hard: 'The hard part',
      section: 'The tower from the inside',
      sectionText: 'Every floor is a layer of the program. The data lives in the basement.',
      roof: 'Street level',
      basement: 'Basement',
      measured: 'In numbers',
      gallery: 'How it looks',
      tests: 'The tests behind the windows',
      testsText:
        'Each lit window is a test that runs on every push. Its name comes straight from the code.',
      all: (n) => `Show all ${number(n)} tests`,
      next: 'Next tower',
      open: 'Open the picture in full size',
    },
    footer: {
      text: 'The city is drawn live in your browser. No photo, no video.',
      source: 'Code of this site',
    },
    missing: {
      heading: 'Nothing stands here yet.',
      text: 'This address has no page. The skyline is one click away.',
      home: 'Back to the skyline',
    },
    still: 'The skyline at night: twenty-eight lit towers along the water, mirrored in it',
  },

  ar: {
    title: 'محمد وسيم، مطوّر متكامل لدبي',
    description:
      'أفق من ثمانية وعشرين منتجاً، معظمها للخليج. كل برج مشروع لمحمد وسيم، وكل نافذة اختبار آلي من اختباراته، والسماء هي سماء دبي الآن.',
    skip: 'انتقل إلى الأعمال',
    nav: {
      work: 'الأعمال',
      ground: 'الأساسات',
      about: 'من أنا',
      contact: 'تواصل',
      other: 'English',
    },
    hero: {
      heading: 'هذا الأفق من عملي.',
      text: 'أنا محمد وسيم، مطوّر متكامل (Full Stack) أنتقل إلى دبي. كل برج منتج بنيته، ومعظمها للخليج، وكل نافذة اختبار آلي من اختباراته. أما السماء فهي سماء دبي في هذه اللحظة.',
      work: 'شاهد الأعمال',
      contact: 'تواصل معي',
      hint: 'أشر إلى نافذة لتقرأ اختبارها.',
      touch: 'المس نافذة لتقرأ اختبارها.',
    },
    time: {
      label: 'الوقت في دبي',
      now: 'الآن',
      inDubai: 'في دبي',
      names: {
        night: 'ليل',
        dawn: 'فجر',
        morning: 'صباح',
        noon: 'ظهر',
        afternoon: 'عصر',
        sunset: 'غروب',
        dusk: 'شفق',
      },
    },
    tour: {
      heading: 'ثمانية وعشرون برجاً بترتيب بنائها',
      intro:
        'كل منها منتج كامل بخادم وواجهة خاصين به، ومعظمها بالعربية والإنجليزية. وحيث تكمن الصعوبة اختبار يصنعها عمداً.',
      building: 'البرج',
      details: 'كيف بُني',
      backend: 'شيفرة الخادم',
      frontend: 'شيفرة الواجهة',
      tests: (n) => `${n} نافذة، ${n} اختباراً`,
      index: 'الأبراج',
      api: 'اختبار الخادم',
      web: 'اختبار الواجهة',
    },
    ground: {
      heading: 'الأساسات',
      text: 'يحتاج الأفق إلى أوتاد. كل عمود برج، وكل صف شيء يحمله.',
      uses: 'يستخدمه',
      not: 'لا يستخدمه',
      count: (n, all) => `${n} من ${all}`,
    },
    about: {
      heading: 'من أنا',
      text: [
        'أنا مطوّر متكامل من تشيناي بخبرة سنتين، وأنتقل إلى دبي. لذلك بنيت لدبي أولاً: إيجار يُدفع بالشيكات، ورواتب تُحسب كما ينص قانون الإمارات، ومزادات سيارات، وتصاريح زوار للأبراج، وحجوزات للصحراء، وعشاء لأبراج المارينا، ومعظم ذلك بالعربية كما بالإنجليزية.',
        'أكثر ما أحبه هو اللحظة التي تتعطل فيها البرامج عادة: شخصان يأخذان المقعد الأخير، ومزايدة تصل في الثانية الأخيرة، وشبكة تنقطع. في كل مشروع من مشاريعي اختبار يفرض حدوث هذه اللحظة، وعلى البرنامج أن يصمد.',
        'أختار التقنية بحسب المشكلة: Rust حيث يجب أن يكون المال دقيقاً وسريعاً، وGo حيث تحرّك أيدٍ كثيرة المخزون نفسه، وElixir حيث تُفتح محادثات كثيرة معاً، وPython حيث يحسم الإحصاء، وTypeScript لمعظم ما يلمسه الناس.',
      ],
      facts: [
        { term: 'العمل', value: 'تطوير متكامل من قاعدة البيانات إلى الواجهة' },
        {
          term: 'لغات البرمجة',
          value: 'TypeScript، Python، Rust، Go، Java، Kotlin، C#، Elixir، Dart، SQL',
        },
        { term: 'الخبرة', value: 'سنتان' },
        { term: 'من', value: 'تشيناي، الهند' },
        { term: 'إلى', value: 'دبي، الإمارات العربية المتحدة' },
      ],
    },
    contact: {
      heading: 'الأرض التالية خالية.',
      text: 'إن كنت تبحث عن مطوّر متكامل في دبي، أو في بالك شيء يستحق أن يُبنى هنا، فاكتب لي.',
      email: 'اكتب لي بريداً',
      whatsapp: 'واتساب',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      cv: 'نزّل سيرتي الذاتية',
    },
    project: {
      back: 'الأفق',
      hard: 'الجزء الصعب',
      section: 'البرج من الداخل',
      sectionText: 'كل طابق طبقة من البرنامج، والبيانات تسكن القبو.',
      roof: 'مستوى الشارع',
      basement: 'القبو',
      measured: 'بالأرقام',
      gallery: 'كيف يبدو',
      tests: 'الاختبارات خلف النوافذ',
      testsText:
        'كل نافذة مضاءة اختبار يعمل مع كل دفعة شيفرة. واسمها مأخوذ من الشيفرة نفسها، بالإنجليزية.',
      all: (n) => `اعرض كل الاختبارات (${number(n)})`,
      next: 'البرج التالي',
      open: 'افتح الصورة بحجمها الكامل',
    },
    footer: {
      text: 'تُرسم المدينة مباشرة في متصفحك، بلا صورة ولا فيديو.',
      source: 'شيفرة هذا الموقع',
    },
    missing: {
      heading: 'لا شيء هنا بعد.',
      text: 'لا توجد صفحة على هذا العنوان، والأفق على بعد نقرة.',
      home: 'العودة إلى الأفق',
    },
    still: 'الأفق ليلاً: ثمانية وعشرون برجاً مضاءً على الماء تنعكس فيه',
  },
};

export const other = (locale: Locale): Locale => (locale === 'en' ? 'ar' : 'en');
export const home = (locale: Locale) => (locale === 'en' ? '/' : '/ar/');
export const work = (locale: Locale, slug: string) => `${home(locale)}work/${slug}/`;
