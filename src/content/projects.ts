import { SLUGS, type Slug } from '@/lib/towers';

export interface Fact {
  value: string;
  text: string;
}

export interface Layer {
  name: string;
  text: string;
}

export interface Copy {
  /** What it is, in one line. */
  line: string;
  pitch: string;
  /** Why the tower looks the way it does. */
  form: string;
  hard: { title: string; text: string[] };
  /** What the lit and dark windows of the small chart mean. */
  proof: string;
  facts: Fact[];
  /** From the roof to the basement. */
  layers: Layer[];
  /** One caption for each picture. */
  pictures: string[];
}

/** Rows of windows. Lit ones are what came through, or what was right. */
export interface ProofRow {
  lit: number;
  of: number;
  /** Shown beside the row when there is more than one. */
  value?: string;
  en?: string;
  ar?: string;
}

export interface Project {
  name: string;
  /** For labels with little room. */
  short: string;
  arabic: string;
  repos: { api: string; web: string };
  pictures: string[];
  proof: ProofRow[];
  en: Copy;
  ar: Copy;
}

const github = 'https://github.com/vaseem148';

export const PROJECTS: Record<Slug, Project> = {
  sakan: {
    name: 'Sakan',
    short: 'Sakan',
    arabic: 'سكن',
    repos: {
      api: `${github}/property-rental-platform-be`,
      web: `${github}/property-rental-platform-fe`,
    },
    pictures: ['home', 'search', 'home-ar'],
    proof: [
      { lit: 5, of: 5, value: '5', en: 'filters out of one sentence', ar: 'مرشحات من جملة واحدة' },
    ],
    en: {
      line: 'Dubai rentals, searched in your own words',
      pitch:
        'Type “furnished 1BR in Marina near metro under 120k”, in English or Arabic, and Sakan turns it into filters that you can still change. Viewings, live chat with the agent and the rent per cheque come with it.',
      form: 'A house with green terraces, because people live in it.',
      hard: {
        title: 'Search that still works when the AI does not',
        text: [
          'Claude turns a sentence into typed filters. If it is slow, refuses or has no key, a rules parser for English and Arabic answers instead, and the visitor sees the same filters.',
          'A viewing is a state machine: request, approve, propose another time, accept, cancel. Every step is kept, with the person who took it.',
        ],
      },
      proof:
        'One sentence becomes place, size, price, furniture and metro. Each one can be changed.',
      facts: [
        {
          value: '10 min',
          text: 'the search leaves the AI alone after a failed sign-in to it, and goes on without it',
        },
        { value: '3', text: 'roles with their own screens: tenant, agent and admin' },
        { value: '12', text: 'cheques at most: the yearly rent is shown as each way of paying it' },
      ],
      layers: [
        { name: 'Browser', text: 'Next.js in English and Arabic, with a map full of price pins' },
        { name: 'API', text: 'NestJS with guards for sign-in, roles and rate limits' },
        { name: 'Search', text: 'Claude with a typed answer, and the rules parser behind it' },
        { name: 'Live', text: 'Socket.io for chat, typing signs and unread counts' },
        { name: 'PostgreSQL', text: 'Drizzle ORM; on a laptop it runs inside the process' },
      ],
      pictures: [
        'Describe the home, and the search understands',
        'The sentence as filters, next to the map',
        'The same page in Arabic, laid out from right to left',
      ],
    },
    ar: {
      line: 'إيجارات دبي، تبحث عنها بكلماتك',
      pitch:
        'اكتب «شقة غرفة مفروشة في المارينا قرب المترو بأقل من 120 ألف» بالعربية أو الإنجليزية، فيحوّلها سكن إلى مرشّحات يمكنك تعديلها. ومعها مواعيد المعاينة والمحادثة المباشرة مع الوكيل وقيمة كل شيك.',
      form: 'بيت بشرفات خضراء، لأن الناس يسكنونه.',
      hard: {
        title: 'بحث يعمل حتى إن تعطّل الذكاء الاصطناعي',
        text: [
          'يحوّل Claude الجملة إلى مرشّحات محددة الأنواع. فإن تأخر أو رفض أو غاب المفتاح، أجاب محلّل قواعد يفهم العربية والإنجليزية، ويرى الزائر المرشّحات نفسها.',
          'المعاينة آلة حالات: طلب، موافقة، اقتراح وقت آخر، قبول، إلغاء. وتُحفظ كل خطوة مع صاحبها.',
        ],
      },
      proof: 'جملة واحدة تصبح المكان والمساحة والسعر والأثاث والمترو، وكلها قابلة للتعديل.',
      facts: [
        {
          value: '10 دقائق',
          text: 'يترك فيها البحث الذكاء الاصطناعي بعد فشل الدخول إليه، ويواصل من دونه',
        },
        { value: '3', text: 'أدوار لكل منها شاشاته: المستأجر والوكيل والمدير' },
        { value: '12', text: 'شيكاً كحد أقصى: يظهر الإيجار السنوي بكل طريقة دفع' },
      ],
      layers: [
        { name: 'المتصفح', text: 'Next.js بالعربية والإنجليزية مع خريطة تحمل الأسعار' },
        { name: 'الخادم', text: 'NestJS مع حراسة للدخول والأدوار وحدود الطلبات' },
        { name: 'البحث', text: 'Claude بإجابة محددة الأنواع، وخلفه محلّل القواعد' },
        { name: 'المباشر', text: 'Socket.io للمحادثة وإشارات الكتابة والرسائل غير المقروءة' },
        { name: 'PostgreSQL', text: 'مع Drizzle، ويعمل داخل البرنامج نفسه على الحاسوب المحمول' },
      ],
      pictures: [
        'صف البيت الذي تريده فيفهمك البحث',
        'الجملة كمرشّحات إلى جانب الخريطة',
        'الصفحة نفسها بالعربية من اليمين إلى اليسار',
      ],
    },
  },

  rihla: {
    name: 'Rihla',
    short: 'Rihla',
    arabic: 'رحلة',
    repos: {
      api: `${github}/experience-booking-marketplace-be`,
      web: `${github}/experience-booking-marketplace-fe`,
    },
    pictures: ['home', 'browse', 'vendor', 'home-ar'],
    proof: [{ lit: 10, of: 50 }],
    en: {
      line: 'Safaris and yachts, no seat sold twice',
      pitch:
        'A marketplace for experiences in Dubai with limited seats. A seat is held for ten minutes while the guest pays, the ticket is a QR code, and every vendor sees what is still owed to them.',
      form: 'It carries the sail of a dhow, because the trip starts on the creek.',
      hard: {
        title: 'Fifty people, ten seats, one moment',
        text: [
          'The seats of a slot are counted down inside the database, and a constraint forbids it to go below zero. Two servers cannot sell the same seat, however close together the clicks are.',
          'A click that is sent twice carries the same key and is answered with the first booking instead of making a second one.',
        ],
      },
      proof:
        '50 customers press “Book” at the same moment for a slot with 10 seats. 10 get one, 40 are told that it is sold out.',
      facts: [
        { value: '10 min', text: 'a seat is held while the guest pays, then it goes back on sale' },
        {
          value: '15%',
          text: 'commission, and the exact remainder goes to the vendor, down to the last fils',
        },
        { value: '~3,000', text: 'slots in the demo, made from the weekly schedules of 7 vendors' },
      ],
      layers: [
        {
          name: 'Browser',
          text: 'Next.js for guests, vendors and admins, with check-in by QR code',
        },
        { name: 'API', text: 'NestJS with business rules in small tested modules' },
        { name: 'Seats', text: 'Slots from weekly schedules, holds and idempotency keys' },
        { name: 'Money', text: 'Stripe Checkout in test mode, and a ledger that is only added to' },
        { name: 'PostgreSQL', text: 'Drizzle ORM, and a constraint on every slot' },
      ],
      pictures: [
        'The entrance for guests',
        'Experiences with their next free date',
        'What a vendor sees: income and how full the next days are',
        'The entrance in Arabic',
      ],
    },
    ar: {
      line: 'سفاري ويخوت، ولا مقعد يباع مرتين',
      pitch:
        'سوق للتجارب السياحية في دبي بمقاعد محدودة. يُحجز المقعد عشر دقائق ريثما يدفع الضيف، والتذكرة رمز QR، ويرى كل مزوّد ما بقي له من مستحقات.',
      form: 'يحمل شراع مركب خشبي، لأن الرحلة تبدأ من الخور.',
      hard: {
        title: 'خمسون شخصاً وعشرة مقاعد في لحظة واحدة',
        text: [
          'تُنقص المقاعد داخل قاعدة البيانات، ويمنعها قيد من النزول تحت الصفر. فلا يستطيع خادمان بيع المقعد نفسه مهما تقاربت النقرات.',
          'النقرة التي تُرسل مرتين تحمل المفتاح نفسه، فيأتيها الحجز الأول بدلاً من إنشاء حجز ثانٍ.',
        ],
      },
      proof:
        'يضغط 50 عميلاً زر الحجز في اللحظة نفسها على موعد فيه 10 مقاعد. يحصل 10 على مقعد ويُبلَّغ 40 بنفاد المقاعد.',
      facts: [
        { value: '10 دقائق', text: 'يبقى المقعد محجوزاً أثناء الدفع ثم يعود إلى البيع' },
        { value: '15%', text: 'عمولة، ويذهب الباقي كاملاً إلى المزوّد حتى آخر فلس' },
        { value: '~3,000', text: 'موعد في النسخة التجريبية من جداول أسبوعية لسبعة مزوّدين' },
      ],
      layers: [
        { name: 'المتصفح', text: 'Next.js للضيوف والمزوّدين والإدارة، مع الدخول برمز QR' },
        { name: 'الخادم', text: 'NestJS وقواعد العمل في وحدات صغيرة مختبرة' },
        { name: 'المقاعد', text: 'مواعيد من جداول أسبوعية وحجز مؤقت ومفاتيح تمنع التكرار' },
        { name: 'المال', text: 'Stripe في وضع الاختبار، ودفتر حسابات يُضاف إليه فقط' },
        { name: 'PostgreSQL', text: 'مع Drizzle وقيد على كل موعد' },
      ],
      pictures: [
        'مدخل الضيوف',
        'التجارب مع أقرب موعد متاح',
        'ما يراه المزوّد: الدخل وامتلاء الأيام القادمة',
        'المدخل بالعربية',
      ],
    },
  },

  muzayada: {
    name: 'Muzayada',
    short: 'Muzayada',
    arabic: 'مزايدة',
    repos: { api: `${github}/live-car-auction-be`, web: `${github}/live-car-auction-fe` },
    pictures: ['live-room', 'home', 'admin', 'home-ar'],
    proof: [{ lit: 1, of: 20 }],
    en: {
      line: 'Live car auctions that stay fair',
      pitch:
        'Dealers list cars with a full inspection report and bidders compete in live rooms. A bid in the last minute sets the clock back to 60 seconds, a deposit unlocks buying power, and an estimate says what the car is worth.',
      form: 'One volume is pushed out over the other: somebody has bid higher.',
      hard: {
        title: 'The same bid from twenty people at once',
        text: [
          'Every bid locks the row of its car, checks the highest bid and the deposit, and writes the new price in the same transaction. No bid is lost and none is accepted twice.',
          'A bidder can leave a maximum and let the house bid for them. Everybody in the room sees each change at once, and numbered messages show when one was missed.',
        ],
      },
      proof:
        '20 bidders send the same amount at the same moment. One bid counts, and 19 people learn the new minimum.',
      facts: [
        { value: '60 s', text: 'on the clock again after every bid in the last minute' },
        {
          value: '100',
          text: 'bids from 20 people at once in the proof script: none lost, none stored twice',
        },
        {
          value: '3',
          text: 'prices in every estimate, a low, a middle and a high one, from a trained model',
        },
      ],
      layers: [
        { name: 'Browser', text: 'Next.js: live room, seller dashboard, admin monitor' },
        { name: 'API', text: 'FastAPI with a WebSocket for every room' },
        {
          name: 'Auction house',
          text: 'A scheduler opens and closes lots through a job queue in the database',
        },
        {
          name: 'Models',
          text: 'A fair price range, and a detector for sellers who push their own price',
        },
        {
          name: 'PostgreSQL',
          text: 'Row locks, and LISTEN/NOTIFY that carries each bid to all rooms',
        },
      ],
      pictures: [
        'A live room: the clock, the price and three quick bids',
        'The entrance, with a lot that is running',
        'The admin sees bids per hour and every room',
        'The entrance in Arabic',
      ],
    },
    ar: {
      line: 'مزادات سيارات مباشرة تبقى عادلة',
      pitch:
        'يعرض التجّار سياراتهم مع تقرير فحص كامل ويتنافس المزايدون في غرف مباشرة. المزايدة في الدقيقة الأخيرة تعيد الساعة إلى 60 ثانية، والتأمين يفتح القدرة الشرائية، ويقول التقدير كم تساوي السيارة.',
      form: 'كتلة تبرز فوق الأخرى: هناك من زايد بأكثر.',
      hard: {
        title: 'المزايدة نفسها من عشرين شخصاً معاً',
        text: [
          'كل مزايدة تقفل صف سيارتها وتفحص أعلى سعر والتأمين وتكتب السعر الجديد في المعاملة نفسها. فلا تضيع مزايدة ولا تُقبل مرتين.',
          'يستطيع المزايد أن يترك حداً أعلى لتزايد الدار عنه. ويرى كل من في الغرفة التغيير فوراً، وتكشف الرسائل المرقّمة إن فاتت إحداها.',
        ],
      },
      proof:
        'يرسل 20 مزايداً المبلغ نفسه في اللحظة نفسها. تُحتسب مزايدة واحدة ويعرف 19 شخصاً الحد الأدنى الجديد.',
      facts: [
        { value: '60 ثانية', text: 'تعود إلى الساعة بعد كل مزايدة في الدقيقة الأخيرة' },
        {
          value: '100',
          text: 'مزايدة من 20 شخصاً معاً في برنامج الإثبات: لم تضع واحدة ولم تُخزَّن مرتين',
        },
        { value: '3', text: 'أسعار في كل تقدير، أدنى وأوسط وأعلى، من نموذج مدرَّب' },
      ],
      layers: [
        { name: 'المتصفح', text: 'Next.js: الغرفة المباشرة ولوحة البائع ومتابعة الإدارة' },
        { name: 'الخادم', text: 'FastAPI مع WebSocket لكل غرفة' },
        {
          name: 'دار المزاد',
          text: 'مجدول يفتح المزادات ويغلقها عبر طابور مهام في قاعدة البيانات',
        },
        { name: 'النماذج', text: 'نطاق سعر عادل، وكاشف للبائع الذي يرفع سعر سيارته' },
        { name: 'PostgreSQL', text: 'أقفال على الصفوف، وLISTEN/NOTIFY ينقل كل مزايدة إلى الغرف' },
      ],
      pictures: [
        'غرفة مباشرة: الساعة والسعر وثلاث مزايدات سريعة',
        'المدخل مع مزاد جارٍ',
        'ترى الإدارة المزايدات كل ساعة وجميع الغرف',
        'المدخل بالعربية',
      ],
    },
  },

  binaya: {
    name: 'Binaya',
    short: 'Binaya',
    arabic: 'بناية',
    repos: {
      api: `${github}/building-management-saas-be`,
      web: `${github}/building-management-saas-fe`,
    },
    pictures: ['home', 'gate', 'dashboard'],
    proof: [{ lit: 1, of: 20 }],
    en: {
      line: 'Several towers, one office',
      pitch:
        'Residents report faults, technicians fix them, guards check visitors at the gate and managers watch the clock. One system serves many property companies, and none of them can see the data of another.',
      form: 'It has a wind tower on the roof, as Dubai built its houses before there was air conditioning.',
      hard: {
        title: 'A gate that works without internet',
        text: [
          'A visitor pass is a signed QR code. The tablet at the gate checks the signature by itself, goes on working when the network is gone, and reports its scans later.',
          'The companies are kept apart by PostgreSQL itself, with row-level security. A filter that somebody forgot in the code then shows nothing, instead of the data of somebody else.',
        ],
      },
      proof:
        'One visitor pass is scanned 20 times at the same moment. Exactly one scan opens the gate.',
      facts: [
        {
          value: '4 h',
          text: 'to fix the most urgent faults, with a clock that pauses while the job waits for something',
        },
        {
          value: '2',
          text: 'tablets without network let in the same visitor: one entry stays, the other is flagged',
        },
        {
          value: '3',
          text: 'reports of one fault: the next neighbour is asked to join instead of writing a fourth',
        },
      ],
      layers: [
        {
          name: 'Browser and gate',
          text: 'Next.js, and a gate app that keeps its own queue while offline',
        },
        { name: 'API', text: 'FastAPI, one transaction for each request' },
        {
          name: 'Triage',
          text: 'Claude sorts new tickets, pgvector finds the same fault reported before',
        },
        {
          name: 'Forecast',
          text: 'Holt-Winters shows the summer load of the air conditioning early',
        },
        { name: 'PostgreSQL', text: 'Row-level security, job queue and events' },
      ],
      pictures: [
        'The entrance, with a demo for every role',
        'The gate: access granted, also without a network',
        'The day of a manager on one page',
      ],
    },
    ar: {
      line: 'أبراج عدة ومكتب واحد',
      pitch:
        'يبلّغ السكان عن الأعطال ويصلحها الفنيون ويفحص الحراس الزوار عند البوابة ويراقب المديرون الوقت. نظام واحد يخدم شركات عقارية كثيرة، ولا ترى شركة بيانات أخرى.',
      form: 'على سطحها برجيل، كما بنت دبي بيوتها قبل المكيّفات.',
      hard: {
        title: 'بوابة تعمل بلا إنترنت',
        text: [
          'تصريح الزائر رمز QR موقَّع. يفحص الجهاز اللوحي عند البوابة التوقيع بنفسه ويواصل العمل إن انقطعت الشبكة، ثم يرسل ما سجّله لاحقاً.',
          'تفصل PostgreSQL نفسها بين الشركات بأمان على مستوى الصفوف. فإن نسي أحد مرشّحاً في الشيفرة لم يظهر شيء، بدلاً من ظهور بيانات غيره.',
        ],
      },
      proof: 'يُمسح تصريح زائر واحد 20 مرة في اللحظة نفسها، فتفتح البوابة مرة واحدة فقط.',
      facts: [
        {
          value: '4 ساعات',
          text: 'لإصلاح أكثر الأعطال إلحاحاً، وتتوقف الساعة ما دام العمل ينتظر شيئاً',
        },
        { value: '2', text: 'جهازان بلا شبكة أدخلا الزائر نفسه: يبقى دخول واحد ويُعلَّم الآخر' },
        {
          value: '3',
          text: 'بلاغات عن عطل واحد: يُدعى الجار التالي إلى الانضمام بدلاً من كتابة رابع',
        },
      ],
      layers: [
        { name: 'المتصفح والبوابة', text: 'Next.js وتطبيق بوابة يحتفظ بطابوره دون اتصال' },
        { name: 'الخادم', text: 'FastAPI ومعاملة واحدة لكل طلب' },
        {
          name: 'الفرز',
          text: 'يصنّف Claude البلاغات الجديدة ويجد pgvector العطل الذي سبق الإبلاغ عنه',
        },
        { name: 'التوقع', text: 'يُظهر Holt-Winters ضغط المكيّفات في الصيف مبكراً' },
        { name: 'PostgreSQL', text: 'أمان على مستوى الصفوف وطابور مهام وأحداث' },
      ],
      pictures: [
        'المدخل مع تجربة لكل دور',
        'البوابة: سُمح بالدخول، حتى بلا شبكة',
        'يوم المدير في صفحة واحدة',
      ],
    },
  },

  sayyara: {
    name: 'Sayyara',
    short: 'Sayyara',
    arabic: 'سيارة',
    repos: {
      api: `${github}/car-rental-marketplace-be`,
      web: `${github}/car-rental-marketplace-fe`,
    },
    pictures: ['home', 'fleet', 'pricing', 'licence'],
    proof: [{ lit: 1, of: 30 }],
    en: {
      line: 'Car rental without double bookings',
      pitch:
        'Rental companies list their fleets, and customers search by place and dates, pay and pick up. Claude reads the driving licence and compares the photos from before and after the trip.',
      form: 'A low block with a spiral ramp, because the cars have to get up there.',
      hard: {
        title: 'One car, thirty requests',
        text: [
          'The database itself refuses two rentals of one car that overlap, with two hours for cleaning in between. No code has to remember it.',
          'The deposit is held on the card, charged for tolls, fines or damage, and the rest is released. Every movement of money is a balanced double entry, and a trigger checks the balance.',
        ],
      },
      proof:
        '30 identical requests for one car arrive together. One becomes a booking, 29 are refused politely.',
      facts: [
        { value: '2 h', text: 'for cleaning between two rentals, built into the constraint' },
        {
          value: '+18%',
          text: 'is what the price assistant suggests for the week of GITEX in the demo, and it says why',
        },
        {
          value: '4',
          text: 'digits of the licence number are stored; the picture never leaves the memory',
        },
      ],
      layers: [
        { name: 'Browser', text: 'Next.js for customers, rental companies and admins' },
        { name: 'API', text: 'FastAPI with pure rules for prices, cancellation and deposits' },
        {
          name: 'Checks',
          text: 'Claude reads licences and damage photos, and a person has the last word',
        },
        { name: 'Money', text: 'Stripe holds in test mode, and a double-entry ledger' },
        {
          name: 'PostgreSQL',
          text: 'The exclusion constraint, the ledger trigger and the job queue',
        },
      ],
      pictures: [
        'The entrance at night',
        'The fleet on one timeline',
        'Demand for the next weeks, and what to charge',
        'The licence is read and checked against the rules',
      ],
    },
    ar: {
      line: 'تأجير سيارات بلا حجز مزدوج',
      pitch:
        'تعرض شركات التأجير أساطيلها ويبحث العملاء بالمكان والتاريخ ثم يدفعون ويتسلمون. يقرأ Claude رخصة القيادة ويقارن الصور قبل الرحلة وبعدها.',
      form: 'مبنى منخفض بمنحدر لولبي، فالسيارات تحتاج إلى الصعود.',
      hard: {
        title: 'سيارة واحدة وثلاثون طلباً',
        text: [
          'ترفض قاعدة البيانات نفسها تأجيرين متداخلين للسيارة الواحدة، مع ساعتين للتنظيف بينهما. ولا تحتاج الشيفرة إلى تذكّر ذلك.',
          'يُحجز التأمين على البطاقة وتُخصم منه رسوم سالك والمخالفات والأضرار ثم يُفرج عن الباقي. وكل حركة مال قيد مزدوج متوازن يفحصه مشغّل في قاعدة البيانات.',
        ],
      },
      proof: 'يصل 30 طلباً متطابقاً لسيارة واحدة معاً. يصبح واحد منها حجزاً ويُرفض 29 بلطف.',
      facts: [
        { value: 'ساعتان', text: 'للتنظيف بين تأجيرين، وهما جزء من القيد نفسه' },
        {
          value: '+18%',
          text: 'ما يقترحه مساعد الأسعار لأسبوع جيتكس في النسخة التجريبية، مع السبب',
        },
        { value: '4', text: 'أرقام فقط تُحفظ من رقم الرخصة، ولا تغادر الصورة الذاكرة' },
      ],
      layers: [
        { name: 'المتصفح', text: 'Next.js للعملاء وشركات التأجير والإدارة' },
        { name: 'الخادم', text: 'FastAPI وقواعد صافية للأسعار والإلغاء والتأمين' },
        { name: 'الفحص', text: 'يقرأ Claude الرخص وصور الأضرار، والكلمة الأخيرة لإنسان' },
        { name: 'المال', text: 'حجز مبالغ عبر Stripe في وضع الاختبار ودفتر بقيد مزدوج' },
        { name: 'PostgreSQL', text: 'قيد منع التداخل ومشغّل الدفتر وطابور المهام' },
      ],
      pictures: [
        'المدخل ليلاً',
        'الأسطول على خط زمني واحد',
        'الطلب في الأسابيع القادمة والسعر المناسب',
        'تُقرأ الرخصة وتُفحص بالقواعد',
      ],
    },
  },

  safha: {
    name: 'Safha',
    short: 'Safha',
    arabic: 'صفحة',
    repos: {
      api: `${github}/bilingual-website-builder-be`,
      web: `${github}/bilingual-website-builder-fe`,
    },
    pictures: ['side-by-side', 'editor', 'published-ar', 'versions'],
    proof: [{ lit: 1, of: 20 }],
    en: {
      line: 'Websites in Arabic and English, side by side',
      pitch:
        'A small business builds its site from blocks, writes both languages next to each other and publishes with one click. Every version is kept and can be brought back.',
      form: 'Two halves of one house: the same page in two languages.',
      hard: {
        title: 'Two people on the same page',
        text: [
          'Every save names the version that it started from. If somebody else was faster, the editor says so and shows both texts, instead of quietly overwriting one of them.',
          'Publishing writes a version that never changes again. Going back is one click, because the old page is still there.',
        ],
      },
      proof:
        '20 saves of one page arrive at the same moment. One is stored, 19 editors are told about the conflict.',
      facts: [
        { value: '1', text: 'new version when “Publish” is pressed 20 times at once' },
        {
          value: '2',
          text: 'directions out of one block: the layout turns around with the language',
        },
        {
          value: '63',
          text: 'test cases for the API, some of them with inputs that a machine invents',
        },
      ],
      layers: [
        { name: 'Browser', text: 'A drag-and-drop editor and the published sites, both Next.js' },
        { name: 'API', text: 'FastAPI with autosave that notices conflicts' },
        { name: 'Translation', text: 'Claude, with the words the customer wants to see used' },
        { name: 'Live', text: 'WebSocket rooms show who is on the page' },
        { name: 'PostgreSQL', text: 'Versions that are written once and never changed' },
      ],
      pictures: [
        'Both languages next to each other',
        'The editor with its blocks',
        'A published site in Arabic',
        'Every version, with the way back',
      ],
    },
    ar: {
      line: 'مواقع بالعربية والإنجليزية جنباً إلى جنب',
      pitch:
        'يبني صاحب العمل الصغير موقعه من كتل ويكتب اللغتين متجاورتين وينشر بنقرة واحدة. وتبقى كل نسخة محفوظة ويمكن الرجوع إليها.',
      form: 'نصفان لبيت واحد: الصفحة نفسها بلغتين.',
      hard: {
        title: 'شخصان على الصفحة نفسها',
        text: [
          'تذكر كل عملية حفظ النسخة التي بدأت منها. فإن سبقك أحد أخبرك المحرر وعرض النصين، بدلاً من محو أحدهما بصمت.',
          'النشر يكتب نسخة لا تتغير بعدها أبداً. والرجوع نقرة واحدة لأن الصفحة القديمة ما زالت موجودة.',
        ],
      },
      proof: 'تصل 20 عملية حفظ لصفحة واحدة في اللحظة نفسها. تُخزَّن واحدة ويُبلَّغ 19 محرراً بالتعارض.',
      facts: [
        { value: '1', text: 'نسخة جديدة واحدة عند الضغط على «نشر» 20 مرة معاً' },
        { value: '2', text: 'اتجاهان من كتلة واحدة: ينقلب التخطيط مع اللغة' },
        { value: '63', text: 'حالة اختبار للخادم، بعضها بمدخلات تبتكرها الآلة' },
      ],
      layers: [
        { name: 'المتصفح', text: 'محرر بالسحب والإفلات والمواقع المنشورة، وكلاهما Next.js' },
        { name: 'الخادم', text: 'FastAPI مع حفظ تلقائي ينتبه إلى التعارض' },
        { name: 'الترجمة', text: 'Claude بالمفردات التي يريدها العميل' },
        { name: 'المباشر', text: 'غرف WebSocket تُظهر من يعمل على الصفحة' },
        { name: 'PostgreSQL', text: 'نسخ تُكتب مرة ولا تتغير' },
      ],
      pictures: [
        'اللغتان متجاورتان',
        'المحرر وكتله',
        'موقع منشور بالعربية',
        'كل النسخ مع طريق الرجوع',
      ],
    },
  },

  hyperseo: {
    name: 'HyperSEO',
    short: 'HyperSEO',
    arabic: 'هايبر',
    repos: {
      api: `${github}/HyperSEO-Programmatic-SEO-Engine-with-Automated-Indexing-Content-Decay-Audits-be`,
      web: `${github}/HyperSEO-Programmatic-SEO-Engine-with-Automated-Indexing-Content-Decay-Audits-fe`,
    },
    pictures: ['overview', 'decay', 'links', 'published-ar'],
    proof: [
      {
        lit: 31,
        of: 100,
        value: '31%',
        en: 'looking at the page alone',
        ar: 'بالنظر إلى الصفحة وحدها',
      },
      {
        lit: 98,
        of: 100,
        value: '98%',
        en: 'comparing it with its neighbours',
        ar: 'بمقارنتها بجاراتها',
      },
    ],
    en: {
      line: 'Thousands of landing pages, each worth reading',
      pitch:
        'Data about places and services goes in, pages in English and Arabic come out. Thin or repeated pages are held back, the rest goes to the search engines, and the engine notices when a page begins to lose visitors.',
      form: 'Steps that get finer towards the top: 112 rows of data become 288 pages.',
      hard: {
        title: 'One page loses, or the whole market?',
        text: [
          'When the whole market is quiet in summer, every page drops and none is to blame. So the detector compares a page with its neighbours first, and says since when and why it lost.',
          'It was graded on 20 simulated sites with 480 problems planted in them. It is careful: it misses a quarter of them, mostly small ones, so that people can trust the alarms it does give.',
        ],
      },
      proof: 'Of 100 alarms, so many were right:',
      facts: [
        { value: '11,676', text: 'pages from 5,000 rows in 44 seconds, on a laptop' },
        {
          value: '500',
          text: 'addresses sent when 20 requests ask for the same 500 at once, and not 10,000',
        },
        {
          value: '0',
          text: 'pages written by AI one by one: it helps with templates, the data makes pages different',
        },
      ],
      layers: [
        { name: 'Browser', text: 'Next.js for the dashboard and for the published pages' },
        { name: 'API', text: 'FastAPI, progress over WebSockets' },
        { name: 'Engine', text: 'Templates, quality gates and links between pages' },
        {
          name: 'Monitoring',
          text: 'IndexNow and Search Console, or a simulator that is marked as one',
        },
        { name: 'PostgreSQL', text: 'Job queue, revisions and daily search data' },
      ],
      pictures: [
        'A whole site at a glance',
        'A page that loses visitors: since when, and why',
        'How the pages link to each other',
        'A published page in Arabic',
      ],
    },
    ar: {
      line: 'آلاف الصفحات، وكل واحدة تستحق القراءة',
      pitch:
        'تدخل بيانات عن الأماكن والخدمات فتخرج صفحات بالعربية والإنجليزية. تُحجز الصفحات الضعيفة أو المكررة ويذهب الباقي إلى محركات البحث، وينتبه المحرك حين تبدأ صفحة بفقدان زوارها.',
      form: 'درجات تدقّ كلما ارتفعت: 112 صفاً من البيانات تصبح 288 صفحة.',
      hard: {
        title: 'صفحة تخسر أم السوق كله؟',
        text: [
          'حين يهدأ السوق كله في الصيف تتراجع كل الصفحات ولا ذنب لواحدة منها. لذلك يقارن الكاشف الصفحة بجاراتها أولاً، ثم يقول منذ متى خسرت ولماذا.',
          'اختُبر على 20 موقعاً محاكى زُرعت فيها 480 مشكلة. وهو حذر: يفوته ربعها، وأغلبها صغير، ليثق الناس بالتنبيهات التي يطلقها.',
        ],
      },
      proof: 'من كل 100 تنبيه كان هذا العدد صحيحاً:',
      facts: [
        { value: '11,676', text: 'صفحة من 5,000 صف في 44 ثانية على حاسوب محمول' },
        {
          value: '500',
          text: 'عنوان يُرسل حين يطلب 20 طلباً العناوين الخمسمئة نفسها معاً، لا 10,000',
        },
        {
          value: '0',
          text: 'صفحات يكتبها الذكاء الاصطناعي واحدة واحدة: يساعد في القوالب، والبيانات تصنع الفرق',
        },
      ],
      layers: [
        { name: 'المتصفح', text: 'Next.js للوحة التحكم وللصفحات المنشورة' },
        { name: 'الخادم', text: 'FastAPI والتقدم عبر WebSocket' },
        { name: 'المحرك', text: 'قوالب وبوابات جودة وروابط بين الصفحات' },
        { name: 'المراقبة', text: 'IndexNow وSearch Console، أو محاكٍ يُعلَن أنه محاكٍ' },
        { name: 'PostgreSQL', text: 'طابور المهام والمراجعات وبيانات البحث اليومية' },
      ],
      pictures: [
        'موقع كامل في نظرة',
        'صفحة تخسر زوارها: منذ متى ولماذا',
        'كيف تترابط الصفحات',
        'صفحة منشورة بالعربية',
      ],
    },
  },

  radar: {
    name: 'CompetitorRadar',
    short: 'Radar',
    arabic: 'رادار',
    repos: {
      api: `${github}/CompetitorRadar-Autonomous-Ad-Intelligence-Creative-Reverse-Engineering-Engine--be`,
      web: `${github}/CompetitorRadar-Autonomous-Ad-Intelligence-Creative-Reverse-Engineering-Engine--fe`,
    },
    pictures: ['overview', 'longevity', 'explorer', 'brief-ar'],
    proof: [
      {
        lit: 7,
        of: 20,
        value: '7.4',
        en: 'days: ads that sell by price',
        ar: 'أيام: إعلانات تبيع بالسعر',
      },
      {
        lit: 20,
        of: 20,
        value: '20.1',
        en: 'days: ads that sell by design',
        ar: 'يوماً: إعلانات تبيع بالتصميم',
      },
    ],
    en: {
      line: 'What competitors advertise, and what works for them',
      pitch:
        'It takes ads apart into hook, offer, tone and picture, follows how long each one runs, and writes a weekly brief in English and Arabic in which every claim links to the ads behind it.',
      form: 'A plain shaft with a dish on top that never stops turning.',
      hard: {
        title: 'An ad that still runs has no end date',
        text: [
          'A simple average leaves out the ads that are still running, and those are the best ones. Survival curves, known from medicine, count them correctly. They are written from scratch here and tested against published values.',
          'The data comes from the official ad library, from files or from a simulator that is marked as one. Nothing is scraped.',
        ],
      },
      proof: 'In the simulated market, half of the ads were gone after so many days:',
      facts: [
        { value: '597', text: 'ads of five invented furniture brands in the demo market' },
        { value: '94%', text: 'of the code of the API is run by its tests' },
        { value: '1', text: 'alert for one event, also when several workers notice it together' },
      ],
      layers: [
        { name: 'Browser', text: 'Next.js: explorer, timeline, boards and the brief' },
        { name: 'API', text: 'FastAPI with progress that can be watched live' },
        {
          name: 'Reading',
          text: 'Claude or a set of rules takes each ad apart, picture hashes find its variants',
        },
        {
          name: 'Statistics',
          text: 'Survival curves, sudden launches and gaps in the market, in NumPy',
        },
        { name: 'PostgreSQL', text: 'Every version of every ad, and the job queue' },
      ],
      pictures: [
        'The market this week',
        'How long ads live, and what makes them last',
        'All ads, with filters for every part',
        'The weekly brief in Arabic',
      ],
    },
    ar: {
      line: 'ما يعلنه المنافسون وما ينجح لهم',
      pitch:
        'يفكك الإعلانات إلى الجذب والعرض والنبرة والصورة، ويتابع مدة عرض كل إعلان، ويكتب موجزاً أسبوعياً بالعربية والإنجليزية يرتبط فيه كل قول بالإعلانات التي يستند إليها.',
      form: 'برج بسيط يعلوه طبق لا يتوقف عن الدوران.',
      hard: {
        title: 'إعلان ما زال يُعرض لا تاريخ لنهايته',
        text: [
          'يستبعد المتوسط البسيط الإعلانات التي ما زالت تُعرض، وهي أفضلها. أما منحنيات البقاء المعروفة في الطب فتحسبها حساباً صحيحاً. كُتبت هنا من الصفر واختُبرت بقيم منشورة.',
          'تأتي البيانات من مكتبة الإعلانات الرسمية أو من ملفات أو من محاكٍ يُعلَن أنه محاكٍ. ولا يُسحب شيء من المواقع خلسة.',
        ],
      },
      proof: 'في السوق المحاكى اختفى نصف الإعلانات بعد هذا العدد من الأيام:',
      facts: [
        { value: '597', text: 'إعلاناً لخمس علامات أثاث مُتخيَّلة في السوق التجريبي' },
        { value: '94%', text: 'من شيفرة الخادم تمرّ عليها اختباراته' },
        { value: '1', text: 'تنبيه واحد للحدث الواحد حتى إن لاحظته عدة عمليات معاً' },
      ],
      layers: [
        { name: 'المتصفح', text: 'Next.js: المستكشف والخط الزمني واللوحات والموجز' },
        { name: 'الخادم', text: 'FastAPI مع تقدم يُشاهَد مباشرة' },
        { name: 'القراءة', text: 'يفكك Claude أو مجموعة قواعد كل إعلان، وتجد بصمات الصور نسخه' },
        { name: 'الإحصاء', text: 'منحنيات بقاء وإطلاقات مفاجئة وفجوات في السوق بـNumPy' },
        { name: 'PostgreSQL', text: 'كل نسخة من كل إعلان وطابور المهام' },
      ],
      pictures: [
        'السوق هذا الأسبوع',
        'كم تعيش الإعلانات وما الذي يطيل عمرها',
        'كل الإعلانات مع مرشّح لكل جزء',
        'الموجز الأسبوعي بالعربية',
      ],
    },
  },

  nisba: {
    name: 'Nisba',
    short: 'Nisba',
    arabic: 'نسبة',
    repos: {
      api: `${github}/Multi-Touch-Attribution-MTA-Real-Time-ROAS-Engine-be`,
      web: `${github}/Multi-Touch-Attribution-MTA-Real-Time-ROAS-Engine-fe`,
    },
    pictures: ['live', 'budget', 'experiment', 'live-ar'],
    proof: [
      {
        lit: 63,
        of: 100,
        value: '63%',
        en: 'best of eight click models',
        ar: 'أفضل ثمانية نماذج نقرات',
      },
      {
        lit: 73,
        of: 100,
        value: '73%',
        en: 'corrected by experiments',
        ar: 'بعد التصحيح بالتجارب',
      },
    ],
    en: {
      line: 'Which ads really bring orders',
      pitch:
        'Every ad platform claims the same sale. Nisba connects the visits of one customer, splits each order over them, and runs an experiment where clicks cannot give the answer.',
      form: 'Three parts that make up one whole. The name means share.',
      hard: {
        title: 'Eight clever models, wrong together',
        text: [
          'In a simulated shop the truth is known, so every model can be graded. Nobody clicks on a video ad and buys at once, and so all eight gave it almost nothing. A better formula did not help, because the clicks do not hold the answer.',
          'Switching a channel off in some regions and comparing them with the others did. The budget plan made from clicks promised 3,221 dirhams more a day and really lost 1,699. The corrected one really brought 341.',
        ],
      },
      proof: 'Of every 100 dirhams, so many were given to the channel that had earned them:',
      facts: [
        {
          value: '+341',
          text: 'dirhams a day from the corrected budget plan, where the others lost money',
        },
        {
          value: '1 fils',
          text: 'is never lost: the parts of a split order always add up to the order',
        },
        { value: '1 s', text: 'or about that, until an order shows up on the dashboard' },
      ],
      layers: [
        {
          name: 'Shop and browser',
          text: 'A small script in the shop, signed orders, and a live dashboard in Next.js',
        },
        { name: 'API', text: 'FastAPI, with limits for bots and for consent' },
        {
          name: 'Models',
          text: 'Markov chains, Shapley values and experiments by region, in NumPy',
        },
        { name: 'Live', text: 'Every order travels over a WebSocket' },
        { name: 'PostgreSQL', text: 'Visits, orders and the connections between devices' },
      ],
      pictures: [
        'Orders while they happen, split over the ads before them',
        'A budget plan, and what it would really bring',
        'An experiment by region',
        'The live view in Arabic',
      ],
    },
    ar: {
      line: 'أي الإعلانات تجلب الطلبات فعلاً',
      pitch:
        'تدّعي كل منصة إعلانية البيع نفسه. تربط نسبة زيارات العميل الواحد وتوزع كل طلب عليها، وتُجري تجربة حيث لا تكفي النقرات للجواب.',
      form: 'ثلاثة أجزاء تصنع كلاً واحداً، كما يقول اسمها.',
      hard: {
        title: 'ثمانية نماذج ذكية، مخطئة معاً',
        text: [
          'في متجر محاكى تكون الحقيقة معروفة فيمكن تقييم كل نموذج. لا أحد ينقر إعلان فيديو ويشتري فوراً، فلم تعطه النماذج الثمانية شيئاً يُذكر. ولم تنفع معادلة أفضل لأن الجواب ليس في النقرات.',
          'الذي نفع هو إيقاف قناة في بعض المناطق ومقارنتها بغيرها. وعدت خطة الميزانية المبنية على النقرات بزيادة 3,221 درهماً في اليوم وخسرت فعلاً 1,699. أما المصحَّحة فجلبت فعلاً 341.',
        ],
      },
      proof: 'من كل 100 درهم ذهب هذا العدد إلى القناة التي كسبته فعلاً:',
      facts: [
        { value: '+341', text: 'درهماً في اليوم من الخطة المصحَّحة، حيث خسرت الخطط الأخرى' },
        { value: 'فلس', text: 'واحد لا يضيع: مجموع أجزاء الطلب يساوي الطلب دائماً' },
        { value: 'ثانية', text: 'تقريباً حتى يظهر الطلب على اللوحة' },
      ],
      layers: [
        {
          name: 'المتجر والمتصفح',
          text: 'برنامج صغير في المتجر وطلبات موقَّعة ولوحة مباشرة بـNext.js',
        },
        { name: 'الخادم', text: 'FastAPI مع حدود للروبوتات والموافقة' },
        { name: 'النماذج', text: 'سلاسل ماركوف وقيم شابلي وتجارب حسب المناطق بـNumPy' },
        { name: 'المباشر', text: 'ينتقل كل طلب عبر WebSocket' },
        { name: 'PostgreSQL', text: 'الزيارات والطلبات والروابط بين الأجهزة' },
      ],
      pictures: [
        'الطلبات لحظة حدوثها موزعة على الإعلانات قبلها',
        'خطة ميزانية وما ستجلبه فعلاً',
        'تجربة حسب المناطق',
        'العرض المباشر بالعربية',
      ],
    },
  },

  kashif: {
    name: 'Kashif',
    short: 'Kashif',
    arabic: 'كاشف',
    repos: {
      api: `${github}/Autonomous-Cyber-Threat-Secret-Leak-Detection-Engine-be`,
      web: `${github}/Autonomous-Cyber-Threat-Secret-Leak-Detection-Engine-fe`,
    },
    pictures: ['live', 'case', 'accuracy', 'result'],
    proof: [
      { lit: 11, of: 100, value: '11%', en: 'a list of patterns', ar: 'قائمة أنماط' },
      { lit: 93, of: 100, value: '93%', en: 'Kashif', ar: 'كاشف' },
    ],
    en: {
      line: 'Finds a leaked key before a thief uses it',
      pitch:
        'It reads code for leaked secrets, watches who uses the keys of a company, works out what a thief could reach, and replaces a key without stopping the service.',
      form: 'Dark glass and a searchlight. The name means the one who uncovers.',
      hard: {
        title: 'Being right instead of loud',
        text: [
          'A list of patterns finds most leaked keys, together with 431 strings that only look like one. Kashif weighs the shape, the place and the words around it, and reports 5 wrong ones.',
          'Then it compares what is cheaper: to switch the key off now, to replace it without a gap, or to wait for a quiet hour. All of this is measured in a simulated company, where the truth is known.',
        ],
      },
      proof: 'Of 100 reported keys, so many were real:',
      facts: [
        { value: '2.1 h', text: 'a leaked key stays valid, instead of 26 days before' },
        { value: '8 of 8', text: 'thefts noticed while it watched' },
        { value: '0.3', text: 'false alarms a month; the usual rule gives 26' },
      ],
      layers: [
        { name: 'Browser', text: 'Next.js: the live view, every case and every decision' },
        { name: 'API', text: 'FastAPI that acts alone only within the limits people set' },
        {
          name: 'Reading',
          text: 'A model for secrets of more than 30 providers, also in deleted code',
        },
        {
          name: 'Deciding',
          text: 'Evidence for a thief, the doors a key opens, and the cost of each way out',
        },
        {
          name: 'PostgreSQL',
          text: 'Every decision in a chain of hashes that shows a later change',
        },
      ],
      pictures: [
        'Who uses which key, live',
        'One case, with the sum behind the decision',
        'Kashif grades itself against the truth',
        'Paste code and see what it finds',
      ],
    },
    ar: {
      line: 'يجد المفتاح المسرَّب قبل أن يستخدمه لص',
      pitch:
        'يقرأ الشيفرة بحثاً عن الأسرار المسرَّبة ويراقب من يستخدم مفاتيح الشركة ويحسب ما يمكن للص أن يبلغه، ثم يستبدل المفتاح دون إيقاف الخدمة.',
      form: 'زجاج داكن وضوء كاشف، كما يقول اسمه.',
      hard: {
        title: 'أن يصيب لا أن يُكثر الإنذار',
        text: [
          'تجد قائمة الأنماط معظم المفاتيح المسرَّبة ومعها 431 نصاً يشبه المفتاح فقط. أما كاشف فيزن الشكل والمكان والكلمات المحيطة ويخطئ في 5 بلاغات.',
          'ثم يقارن أيها أقل كلفة: إيقاف المفتاح الآن أو استبداله بلا انقطاع أو انتظار ساعة هادئة. وقيس كل ذلك في شركة محاكاة حقيقتها معروفة.',
        ],
      },
      proof: 'من كل 100 مفتاح أُبلغ عنه كان هذا العدد حقيقياً:',
      facts: [
        { value: '2.1 ساعة', text: 'يبقى المفتاح المسرَّب صالحاً، بدلاً من 26 يوماً من قبل' },
        { value: '8 من 8', text: 'سرقات لاحظها أثناء مراقبته' },
        { value: '0.3', text: 'إنذار كاذب في الشهر، والقاعدة المعتادة تعطي 26' },
      ],
      layers: [
        { name: 'المتصفح', text: 'Next.js: العرض المباشر وكل قضية وكل قرار' },
        { name: 'الخادم', text: 'FastAPI لا يتصرف وحده إلا ضمن حدود يضعها الناس' },
        { name: 'القراءة', text: 'نموذج لأسرار أكثر من 30 مزوّداً، حتى في الشيفرة المحذوفة' },
        { name: 'القرار', text: 'أدلة على وجود لص والأبواب التي يفتحها المفتاح وكلفة كل مخرج' },
        { name: 'PostgreSQL', text: 'كل قرار في سلسلة بصمات تكشف أي تغيير لاحق' },
      ],
      pictures: [
        'من يستخدم أي مفتاح، مباشرة',
        'قضية واحدة مع الحساب وراء القرار',
        'كاشف يقيّم نفسه أمام الحقيقة',
        'الصق شيفرة وانظر ماذا يجد',
      ],
    },
  },

  qanat: {
    name: 'Qanat',
    short: 'Qanat',
    arabic: 'قناة',
    repos: {
      api: `${github}/Peer-to-Peer-Encrypted-Asset-Transfer-Sync-BE`,
      web: `${github}/Peer-to-Peer-Encrypted-Asset-Transfer-Sync-FE`,
    },
    pictures: ['home', 'conflict', 'server', 'history-ar'],
    proof: [{ lit: 3, of: 21 }],
    en: {
      line: 'Files go straight from device to device',
      pitch:
        'Two browsers meet through a code of one number and three words, and the file travels sealed from one to the other. Shared folders stay in step, and the server in between can read nothing.',
      form: 'Two towers and a bridge, with nobody in between.',
      hard: {
        title: 'Move only what is new',
        text: [
          'A file is cut where its own content says so. A change in one place then leaves the other pieces as they were, and they do not have to travel again.',
          'The protocol exists twice, in Python and in TypeScript, and both are tested against the same published values. Nobody has audited it, and the project says so.',
        ],
      },
      proof:
        'A picture of 21 pieces was changed. 3 pieces travel, 18 are already there: 173 KB instead of 1.6 MB.',
      facts: [
        { value: '173 KB', text: 'for a changed picture of 1.6 MB' },
        {
          value: '8',
          text: 'attacks are tried in the lab of the website, and each one is stopped',
        },
        {
          value: '2',
          text: 'versions stay when two people change the same file, until somebody decides',
        },
      ],
      layers: [
        { name: 'Devices', text: 'Browser or terminal. Private keys never leave them' },
        {
          name: 'The way',
          text: 'WebRTC from device to device, or a relay that carries sealed bytes',
        },
        { name: 'API', text: 'FastAPI: rooms, sealed folders and the list of devices' },
        {
          name: 'Key log',
          text: 'A public list of device keys that can only grow, checked by every browser',
        },
        { name: 'PostgreSQL', text: 'Sealed pieces, without names' },
      ],
      pictures: [
        'A code, and two devices find each other',
        'Two people changed the same file',
        'What the server knows, and what it cannot know',
        'The history of a folder in Arabic',
      ],
    },
    ar: {
      line: 'ملفات تنتقل مباشرة من جهاز إلى جهاز',
      pitch:
        'يلتقي متصفحان برمز من رقم وثلاث كلمات وينتقل الملف مختوماً من أحدهما إلى الآخر. وتبقى المجلدات المشتركة متطابقة، ولا يستطيع الخادم بينهما قراءة شيء.',
      form: 'برجان وجسر، ولا أحد بينهما.',
      hard: {
        title: 'انقل الجديد فقط',
        text: [
          'يُقطع الملف حيث يقول محتواه نفسه. فالتغيير في موضع يترك القطع الأخرى كما كانت، ولا تحتاج إلى السفر من جديد.',
          'كُتب البروتوكول مرتين، بـPython وبـTypeScript، ويُختبر الاثنان بالقيم المنشورة نفسها. لم يدققه أحد بعد، والمشروع يقول ذلك صراحة.',
        ],
      },
      proof:
        'تغيّرت صورة من 21 قطعة. تنتقل 3 قطع فقط لأن 18 موجودة أصلاً: 173 كيلوبايت بدلاً من 1.6 ميغابايت.',
      facts: [
        { value: '173 KB', text: 'لصورة متغيّرة حجمها 1.6 ميغابايت' },
        { value: '8', text: 'هجمات تُجرَّب في مختبر الموقع ويُوقف كل منها' },
        { value: '2', text: 'نسختان تبقيان إن غيّر شخصان الملف نفسه، حتى يقرر أحد' },
      ],
      layers: [
        { name: 'الأجهزة', text: 'متصفح أو طرفية، ولا تغادرها المفاتيح الخاصة' },
        { name: 'الطريق', text: 'WebRTC من جهاز إلى جهاز، أو مُرحِّل يحمل بيانات مختومة' },
        { name: 'الخادم', text: 'FastAPI: غرف ومجلدات مختومة وقائمة الأجهزة' },
        { name: 'سجل المفاتيح', text: 'قائمة عامة بمفاتيح الأجهزة لا تُنقص، يفحصها كل متصفح' },
        { name: 'PostgreSQL', text: 'قطع مختومة بلا أسماء' },
      ],
      pictures: [
        'رمز واحد فيلتقي الجهازان',
        'شخصان غيّرا الملف نفسه',
        'ما يعرفه الخادم وما لا يمكنه معرفته',
        'تاريخ مجلد بالعربية',
      ],
    },
  },
  mizan: {
    name: 'Mizan',
    short: 'Mizan',
    arabic: 'ميزان',
    repos: {
      api: `${github}/End-to-End-Business-System_BE`,
      web: `${github}/End-to-End-Business-System_FE`,
    },
    pictures: ['invoice', 'bill', 'vat', 'invoice-ar'],
    proof: [{ lit: 10, of: 40 }],
    en: {
      line: 'A whole company in one ledger that never tips',
      pitch:
        'Quotations, deliveries, purchases, stock, salaries and the VAT return of a trading company in the UAE, in one program. Every document posts itself to the ledger, and the database refuses whatever would tip the scales.',
      form: 'A solid trading house under a pair of scales, which is what the name means.',
      hard: {
        title: 'Rules that nobody can forget',
        text: [
          'Two orders take the same last piece, an average cost loses a fils, somebody corrects an old entry. A check in the program is not enough, because the next program forgets it. So these rules live in the database.',
          'While somebody types an invoice, the page shows which accounts will move. For that the real posting runs and is taken back, so the preview and the result cannot disagree.',
        ],
      },
      proof:
        '40 people confirm an order for the last 10 pieces at the same moment. 10 are confirmed, and 30 are told how many are free.',
      facts: [
        { value: '0', text: 'gaps in the numbers, although every third entry of the test fails' },
        {
          value: '900',
          text: 'random actions, and documents and ledger still agree to the fils',
        },
        { value: '32 s', text: 'to do six months of business again: 2,130 documents' },
      ],
      layers: [
        {
          name: 'Browser',
          text: 'Angular: documents, reports, and scales that show what is missing',
        },
        {
          name: 'API',
          text: 'Java and Spring Boot: 11 modules, and a test that guards their borders',
        },
        {
          name: 'Posting',
          text: 'Every document becomes an entry with two equal sides. A correction is a reversal',
        },
        {
          name: 'E-invoice',
          text: 'UBL in the style of PINT AE, with a list of what a receiver would miss',
        },
        {
          name: 'PostgreSQL',
          text: 'Triggers that refuse unequal entries, changed history and stock below zero',
        },
      ],
      pictures: [
        'An invoice, the way it came and what it posted',
        'A bill that does not fit is held',
        'The VAT return',
        'The same invoice in Arabic',
      ],
    },
    ar: {
      line: 'شركة كاملة في دفتر واحد لا يميل',
      pitch:
        'عروض الأسعار والتسليم والمشتريات والمخزون والرواتب وإقرار ضريبة القيمة المضافة لشركة تجارية في الإمارات، في برنامج واحد. كل مستند يرحّل نفسه إلى الدفتر، وقاعدة البيانات ترفض ما يُميل الكفّتين.',
      form: 'دار تجارة متينة فوقها ميزان، وهو معنى الاسم.',
      hard: {
        title: 'قواعد لا ينساها أحد',
        text: [
          'طلبان يأخذان القطعة الأخيرة نفسها، ومتوسط كلفة يضيّع فلساً، وشخص يصحّح قيداً قديماً. لا يكفي فحص داخل البرنامج لأن البرنامج التالي ينساه، ولذلك تسكن هذه القواعد في قاعدة البيانات.',
          'وبينما يكتب أحدهم فاتورة تعرض الصفحة الحسابات التي ستتحرك. ولأجل ذلك يُنفَّذ الترحيل الحقيقي ثم يُتراجع عنه، فلا يمكن أن تختلف المعاينة عن النتيجة.',
        ],
      },
      proof: 'أكد 40 شخصاً في اللحظة نفسها طلباً على آخر 10 قطع. تأكد 10 منها، وعرف 30 كم بقي متاحاً.',
      facts: [
        { value: '0', text: 'فجوات في الأرقام، مع أن ثلث قيود الاختبار يفشل' },
        { value: '900', text: 'عملية عشوائية، وما زالت المستندات والدفتر متطابقة حتى الفلس' },
        { value: '32 ثانية', text: 'لإعادة ستة أشهر من العمل: 2,130 مستنداً' },
      ],
      layers: [
        { name: 'المتصفح', text: 'Angular: المستندات والتقارير، وميزان يُظهر ما ينقص' },
        { name: 'الخادم', text: 'Java وSpring Boot: 11 وحدة، واختبار يحرس حدودها' },
        { name: 'الترحيل', text: 'كل مستند يصبح قيداً بطرفين متساويين، والتصحيح قيد عكسي' },
        {
          name: 'الفاتورة الإلكترونية',
          text: 'UBL على نمط PINT AE، مع قائمة بما قد يفتقده المستلم',
        },
        {
          name: 'PostgreSQL',
          text: 'مشغّلات ترفض القيود غير المتساوية وتغيير الماضي والمخزون السالب',
        },
      ],
      pictures: [
        'فاتورة: كيف نشأت وماذا رحّلت',
        'فاتورة مورّد لا تطابق فتُعلَّق',
        'إقرار ضريبة القيمة المضافة',
        'الفاتورة نفسها بالعربية',
      ],
    },
  },
  majlis: {
    name: 'Majlis',
    short: 'Majlis',
    arabic: 'مجلس',
    repos: {
      api: `${github}/Real-Time-Chat-App_Backend`,
      web: `${github}/Real-Time-Chat-App_frontend`,
    },
    pictures: ['joined', 'cut', 'voice', 'search'],
    proof: [{ lit: 40, of: 40 }],
    en: {
      line: 'Team chat that loses no message',
      pitch:
        'Channels, threads, files and voice for teams on bad connections. A message that the server accepted is never lost, never doubled, and stands in the same place for everybody.',
      form: 'A low house with a tent on the roof. A majlis is the room where people sit together and talk.',
      hard: {
        title: 'Did it arrive?',
        text: [
          'A phone in a lift sends a message, and the connection dies. If it sends again, the message may be there twice. If it does not, the message may be lost.',
          'So each message gets its id on the phone and its number in the database, without holes. The phone keeps what it wrote until it sees it in the log, and whoever notices a hole asks for what is missing.',
        ],
      },
      proof:
        '40 people wrote 1,600 messages over two servers, and the line was cut 288 times. All 40 ended with the same messages, each once, in the same order.',
      facts: [
        { value: '0', text: 'messages lost, doubled or out of order' },
        { value: '10,000', text: 'deliveries per second to 1,000 people, all on one laptop' },
        { value: '16 ms', text: 'until half of them have arrived' },
      ],
      layers: [
        { name: 'Browser', text: 'React: works without a connection and sends when it is back' },
        {
          name: 'Server',
          text: 'Rust and axum: a socket for everybody, with a queue that has a limit',
        },
        {
          name: 'Log',
          text: 'Every channel is a list that only grows. Edits and reactions are entries too',
        },
        { name: 'Push', text: 'Wakes a closed app for what is meant for its person' },
        { name: 'PostgreSQL', text: 'Gives out the numbers and tells the other servers' },
      ],
      pictures: [
        'One of the two had no connection, and is back',
        'The line is cut, and writing goes on',
        'A voice message keeps its shape',
        'Search that finds words the way people type them',
      ],
    },
    ar: {
      line: 'دردشة فرق لا تضيع فيها رسالة',
      pitch:
        'قنوات ونقاشات وملفات وصوت لفرق اتصالها ضعيف. الرسالة التي قبلها الخادم لا تضيع ولا تتكرر، وتقف في المكان نفسه عند الجميع.',
      form: 'بيت منخفض على سطحه خيمة. فالمجلس هو الغرفة التي يجلس فيها الناس ويتحدثون.',
      hard: {
        title: 'هل وصلت؟',
        text: [
          'هاتف في مصعد يرسل رسالة ثم ينقطع الاتصال. إن أرسل ثانية فقد تظهر الرسالة مرتين، وإن لم يرسل فقد تضيع.',
          'لذلك تأخذ كل رسالة هويتها على الهاتف ورقمها في قاعدة البيانات بلا فجوات. ويحتفظ الهاتف بما كتبه حتى يراه في السجل، ومن يلاحظ فجوة يطلب ما ينقصه.',
        ],
      },
      proof:
        'كتب 40 شخصاً 1,600 رسالة عبر خادمين وانقطع الخط 288 مرة. وانتهى الأربعون إلى الرسائل نفسها، كل منها مرة واحدة وبالترتيب نفسه.',
      facts: [
        { value: '0', text: 'رسائل ضاعت أو تكررت أو اختل ترتيبها' },
        { value: '10,000', text: 'تسليم في الثانية إلى 1,000 شخص، وكل ذلك على حاسوب محمول واحد' },
        { value: '16 ملّي ثانية', text: 'حتى يصل نصفها' },
      ],
      layers: [
        { name: 'المتصفح', text: 'React: يعمل بلا اتصال ويرسل حين يعود' },
        { name: 'الخادم', text: 'Rust وaxum: قناة مباشرة لكل شخص بطابور له حد' },
        { name: 'السجل', text: 'كل قناة قائمة تكبر فقط، والتعديلات والتفاعلات قيود فيها أيضاً' },
        { name: 'الإشعارات', text: 'توقظ التطبيق المغلق لما يخص صاحبه' },
        { name: 'PostgreSQL', text: 'يوزّع الأرقام ويخبر الخوادم الأخرى' },
      ],
      pictures: [
        'أحد الاثنين كان بلا اتصال ثم عاد',
        'انقطع الخط والكتابة مستمرة',
        'رسالة صوتية تحتفظ بشكلها',
        'بحث يجد الكلمات كما يكتبها الناس',
      ],
    },
  },
  sira: {
    name: 'Sira',
    short: 'Sira',
    arabic: 'سيرة',
    repos: {
      api: `${github}/AI-Resume-Analyzer_backend`,
      web: `${github}/AI-Resume-Analyzer_frontend`,
    },
    pictures: ['match', 'hidden', 'ranking', 'facts'],
    proof: [
      { lit: 70, of: 100, value: '70%', en: 'counting keywords', ar: 'عدّ الكلمات المفتاحية' },
      { lit: 93, of: 100, value: '93%', en: 'Sira', ar: 'سيرة' },
    ],
    en: {
      line: 'A CV score that shows its proof',
      pitch:
        'Sira compares a CV with a job advertisement. For each requirement it marks the line that proves it, says what that is worth, and adds it all up in front of you. Recruiters see their applicants in order, and without names if they want.',
      form: 'A sheet of paper, stood upright, with a few lines marked in yellow.',
      hard: {
        title: 'A number that anybody can check',
        text: [
          'A PDF has no lines and no words, only letters with positions. Sira puts them together again, finds columns and side bars, and shows what a simple program would have read instead.',
          'Claude may suggest a better wording. A checker that asks no model compares it with the CV, and every new number, name or skill stays locked until the person has confirmed it.',
        ],
      },
      proof: 'Of 100 pairs of applicants, so many stood in the right order:',
      facts: [
        { value: '97.8%', text: 'of the skills it finds are really there, and it misses 1 in 100' },
        { value: '304', text: 'skills with their other spellings and Arabic names' },
        { value: '0', text: 'points for name, photo, age or nationality, and tests watch over it' },
      ],
      layers: [
        { name: 'Browser', text: 'Vue and Nuxt: the CV, the marker and the sum side by side' },
        { name: 'API', text: 'C# on .NET, with a queue for the files that people upload' },
        {
          name: 'Reading',
          text: 'Strange files are opened in a process of their own that may die',
        },
        { name: 'Scoring', text: 'Rules and no model. The parts add up to exactly 100' },
        {
          name: 'PostgreSQL',
          text: 'CVs that delete themselves on the day that the person has chosen',
        },
      ],
      pictures: [
        'A requirement, its points, and the line that proves it',
        'White text that asks for 100 points is found',
        'Forty applicants in order',
        'New facts have to be confirmed first',
      ],
    },
    ar: {
      line: 'تقييم للسيرة الذاتية يُظهر دليله',
      pitch:
        'تقارن سيرة السيرة الذاتية بإعلان الوظيفة. تعلّم لكل شرط السطر الذي يثبته، وتقول كم يساوي، وتجمع كل ذلك أمامك. ويرى أصحاب التوظيف المتقدمين بالترتيب، وبلا أسماء إن أرادوا.',
      form: 'ورقة واقفة عُلّمت بعض سطورها بالأصفر.',
      hard: {
        title: 'رقم يستطيع أي شخص أن يراجعه',
        text: [
          'ليس في ملف PDF سطور ولا كلمات، بل حروف لها مواضع. تجمعها سيرة من جديد وتجد الأعمدة والأشرطة الجانبية، وتُظهر ما كان سيقرؤه برنامج بسيط بدلاً من ذلك.',
          'قد يقترح Claude صياغة أفضل. ويقارنها مدقق لا يسأل أي نموذج بالسيرة، فيبقى كل رقم أو اسم أو مهارة جديدة مقفلاً حتى يؤكده صاحبها.',
        ],
      },
      proof: 'من كل 100 زوج من المتقدمين وقف هذا العدد بالترتيب الصحيح:',
      facts: [
        { value: '97.8%', text: 'من المهارات التي تجدها موجودة فعلاً، وتفوتها 1 من 100' },
        { value: '304', text: 'مهارات بطرق كتابتها الأخرى وأسمائها العربية' },
        { value: '0', text: 'نقاط للاسم أو الصورة أو العمر أو الجنسية، والاختبارات تراقب ذلك' },
      ],
      layers: [
        { name: 'المتصفح', text: 'Vue وNuxt: السيرة وقلم التعليم والمجموع جنباً إلى جنب' },
        { name: 'الخادم', text: 'C# على .NET، مع طابور للملفات التي يرفعها الناس' },
        { name: 'القراءة', text: 'تُفتح الملفات الغريبة في عملية مستقلة لا يضر توقفها' },
        { name: 'التقييم', text: 'قواعد بلا نموذج، ومجموع الأجزاء 100 تماماً' },
        { name: 'PostgreSQL', text: 'سير تحذف نفسها في اليوم الذي اختاره صاحبها' },
      ],
      pictures: [
        'شرط ونقاطه والسطر الذي يثبته',
        'اكتُشف نص أبيض يطلب 100 نقطة',
        'أربعون متقدماً بالترتيب',
        'الحقائق الجديدة تحتاج إلى تأكيد أولاً',
      ],
    },
  },
};

/** What the projects stand on. Every row was read from the dependencies and the code of the repositories. */
export interface Technology {
  name: string;
  en?: string;
  ar?: string;
  used: 'all' | Slug[];
}

const REACT: Slug[] = SLUGS.filter((slug) => slug !== 'mizan' && slug !== 'sira');

const PYTHON: Slug[] = [
  'muzayada',
  'binaya',
  'sayyara',
  'safha',
  'hyperseo',
  'radar',
  'nisba',
  'kashif',
  'qanat',
];

export const TECHNOLOGIES: Technology[] = [
  { name: 'TypeScript', used: 'all' },
  { name: 'PostgreSQL', used: 'all' },
  { name: 'Docker, GitHub Actions', used: 'all' },
  {
    name: 'English and Arabic',
    en: 'English and Arabic, both directions',
    ar: 'العربية والإنجليزية بالاتجاهين',
    used: 'all',
  },
  { name: 'React, TanStack Query', used: REACT },
  { name: 'Next.js', used: REACT.filter((slug) => slug !== 'majlis') },
  { name: 'Tailwind CSS', used: SLUGS.filter((slug) => slug !== 'mizan') },
  { name: 'Python, FastAPI, SQLAlchemy', used: PYTHON },
  { name: 'Java, Spring Boot, Angular', used: ['mizan'] },
  { name: 'Rust, axum', used: ['majlis'] },
  { name: 'C#, .NET, Vue, Nuxt', used: ['sira'] },
  {
    name: 'Property-based tests',
    en: 'Property-based tests',
    ar: 'اختبارات بخصائص عامة',
    used: [...PYTHON, 'mizan', 'majlis', 'sira'],
  },
  {
    name: 'Job queue',
    en: 'Job queue in the database',
    ar: 'طابور مهام داخل قاعدة البيانات',
    used: [...PYTHON, 'majlis', 'sira'],
  },
  {
    name: 'WebSockets',
    used: [
      'sakan',
      'muzayada',
      'binaya',
      'safha',
      'hyperseo',
      'radar',
      'nisba',
      'kashif',
      'qanat',
      'majlis',
    ],
  },
  {
    name: 'Claude API',
    used: ['sakan', 'binaya', 'sayyara', 'safha', 'hyperseo', 'radar', 'nisba', 'kashif', 'sira'],
  },
  {
    name: 'NumPy and statistics',
    en: 'NumPy, statistics, machine learning',
    ar: 'NumPy والإحصاء وتعلّم الآلة',
    used: ['muzayada', 'binaya', 'hyperseo', 'radar', 'nisba', 'kashif', 'qanat'],
  },
  {
    name: 'Maps',
    en: 'Maps (Leaflet)',
    ar: 'خرائط (Leaflet)',
    used: ['sakan', 'rihla', 'sayyara'],
  },
  { name: 'NestJS, Drizzle', used: ['sakan', 'rihla'] },
  { name: 'Stripe', used: ['rihla', 'sayyara'] },
];
