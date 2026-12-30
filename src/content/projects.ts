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
  makhzan: {
    name: 'Makhzan',
    short: 'Makhzan',
    arabic: 'مخزن',
    repos: {
      api: `${github}/inventory-management-system-be`,
      web: `${github}/inventory-management-system-fe`,
    },
    pictures: ['dashboard', 'forecast', 'phones', 'dashboard-ar'],
    proof: [{ lit: 67, of: 100 }],
    en: {
      line: 'Stock that is right, even when everybody takes at once',
      pitch:
        'The stock of a food distributor in Dubai with three warehouses: buying, picking, transfers, counts, expiry dates, and what will be needed next. Nobody types over a number. Every change is a move from one place to another, and the books can prove each unit.',
      form: 'A storehouse, broad and deep, with containers on the roof and a crane that stacks them. Makhzan means storehouse.',
      hard: {
        title: 'Two pickers, one last carton',
        text: [
          'Two people take the last carton at the same moment. A scanner loses its connection and sends a receipt twice. After a few months nobody trusts the numbers any more, and people count by hand again.',
          'So Makhzan keeps one list of moves that only grows, and the database refuses a shelf below zero. Everybody who changes stock takes the locks in the same order, so nobody waits in a circle. A second try gets the first answer, so nothing is booked twice.',
        ],
      },
      proof:
        '24 workers moved the same 1,600 units at the same moment, 40 rounds each. 642 changes went through (67 of 100), 318 were refused because there was not enough, and no shelf fell below zero.',
      facts: [
        {
          value: '273,830',
          text: 'moves in the demo, and the value of the stock is right to the fils',
        },
        { value: '471', text: 'forecasts every night, and they know when Ramadan begins' },
        { value: '28', text: 'days that no model has seen decide how good a forecast is' },
      ],
      layers: [
        {
          name: 'Browser',
          text: 'SvelteKit: pages for the office, and a phone mode that scans and works offline',
        },
        { name: 'API', text: 'Go, with a contract from which the types of the web app are made' },
        {
          name: 'Ledger',
          text: 'Moves that never change, and a cost that travels with the goods',
        },
        { name: 'Jobs', text: 'The forecast at two in the morning, and what is about to expire' },
        { name: 'PostgreSQL', text: 'Refuses a changed move and a shelf below zero' },
      ],
      pictures: [
        'The morning: what is low, what expires, what is waiting',
        'What will be sold, with the jump when Ramadan begins',
        'Picking and counting on a phone, also without a connection',
        'The same page in Arabic',
      ],
    },
    ar: {
      line: 'مخزون صحيح حتى حين يأخذ الجميع في اللحظة نفسها',
      pitch:
        'مخزون موزّع أغذية في دبي بثلاثة مستودعات: الشراء والتجهيز والنقل والجرد وتواريخ الصلاحية وما سيلزم لاحقاً. لا يكتب أحد فوق رقم، فكل تغيير حركة من مكان إلى آخر، والدفاتر تثبت كل وحدة.',
      form: 'مستودع عريض عميق، على سطحه حاويات ورافعة ترصّها. وهذا معنى الاسم.',
      hard: {
        title: 'عاملان وكرتونة أخيرة',
        text: [
          'يأخذ شخصان الكرتونة الأخيرة في اللحظة نفسها. ويفقد ماسح اتصاله فيرسل الاستلام مرتين. وبعد بضعة أشهر لا يثق أحد بالأرقام، ويعود الناس إلى العدّ باليد.',
          'لذلك يحتفظ مخزن بقائمة حركات تكبر فقط، وترفض قاعدة البيانات رفاً تحت الصفر. وكل من يغيّر المخزون يأخذ الأقفال بالترتيب نفسه، فلا ينتظر أحد في دائرة. والمحاولة الثانية تتلقى الجواب الأول، فلا يُقيَّد شيء مرتين.',
        ],
      },
      proof:
        'حرّك 24 عاملاً الوحدات نفسها، وعددها 1,600، في اللحظة نفسها وعلى 40 جولة لكل منهم. مرّ 642 تغييراً (67 من كل 100)، ورُفض 318 لأن الكمية لا تكفي، ولم ينزل رف تحت الصفر.',
      facts: [
        { value: '273,830', text: 'حركة في العرض، وقيمة المخزون صحيحة حتى الفلس' },
        { value: '471', text: 'توقعاً كل ليلة، وكلها تعرف متى يبدأ رمضان' },
        { value: '28', text: 'يوماً لم يرها أي نموذج تحكم على جودة التوقع' },
      ],
      layers: [
        {
          name: 'المتصفح',
          text: 'SvelteKit: صفحات للمكتب، ووضع هاتف يمسح الرموز ويعمل بلا اتصال',
        },
        { name: 'الخادم', text: 'Go، مع عقد تُولَّد منه أنواع تطبيق الويب' },
        { name: 'الدفتر', text: 'حركات لا تتغير أبداً، وكلفة تسافر مع البضاعة' },
        { name: 'المهام', text: 'التوقع في الثانية فجراً، وما أوشكت صلاحيته على الانتهاء' },
        { name: 'PostgreSQL', text: 'يرفض تغيير حركة سابقة ورفاً تحت الصفر' },
      ],
      pictures: [
        'الصباح: ما نقص، وما تنتهي صلاحيته، وما ينتظر',
        'ما سيُباع، مع القفزة حين يبدأ رمضان',
        'التجهيز والجرد على الهاتف، حتى بلا اتصال',
        'الصفحة نفسها بالعربية',
      ],
    },
  },
  ratib: {
    name: 'Ratib',
    short: 'Ratib',
    arabic: 'راتب',
    repos: {
      api: `${github}/uae-payroll-system-be`,
      web: `${github}/uae-payroll-system-fe`,
    },
    pictures: ['explained', 'run', 'service', 'run-ar'],
    proof: [{ lit: 25, of: 25 }],
    en: {
      line: 'A payslip that explains every number',
      pitch:
        'Payroll for companies in the UAE: allowances, overtime, leave, end-of-service pay, and the salary file for the bank. Touch any number on a payslip and you see the formula, what went into it, and the rule behind it.',
      form: 'Coins on the roof, each stack higher than the one before. Ratib means salary.',
      hard: {
        title: 'Almost right is wrong',
        text: [
          'Somebody joins on the 17th. A sick leave turns to half pay on its sixteenth day. Two hours of overtime fall on Eid. Each is a small formula, and every spreadsheet gets one of them wrong now and then.',
          'Ratib counts in exact decimals and never in floating point. Whoever prepared a month cannot approve it, and once it is paid and locked, the database itself refuses to change it. A raise that comes late is paid as a difference in the next month.',
        ],
      },
      proof:
        '18 payslips and 7 final settlements were worked out a second time, by another program in another language. All 25 agree to the fils.',
      facts: [
        { value: '23', text: 'checks on every month before somebody else may approve it' },
        {
          value: '0',
          text: 'numbers of the law in the code: rules are data, each with its source',
        },
        { value: 'Rust', text: 'on the server, and as WebAssembly in the browser too' },
      ],
      layers: [
        { name: 'Browser', text: 'Leptos: Rust that runs in the browser as WebAssembly' },
        { name: 'API', text: 'Rust and axum, with a table in the tests of who may see what' },
        {
          name: 'Engine',
          text: 'One pure function makes a payslip, and every line carries its explanation',
        },
        { name: 'Jobs', text: 'PDFs, letters and imports wait in a queue, each done exactly once' },
        {
          name: 'PostgreSQL',
          text: 'Locks a paid month, and keeps a chain of hashes over who did what',
        },
      ],
      pictures: [
        'A number, opened: the formula, what went in, and the rule',
        'A month on its way from calculated to paid',
        'What somebody is owed if they leave on a given day',
        'The same month in Arabic',
      ],
    },
    ar: {
      line: 'قسيمة راتب تشرح كل رقم فيها',
      pitch:
        'رواتب الشركات في الإمارات: البدلات والعمل الإضافي والإجازات ومكافأة نهاية الخدمة وملف الرواتب للبنك. المس أي رقم في القسيمة لترى المعادلة وما دخل فيها والقاعدة التي وراءها.',
      form: 'على السطح أعمدة من النقود، كل منها أعلى من الذي قبله: راتب شهر بعد شهر.',
      hard: {
        title: 'الصحيح تقريباً خطأ',
        text: [
          'يلتحق موظف في السابع عشر من الشهر. وتصبح إجازة مرضية بنصف أجر في يومها السادس عشر. وتقع ساعتا عمل إضافي في العيد. كل منها معادلة صغيرة، وكل جدول بيانات يخطئ في إحداها بين حين وآخر.',
          'يحسب راتب بأرقام عشرية دقيقة لا بالفاصلة العائمة. ومن أعدّ الشهر لا يستطيع اعتماده، وبعد الدفع والإقفال ترفض قاعدة البيانات نفسها أي تغيير. أما الزيادة المتأخرة فتُدفع فرقاً في الشهر التالي.',
        ],
      },
      proof:
        'حُسبت 18 قسيمة و7 تسويات نهائية مرة ثانية ببرنامج آخر وبلغة برمجة أخرى، فتطابقت كلها، وعددها 25، حتى الفلس.',
      facts: [
        { value: '23', text: 'فحصاً لكل شهر قبل أن يعتمده شخص آخر' },
        { value: '0', text: 'أرقام من القانون داخل الشيفرة: القواعد بيانات ولكل منها مصدرها' },
        { value: 'Rust', text: 'على الخادم، وفي المتصفح أيضاً بصيغة WebAssembly' },
      ],
      layers: [
        { name: 'المتصفح', text: 'Leptos: شيفرة Rust تعمل في المتصفح بصيغة WebAssembly' },
        { name: 'الخادم', text: 'Rust وaxum، مع جدول في الاختبارات يحدد من يرى ماذا' },
        { name: 'المحرك', text: 'دالة واحدة صافية تصنع القسيمة، وكل سطر يحمل شرحه' },
        { name: 'المهام', text: 'ملفات PDF والخطابات والاستيراد في طابور، وكل منها مرة واحدة' },
        { name: 'PostgreSQL', text: 'يقفل الشهر المدفوع، ويحفظ سلسلة بصمات لمن فعل ماذا' },
      ],
      pictures: [
        'رقم مفتوح: المعادلة وما دخل فيها والقاعدة',
        'شهر في طريقه من الحساب إلى الدفع',
        'ما يستحقه الموظف إن غادر في يوم معيّن',
        'الشهر نفسه بالعربية',
      ],
    },
  },
  daftar: {
    name: 'Daftar',
    short: 'Daftar',
    arabic: 'دفتر',
    repos: {
      api: `${github}/High-Frequency-Ledger-Double-Entry-Accounting-Core-BE`,
      web: `${github}/High-Frequency-Ledger-Double-Entry-Accounting-Core-FE`,
    },
    pictures: ['overview', 'past', 'plug', 'overview-ar'],
    proof: [{ lit: 48, of: 48 }],
    en: {
      line: 'A ledger that is fast and forgets nothing',
      pitch:
        'The place where a payments company would keep its money. Every transfer takes from one account and gives to another, once, and the answer comes only when it is on the disk. Around it stands the accounting: journal, bank matching, five currencies, and months that are sealed.',
      form: 'Two towers of exactly the same height, because the two sides of a ledger are equal at every moment. On top lies the double line that is drawn under a final sum.',
      hard: {
        title: 'A hundred dirhams, spent twice',
        text: [
          'A wallet holds 100 dirhams, and two payments of 80 arrive in the same millisecond. A third one is sent twice, because the phone lost its connection. With a balance that everybody changes, all of them wait for one row, and one day the balance is wrong.',
          'In Daftar one thread decides about everything, one after the other, in memory, so there is nothing to lock. It writes thousands of transfers to its log with one sync, and only then it answers. Each record carries the hash of the one before, so nobody can change the past unseen.',
        ],
      },
      proof:
        'Each window is a thousand power cuts in a simulation that aims at the worst moments. After all 48,000 of them, every transfer that had been answered was still there.',
      facts: [
        { value: '338,618', text: 'transfers a second on one laptop, each of them on the disk' },
        {
          value: '13.8 million',
          text: 'requests in that simulation, compared with a second, simple ledger',
        },
        { value: '3.7 s', text: 'to stand up again with 5 million transfers after a power cut' },
      ],
      layers: [
        { name: 'Browser', text: 'SolidStart: a console that shows the money while it moves' },
        { name: 'API', text: 'Rust and axum: JSON to read, a binary format for speed' },
        { name: 'PostgreSQL', text: 'Only a copy, for lists, reports, the journal and the bank' },
        { name: 'Engine', text: 'One thread, all accounts in memory, no locks' },
        { name: 'Log', text: 'The truth: checksums, a chain of hashes, one sync for thousands' },
      ],
      pictures: [
        'Money in motion: every transfer is written on both sides',
        'An account as it was at any moment',
        'Pull the plug yourself, and count what is still there',
        'The same page in Arabic',
      ],
    },
    ar: {
      line: 'دفتر سريع لا ينسى شيئاً',
      pitch:
        'المكان الذي تحفظ فيه شركة مدفوعات أموالها. كل تحويل يأخذ من حساب ويعطي حساباً آخر، مرة واحدة، ولا يأتي الجواب إلا بعد كتابته على القرص. وحوله المحاسبة: اليومية ومطابقة البنك وخمس عملات وأشهر تُختم.',
      form: 'برجان بالارتفاع نفسه تماماً، لأن طرفي الدفتر متساويان في كل لحظة. وفوقهما الخط المزدوج الذي يُرسم تحت المجموع النهائي.',
      hard: {
        title: 'مئة درهم تُصرف مرتين',
        text: [
          'في محفظة 100 درهم، وتصل دفعتان بقيمة 80 في اللحظة نفسها. وتُرسل ثالثة مرتين لأن الهاتف فقد اتصاله. فإن كان الجميع يغيّرون رصيداً واحداً وقفوا كلهم في انتظار صف واحد، وصار الرصيد خاطئاً ذات يوم.',
          'في دفتر يقرر خيط تنفيذ واحد كل شيء بالترتيب وفي الذاكرة، فلا شيء يحتاج إلى قفل. ويثبّت آلاف التحويلات في سجله على القرص دفعة واحدة، وعندها فقط يجيب. ويحمل كل قيد بصمة الذي قبله، فلا يغيّر أحد الماضي خفية.',
        ],
      },
      proof:
        'كل نافذة ألف انقطاع للكهرباء في محاكاة تستهدف أسوأ اللحظات. وبعدها كلها، وعددها 48,000، بقي كل تحويل سبق الجواب عنه في مكانه.',
      facts: [
        { value: '338,618', text: 'تحويلاً في الثانية على حاسوب محمول واحد، وكلها على القرص' },
        { value: '13.8 مليون', text: 'طلب في تلك المحاكاة، قورنت بدفتر ثانٍ بسيط' },
        { value: '3.7 ثانية', text: 'ليعود إلى العمل بخمسة ملايين تحويل بعد انقطاع الكهرباء' },
      ],
      layers: [
        { name: 'المتصفح', text: 'SolidStart: لوحة تُظهر المال وهو يتحرك' },
        { name: 'الخادم', text: 'Rust وaxum: صيغة JSON للقراءة وصيغة ثنائية للسرعة' },
        { name: 'PostgreSQL', text: 'نسخة فقط للقوائم والتقارير واليومية والبنك' },
        { name: 'المحرك', text: 'خيط واحد وكل الحسابات في الذاكرة وبلا أقفال' },
        { name: 'السجل', text: 'الحقيقة: أرقام تحقق وسلسلة بصمات وتثبيت واحد لآلاف القيود' },
      ],
      pictures: [
        'المال في حركة: كل تحويل يُكتب في الطرفين',
        'حساب كما كان في أي لحظة',
        'افصل الكهرباء بنفسك ثم عُدّ ما بقي',
        'الصفحة نفسها بالعربية',
      ],
    },
  },
  nida: {
    name: 'Nida',
    short: 'Nida',
    arabic: 'نداء',
    repos: {
      api: `${github}/Voice-First-Multimodal-Dispatch-Booking-Agent-BE`,
      web: `${github}/Voice-First-Multimodal-Dispatch-Booking-Agent-FE`,
    },
    pictures: ['board', 'sentence', 'takeover', 'arabic'],
    proof: [{ lit: 1, of: 20 }],
    en: {
      line: 'Say what is broken, and somebody is on the way',
      pitch:
        'Home repairs and roadside help in Dubai, booked by talking. Nida understands English and the Arabic of the Gulf, names a price with VAT, waits for a yes, and sends a van. A dispatcher sees every conversation and can step in at any moment.',
      form: 'The highest tower, because it has the most tests. At the top stands a microphone, for nida means a call.',
      hard: {
        title: 'A yes is a contract',
        text: [
          'People change their mind in the middle of a sentence, say yes twice, or lose the connection right after it. And a model that talks well may promise something that does not exist.',
          'So the part that talks decides nothing. Twelve tools know what is free and what it costs, and only an offer that was shown can be booked. The yes takes the price and the van in one step. If the program dies between the booking and the answer, there is still one booking and one answer.',
        ],
      },
      proof: 'The same yes arrives twenty times at the same moment. One booking is made.',
      facts: [
        {
          value: '852',
          text: 'sentences the way people write them, half of them Arabic, all understood',
        },
        {
          value: '593',
          text: 'sentences about danger: it never misses a fire, and a question about a fire alarm is no fire',
        },
        { value: '2', text: 'brains behind the same tools: rules that cost nothing, or Claude' },
      ],
      layers: [
        {
          name: 'App',
          text: 'Flutter: customers, technicians and dispatchers, on the phone and in the browser',
        },
        { name: 'Live', text: 'Phoenix channels: what happens is on every screen at once' },
        {
          name: 'Conversation',
          text: 'Elixir: a process for each one. If it dies, the conversation goes on',
        },
        {
          name: 'Dispatch',
          text: 'Who can be there first, and a plan of the day with less driving',
        },
        { name: 'PostgreSQL', text: 'Forbids that two customers get the same van' },
      ],
      pictures: [
        'The board: every promise, every van, every conversation',
        'One sentence, a price, a yes, and a van on the way',
        'A person takes over in the middle of a conversation',
        'In the Arabic of the Gulf, and the day of a technician',
      ],
    },
    ar: {
      line: 'قل ما تعطّل، ويأتيك من يصلحه',
      pitch:
        'إصلاحات المنزل والمساعدة على الطريق في دبي، تُحجز بالكلام. يفهم نداء الإنجليزية ولهجة الخليج، ويذكر السعر شاملاً الضريبة، وينتظر كلمة نعم ثم يرسل سيارة. ويرى المنسّق كل محادثة ويستطيع أن يتدخل في أي لحظة.',
      form: 'أعلى الأبراج لأن اختباراته هي الأكثر. وفي قمته ميكروفون يلتقط النداء.',
      hard: {
        title: 'كلمة نعم عقد',
        text: [
          'يغيّر الناس رأيهم في منتصف الجملة، أو يقولون نعم مرتين، أو ينقطع اتصالهم بعدها مباشرة. والنموذج الذي يحسن الكلام قد يعد بما لا وجود له.',
          'لذلك لا يقرر الجزء المتكلم شيئاً. اثنتا عشرة أداة تعرف المتاح وثمنه، ولا يُحجز إلا عرض سبق أن ظهر. وكلمة نعم تأخذ السعر والسيارة في خطوة واحدة. وإن توقف البرنامج بين الحجز والجواب بقي حجز واحد وجواب واحد.',
        ],
      },
      proof: 'تصل كلمة نعم نفسها عشرين مرة في اللحظة نفسها، فيُنشأ حجز واحد.',
      facts: [
        { value: '852', text: 'جملة كما يكتبها الناس، نصفها بالعربية، وكلها مفهومة' },
        {
          value: '593',
          text: 'جملة عن الخطر: لا يفوته حريق، والسؤال عن جهاز إنذار الحريق ليس حريقاً',
        },
        { value: '2', text: 'من العقول خلف الأدوات نفسها: قواعد بلا كلفة، أو Claude' },
      ],
      layers: [
        { name: 'التطبيق', text: 'Flutter: للعملاء والفنيين والمنسّقين، على الهاتف وفي المتصفح' },
        { name: 'المباشر', text: 'قنوات Phoenix: ما يحدث يظهر على كل الشاشات في الحال' },
        { name: 'المحادثة', text: 'Elixir: عملية لكل محادثة، والمحادثة تبقى وإن انتهت عمليتها' },
        { name: 'التوزيع', text: 'من يصل أولاً، وخطة لليوم بقيادة أقل' },
        { name: 'PostgreSQL', text: 'يمنع أن يحصل عميلان على السيارة نفسها' },
      ],
      pictures: [
        'اللوحة: كل موعد وكل سيارة وكل محادثة',
        'جملة وسعر وكلمة نعم وسيارة في الطريق',
        'شخص يتولى الأمر في منتصف المحادثة',
        'بلهجة الخليج، ويوم الفني',
      ],
    },
  },
  masroof: {
    name: 'Masroof',
    short: 'Masroof',
    arabic: 'مصروف',
    repos: {
      api: `${github}/expense-management-system-be`,
      web: `${github}/expense-management-system-fe`,
    },
    pictures: ['approvals', 'phones', 'cards', 'vat'],
    proof: [{ lit: 80, of: 100 }],
    en: {
      line: 'Photograph a receipt, and the rest fills itself in',
      pitch:
        'The expenses of a consulting company in Dubai. The server reads the receipt, says in one sentence what is wrong with it before anything is handed in, finds the card payment that belongs to it, and the VAT that can be claimed back.',
      form: 'A long white receipt, torn off at the top, with a bar code at the foot and two lines around the sum.',
      hard: {
        title: 'Which payment is this?',
        text: [
          'The bank says MARINA GRID HTL DXB, and the receipt says Marina Grid Hotel. There is a tip, another currency, or the same tea at the same price every day. One wrong pair makes the next one wrong too.',
          'So Masroof looks at all open payments and receipts of a person together and takes the best set of pairs. Only what is sure is put together by itself, the rest is a question. What somebody has taken apart never comes back, and nobody approves their own claim, not even an administrator.',
        ],
      },
      proof:
        'When Masroof names a range for the end of the month and calls it 80% likely, the month ends inside about 80 times out of 100. That was tested on ten thousand made-up companies.',
      facts: [
        { value: '2 s', text: 'from the photo to shop, day, sum and VAT, without any cloud' },
        { value: '8 s', text: 'to change your mind, because a sent approval cannot come back' },
        { value: '6 × 7', text: 'payments and receipts: every possible set of pairs was tried' },
      ],
      layers: [
        { name: 'App', text: 'React Native and Expo: one code for the phone and the browser' },
        { name: 'API', text: 'Kotlin and Ktor: a contract refuses whatever does not fit' },
        {
          name: 'Core',
          text: 'Rules, VAT and matching in plain Kotlin, without a database or a clock',
        },
        { name: 'Reading', text: 'Tesseract inside the server, and Claude if there is a key' },
        { name: 'PostgreSQL', text: 'One definition for every sum, one payment for every receipt' },
      ],
      pictures: [
        'Four clean claims with one tap, and two that need a look',
        'From the photo to the claim, and the home page in Arabic',
        'Card payments that found their receipts by themselves',
        'The VAT that can be claimed back, and why the rest cannot',
      ],
    },
    ar: {
      line: 'صوّر الإيصال، والباقي يملأ نفسه',
      pitch:
        'مصروفات شركة استشارات في دبي. يقرأ الخادم الإيصال، ويقول في جملة واحدة ما الخطأ فيه قبل تقديمه، ويجد دفعة البطاقة التي تخصه، والضريبة التي يمكن استردادها.',
      form: 'إيصال أبيض طويل ممزق من أعلاه، في أسفله رمز شريطي، وحول المجموع خطان.',
      hard: {
        title: 'لأي دفعة هذا الإيصال؟',
        text: [
          'يقول البنك MARINA GRID HTL DXB، ويقول الإيصال Marina Grid Hotel. وهناك إكرامية أو عملة أخرى، أو الشاي نفسه بالسعر نفسه كل يوم. وزوج واحد خاطئ يجعل التالي خاطئاً أيضاً.',
          'لذلك ينظر مصروف إلى كل دفعات الشخص وإيصالاته المفتوحة معاً ويأخذ أفضل مجموعة من الأزواج. ولا يجمع وحده إلا ما هو أكيد، والباقي سؤال. وما فصله شخص لا يعود أبداً، ولا أحد يعتمد مطالبته بنفسه، ولا حتى مسؤول النظام.',
        ],
      },
      proof:
        'حين يذكر مصروف مدى لنهاية الشهر ويقول إن احتماله 80%، ينتهي الشهر داخله نحو 80 مرة من كل 100. واختُبر ذلك على عشرة آلاف شركة مُختلَقة.',
      facts: [
        { value: 'ثانيتان', text: 'من الصورة إلى المتجر واليوم والمجموع والضريبة، بلا أي سحابة' },
        { value: '8 ثوانٍ', text: 'لتغيّر رأيك، لأن الاعتماد المُرسَل لا يعود' },
        { value: '6 × 7', text: 'دفعات وإيصالات: جُرّبت كل مجموعة أزواج ممكنة' },
      ],
      layers: [
        { name: 'التطبيق', text: 'React Native وExpo: شيفرة واحدة للهاتف والمتصفح' },
        { name: 'الخادم', text: 'Kotlin وKtor: عقد يرفض كل ما لا يطابقه' },
        {
          name: 'النواة',
          text: 'القواعد والضريبة والمطابقة بلغة Kotlin، بلا قاعدة بيانات ولا ساعة',
        },
        { name: 'القراءة', text: 'Tesseract داخل الخادم، وClaude إن وُجد مفتاح' },
        { name: 'PostgreSQL', text: 'تعريف واحد لكل مجموع، ودفعة واحدة لكل إيصال' },
      ],
      pictures: [
        'أربع مطالبات سليمة بلمسة، واثنتان تحتاجان إلى نظرة',
        'من الصورة إلى المطالبة، والصفحة الرئيسية بالعربية',
        'دفعات بطاقات وجدت إيصالاتها وحدها',
        'الضريبة التي تُسترد، ولماذا لا يُسترد الباقي',
      ],
    },
  },
  thaman: {
    name: 'Thaman',
    short: 'Thaman',
    arabic: 'ثمن',
    repos: {
      api: `${github}/Dynamic-Pricing-Inventory-Balancing-Engine-be-`,
      web: `${github}/Dynamic-Pricing-Inventory-Balancing-Engine-fe-`,
    },
    pictures: ['shelf', 'prices', 'stock', 'truth'],
    proof: [
      { lit: 31, of: 100, value: '31%', en: 'a plain regression', ar: 'انحدار بسيط' },
      { lit: 89, of: 100, value: '89%', en: 'Thaman', ar: 'ثمن' },
    ],
    en: {
      line: 'Prices that learn every night, and say why',
      pitch:
        'The pricing desk of a supermarket chain with 20 stores, one week before Ramadan. Thaman learns how people react to a price, proposes the next one with its reason, takes a little off what is about to go off, and sends lorries from full stores to empty ones. People decide.',
      form: 'A dark house that holds up a price tag. Thaman means price.',
      hard: {
        title: 'How sure is it?',
        text: [
          'A manager raises prices when people want more. Whoever only compares prices and sales then learns that dear goods sell better. And whoever looks at an experiment every day will find a winner sooner or later, even if there is none.',
          'So Thaman learns only from price changes that had nothing to do with demand, and always says how sure it is. The customers are simulated, which has one advantage: the truth is known. Every guess is graded against it, and a test makes sure that the part that decides never sees it.',
        ],
      },
      proof:
        'Thaman names a range and says that the truth lies inside nine times out of ten. So often it really does:',
      facts: [
        { value: '+28.9%', text: 'profit against the old price rule, in eight simulated markets' },
        { value: '0.94%', text: 'of the sales end as fresh food in the bin, instead of 1.55%' },
        {
          value: '2.5%',
          text: 'of the experiments without a difference get a winner. With the usual method 32%',
        },
      ],
      layers: [
        { name: 'Browser', text: 'TanStack Start and React: the shelf, label by label' },
        { name: 'API', text: 'Django, and a stream that says what is new' },
        { name: 'Nights', text: 'A worker: a night happens as a whole or not at all, and once' },
        {
          name: 'Science',
          text: 'NumPy, SciPy and OR-Tools: learn, decide, load the lorries',
        },
        { name: 'PostgreSQL', text: '20 stores, 300 products, and the reason for every price' },
      ],
      pictures: [
        'The shelf of one store, with red stickers on what is about to go off',
        'A proposal, its reason, and the rule that stopped it',
        'Lorries from full stores to empty ones',
        'What Thaman believes, beside what is true',
      ],
    },
    ar: {
      line: 'أسعار تتعلم كل ليلة وتقول لماذا',
      pitch:
        'مكتب التسعير في سلسلة من 20 متجراً قبل رمضان بأسبوع. يتعلم ثمن كيف يتفاعل الناس مع السعر، ويقترح السعر التالي مع سببه، ويخفّض قليلاً ما أوشك على التلف، ويرسل الشاحنات من المتاجر الممتلئة إلى الفارغة. والقرار للناس.',
      form: 'مبنى داكن يرفع بطاقة سعر، وهو معنى الاسم.',
      hard: {
        title: 'كم هو متأكد؟',
        text: [
          'يرفع المدير الأسعار حين يزيد الطلب. ومن يقارن الأسعار بالمبيعات فقط يتعلم عندئذ أن الأغلى يُباع أكثر. ومن ينظر إلى تجربة كل يوم يجد فائزاً عاجلاً أو آجلاً، حتى لو لم يكن هناك فائز.',
          'لذلك يتعلم ثمن فقط من تغييرات الأسعار التي لا علاقة لها بالطلب، ويقول دائماً كم هو متأكد. والزبائن محاكاة، ولذلك ميزة: الحقيقة معروفة. يُقيَّم كل تخمين بها، ويضمن اختبار أن الجزء الذي يقرر لا يراها أبداً.',
        ],
      },
      proof:
        'يذكر ثمن مدى ويقول إن الحقيقة تقع داخله تسع مرات من كل عشر. وهذا عدد المرات التي صدق فيها فعلاً:',
      facts: [
        { value: '+28.9%', text: 'ربحاً مقارنة بقاعدة التسعير القديمة، في ثماني أسواق محاكاة' },
        { value: '0.94%', text: 'من المبيعات تُرمى أغذية طازجة، بدلاً من 1.55%' },
        {
          value: '2.5%',
          text: 'من التجارب التي لا فرق فيها تحصل على فائز، و32% بالطريقة المعتادة',
        },
      ],
      layers: [
        { name: 'المتصفح', text: 'TanStack Start وReact: الرف بطاقةً بطاقة' },
        { name: 'الخادم', text: 'Django، مع بث يقول ما الجديد' },
        { name: 'الليالي', text: 'عامل في الخلفية: الليلة تحدث كاملة أو لا تحدث، ومرة واحدة' },
        { name: 'العلم', text: 'NumPy وSciPy وOR-Tools: تعلّم وقرار وتحميل الشاحنات' },
        { name: 'PostgreSQL', text: '20 متجراً و300 منتج، والسبب وراء كل سعر' },
      ],
      pictures: [
        'رف في أحد المتاجر، مع ملصقات حمراء على ما أوشك على التلف',
        'اقتراح وسببه والقاعدة التي أوقفته',
        'شاحنات من المتاجر الممتلئة إلى الفارغة',
        'ما يعتقده ثمن بجانب الحقيقة',
      ],
    },
  },
  sanad: {
    name: 'Sanad',
    short: 'Sanad',
    arabic: 'سند',
    repos: { api: `${github}/RAG-Chatbot-SaaS-be`, web: `${github}/RAG-Chatbot-SaaS-fe` },
    pictures: ['start', 'source', 'conflicts', 'exam'],
    proof: [
      {
        lit: 21,
        of: 25,
        value: '21/25',
        en: 'the answer was there, and Sanad gave it',
        ar: 'كان الجواب موجوداً، وأعطاه سند',
      },
      {
        lit: 13,
        of: 15,
        value: '13/15',
        en: 'there was no answer, and Sanad said so',
        ar: 'لم يكن هناك جواب، وقال سند ذلك',
      },
    ],
    en: {
      line: 'A website chat that shows where it is written',
      pitch:
        'A company uploads its documents and puts one line of HTML on its website. From then on visitors get answers with the sentence behind them, and a click opens the page and marks it. When the documents say nothing, the bot says “I don’t know”. Somebody writes that answer once, and the next visitor gets it.',
      form: 'On the roof is what the bot says, and a yellow thread runs down to the page it was taken from. Sanad is the document that stands behind a claim.',
      hard: {
        title: 'When is it better to say nothing?',
        text: [
          'A search always comes back with something. Ask an internet provider whether it sells SIM cards, and the nearest passage is about routers. It sounds related and answers nothing, and a chatbot that passes it on has just invented a product.',
          'So a judge stands between the search and the answer: a small model that reads the best six passages together with the question. A plain rule helps it: whoever asks for Nest 300 gets no answer from a page that knows only Nest 100 and Nest 200. If that is not enough, the bot says “I don’t know” and shows the nearest thing it has found.',
        ],
      },
      proof: '40 questions were put aside while Sanad was being tuned, and asked once:',
      facts: [
        { value: '0.6 s', text: 'to an answer, on a laptop without a graphics card' },
        {
          value: '5',
          text: 'languages, one of them Tamil in Latin letters, also when the documents are in English',
        },
        { value: '19.7 KB', text: 'is all that the chat adds to somebody’s website' },
      ],
      layers: [
        {
          name: 'Browser',
          text: 'Next.js and React for the team, Preact for the chat on other people’s websites',
        },
        { name: 'API', text: 'FastAPI: workspaces, roles, API keys and signed webhooks' },
        { name: 'Search', text: 'By meaning and by words at the same time, merged by rank' },
        {
          name: 'Judge',
          text: 'Small models in ONNX Runtime. Then Claude writes, or sentences are quoted',
        },
        { name: 'PostgreSQL', text: 'Vectors, words, jobs and events. It is the only service' },
      ],
      pictures: [
        'The question, the answer and the page it is written on',
        'A price list, opened at the sentence that was quoted',
        'Two documents that name different numbers for the same thing',
        'An exam with 60 questions, sat again after every change',
      ],
    },
    ar: {
      line: 'محادثة لموقعك تُريك أين كُتب الجواب',
      pitch:
        'ترفع الشركة مستنداتها وتضع سطر HTML واحداً في موقعها. بعدها يحصل الزوار على أجوبة معها الجملة التي أُخذت منها، وبنقرة تُفتح الصفحة وتُعلَّم الجملة فيها. وحين لا تقول المستندات شيئاً يقول الروبوت «لا أعرف». يكتب أحدهم ذلك الجواب مرة واحدة، فيحصل عليه الزائر التالي.',
      form: 'على السطح ما يقوله الروبوت، وخيط أصفر ينزل إلى الصفحة التي أُخذ منها. والسند هو ما يقف وراء القول.',
      hard: {
        title: 'متى يكون السكوت أفضل؟',
        text: [
          'البحث يعود دائماً بشيء. اسأل مزوّد إنترنت إن كان يبيع شرائح هاتف، فأقرب فقرة تتحدث عن أجهزة التوجيه. تبدو قريبة من السؤال ولا تجيب عنه، والروبوت الذي يمررها يكون قد اخترع منتجاً للتو.',
          'لذلك يقف حَكَم بين البحث والجواب: نموذج صغير يقرأ أفضل ستة مقاطع مع السؤال. وتساعده قاعدة بسيطة: من يسأل عن Nest 300 لا يأخذ جواباً من صفحة لا تعرف إلا Nest 100 وNest 200. وإن لم يكفِ ذلك يقول الروبوت «لا أعرف» ويعرض أقرب ما وجده.',
        ],
      },
      proof: 'وُضع 40 سؤالاً جانباً أثناء ضبط سند، وطُرحت عليه مرة واحدة:',
      facts: [
        { value: '0.6 ثانية', text: 'حتى يأتي الجواب، على حاسوب محمول بلا بطاقة رسوميات' },
        {
          value: '5',
          text: 'لغات، منها التاميلية بأحرف لاتينية، حتى لو كانت المستندات بالإنجليزية',
        },
        { value: '19.7 KB', text: 'هي كل ما تضيفه المحادثة إلى موقع الشركة' },
      ],
      layers: [
        { name: 'المتصفح', text: 'Next.js وReact للفريق، وPreact للمحادثة في مواقع الآخرين' },
        { name: 'الخادم', text: 'FastAPI: مساحات عمل وأدوار ومفاتيح وإشعارات موقّعة' },
        { name: 'البحث', text: 'بالمعنى وبالكلمات في الوقت نفسه، ثم يُدمجان بحسب الترتيب' },
        {
          name: 'الحَكَم',
          text: 'نماذج صغيرة في ONNX Runtime. ثم يكتب Claude أو تُقتبس الجمل كما هي',
        },
        { name: 'PostgreSQL', text: 'المتجهات والكلمات والمهام والأحداث. وهي الخدمة الوحيدة' },
      ],
      pictures: [
        'السؤال والجواب والصفحة التي كُتب فيها',
        'قائمة أسعار مفتوحة عند الجملة المقتبسة',
        'مستندان يذكران رقمين مختلفين للشيء نفسه',
        'امتحان من 60 سؤالاً يُعاد بعد كل تغيير',
      ],
    },
  },
  jawab: {
    name: 'Jawab',
    short: 'Jawab',
    arabic: 'جواب',
    repos: { api: `${github}/AI-Mock-Interview-be`, web: `${github}/AI-Mock-Interview-fe` },
    pictures: ['room', 'board', 'desk', 'practice'],
    proof: [{ lit: 85, of: 91 }],
    en: {
      line: 'Practise the interview out loud',
      pitch:
        'You talk into the microphone. The interviewer hears when you have finished and asks again when something is missing. Afterwards a report points at your own words, and weak answers come back until they work. A teacher can open a room for everybody in class, listen live, and ask questions with their own voice.',
      form: 'Seven houses, each as high as the voice is loud. Jawab means answer.',
      hard: {
        title: 'Whose turn is it?',
        text: [
          'People stop in the middle of a sentence to think, and nobody says “over”. A fixed pause is wrong either way: after one second the machine cuts them off, after three it feels dead.',
          'A small model listens to the last eight seconds and says how finished they sound. If it is sure, 1.1 seconds of silence are enough, otherwise it waits up to 3.6. It is still wrong sometimes, so being wrong has to be cheap: whoever goes on talking is not interrupted, both parts become one answer, and from then on the interviewer waits longer for this person.',
        ],
      },
      proof:
        'Most recognisers clean every “um” away, and then there is nothing left to practise. In recordings of real meetings people said it 91 times. Each window is one of them, lit if it was heard. Seven more were heard where there was none.',
      facts: [
        {
          value: '1.8 s',
          text: 'from your last word to the first sound of the interviewer, with the pause that shows you have finished',
        },
        { value: '83%', text: 'of 246 verdicts were the same as a person’s' },
        { value: '0', text: 'recordings leave the server, and it needs no graphics card' },
      ],
      layers: [
        { name: 'Browser', text: 'SvelteKit: a long word is set wide, a loud one heavy' },
        { name: 'Line', text: 'WebSockets carry the sound, also to whoever listens in' },
        {
          name: 'Ear and voice',
          text: 'ONNX Runtime on an ordinary processor: whose turn it is, and every “um”',
        },
        {
          name: 'Judge',
          text: 'Which points were made. Claude, if it is used, gets text and never sound',
        },
        {
          name: 'PostgreSQL',
          text: 'Answers and recordings. Delete a person, and the voice is gone, too',
        },
      ],
      pictures: [
        'The room, and your words while you say them',
        'A whole class on one board',
        'Listening in, with a button to ask something yourself',
        'What should be answered again today',
      ],
    },
    ar: {
      line: 'تدرّب على المقابلة بصوت عالٍ',
      pitch:
        'تتحدث في الميكروفون. ويسمع المُحاور متى انتهيت، ويسأل مرة أخرى حين ينقص شيء. ثم يشير التقرير إلى كلماتك أنت، وتعود الإجابات الضعيفة حتى تنجح. ويمكن للمعلم أن يفتح غرفة لكل طالب في الصف، ويستمع مباشرة، ويسأل بصوته.',
      form: 'سبعة بيوت، يرتفع كل منها بقدر ما يعلو الصوت في أثناء الجواب.',
      hard: {
        title: 'دور مَن الآن؟',
        text: [
          'يتوقف الناس في منتصف الجملة ليفكروا، ولا أحد يقول «انتهيت». والانتظار الثابت خطأ في الحالتين: بعد ثانية واحدة يقاطعهم الجهاز، وبعد ثلاث ثوانٍ تبدو المحادثة ميتة.',
          'يستمع نموذج صغير إلى آخر ثماني ثوانٍ ويقول كم تبدو الجملة منتهية. إن كان متأكداً تكفي 1.1 ثانية من الصمت، وإلا انتظر حتى 3.6 ثانية. ومع ذلك يخطئ أحياناً، فيجب أن يكون الخطأ رخيصاً: من يواصل الكلام لا يُقاطَع، ويصبح الجزآن جواباً واحداً، ومنذ ذلك الحين ينتظر المُحاور هذا الشخص مدة أطول.',
        ],
      },
      proof:
        'تحذف معظم برامج التعرّف على الكلام كل «أممم»، فلا يبقى شيء يُتدرَّب عليه. في تسجيلات اجتماعات حقيقية قالها الناس 91 مرة. كل نافذة واحدة منها، وهي مضاءة إن سُمعت. وسُمعت سبع أخرى لم يقلها أحد.',
      facts: [
        {
          value: '1.8 ثانية',
          text: 'من كلمتك الأخيرة إلى أول صوت من المُحاور، ومعها الصمت الذي يدل على أنك انتهيت',
        },
        { value: '83%', text: 'من 246 حكماً كانت مطابقة لحكم إنسان' },
        { value: '0', text: 'تسجيلات تغادر الخادم، وهو لا يحتاج إلى بطاقة رسوميات' },
      ],
      layers: [
        { name: 'المتصفح', text: 'SvelteKit: الكلمة الطويلة عريضة والعالية سميكة' },
        { name: 'الخط', text: 'ينقل WebSocket الصوت، ولمن يستمع أيضاً' },
        {
          name: 'الأذن والصوت',
          text: 'ONNX Runtime على معالج عادي: دور مَن الآن، وكل «أممم»',
        },
        {
          name: 'الحَكَم',
          text: 'أي النقاط ذُكرت. وإن استُخدم Claude فهو يحصل على نص لا على صوت',
        },
        { name: 'PostgreSQL', text: 'الأجوبة والتسجيلات. احذف شخصاً فيختفي صوته أيضاً' },
      ],
      pictures: [
        'الغرفة وكلماتك وأنت تقولها',
        'صف كامل على لوحة واحدة',
        'الاستماع إلى غرفة، مع زر لتسأل بنفسك',
        'ما ينبغي أن يُجاب عنه اليوم مرة أخرى',
      ],
    },
  },
  sufra: {
    name: 'Sufra',
    short: 'Sufra',
    arabic: 'سفرة',
    repos: {
      api: `${github}/Restaurant-POS-QR-Ordering-be`,
      web: `${github}/Restaurant-POS-QR-Ordering-fe`,
    },
    pictures: ['till', 'cut', 'tongues', 'tax'],
    proof: [{ lit: 100, of: 100 }],
    en: {
      line: 'When the internet goes, dinner goes on',
      pitch:
        'Till, kitchen screen and a menu on the guest’s phone, for a restaurant in Dubai. Without a connection the orders still reach the kitchen, and every guest still gets a tax invoice with 5% VAT and the right number. When the line is back, everything finds its way to the server by itself.',
      form: 'The table is laid, with a white cloth, a blue hem and a brass dome. Sufra is the cloth that families eat on together.',
      hard: {
        title: 'Two tills, one table, no line',
        text: [
          'Without a connection two people do things that do not fit together: one till cancels a plate, and the other one writes the bill for it. The clocks of the tablets are minutes apart. And a tax invoice needs the next number while there is nobody to ask for it.',
          'So nobody edits an order. Every device writes down what it did, in a signed journal of its own, and keeps a copy of everybody else’s. From the same journals all of them work out the same table, and each till counts its invoices in a row of its own. If one falls into the water, the kitchen screen still has them.',
        ],
      },
      proof:
        '10,000 made-up evenings: lines are cut with messages on the way, clocks are up to two minutes apart, and on every third evening a till dies for good. Each window is a hundred of them. Lit: no plate, no number and no fils was missing.',
      facts: [
        {
          value: '70 ms',
          text: 'from the till to the kitchen with the server switched off. With the server it is 60',
        },
        {
          value: '267,670',
          text: 'tax invoices in those evenings, and not one number missing in between',
        },
        { value: '8 MB', text: 'is the whole program. It needs no database and 12 MB of memory' },
      ],
      layers: [
        { name: 'Browser', text: 'Preact and IndexedDB: till, kitchen, guest menu and office' },
        { name: 'Tablets', text: 'WebRTC: they talk to each other when the server is silent' },
        {
          name: 'Rules',
          text: 'One library in Rust, on the server and as WebAssembly on the till',
        },
        { name: 'Server', text: 'axum: checks every signature and passes on what is new' },
        { name: 'redb', text: 'One file with the journals, in which nothing is ever changed' },
      ],
      pictures: [
        'The hall: every plate on its table, and how long it still takes',
        'The plug is pulled, and the server hears nothing',
        'One ticket for five cooks, each in their own language',
        'A tax invoice that did not have to wait',
      ],
    },
    ar: {
      line: 'ينقطع الإنترنت ويستمر العشاء',
      pitch:
        'صندوق وشاشة مطبخ وقائمة طعام على هاتف الضيف، لمطعم في دبي. تصل الطلبات إلى المطبخ حتى من دون اتصال، ويحصل كل ضيف على فاتورة ضريبية بنسبة 5% وبالرقم الصحيح. وحين يعود الخط يصل كل شيء إلى الخادم من تلقاء نفسه.',
      form: 'المائدة جاهزة: مفرش أبيض بحافة زرقاء وغطاء من نحاس. والسفرة هي ما تجتمع حوله العائلة.',
      hard: {
        title: 'صندوقان وطاولة واحدة بلا اتصال',
        text: [
          'من دون اتصال يفعل شخصان أشياء لا تتوافق: صندوق يلغي طبقاً، والآخر يكتب فاتورته. وساعات الأجهزة متباعدة بدقائق. والفاتورة الضريبية تحتاج إلى الرقم التالي وليس هناك من يُسأل عنه.',
          'لذلك لا يعدّل أحد طلباً. يكتب كل جهاز ما فعله في سجل موقّع خاص به، ويحتفظ بنسخة من سجلات الآخرين. ومن السجلات نفسها تستنتج الأجهزة كلها الطاولة نفسها، ويعدّ كل صندوق فواتيره في سلسلة خاصة به. وإن سقط أحدها في الماء بقيت فواتيره لدى شاشة المطبخ.',
        ],
      },
      proof:
        '10,000 أمسية مختلقة: تنقطع الخطوط والرسائل في الطريق، وتختلف الساعات حتى دقيقتين، وفي أمسية من كل ثلاث يتعطل صندوق نهائياً. كل نافذة مئة أمسية. والمضاءة: لم ينقص طبق ولا رقم ولا فلس.',
      facts: [
        {
          value: '70 ملّي ثانية',
          text: 'من الصندوق إلى المطبخ والخادم مطفأ. ومع الخادم 60',
        },
        { value: '267,670', text: 'فاتورة ضريبية في تلك الأمسيات، ولم ينقص بينها رقم واحد' },
        {
          value: '8 MB',
          text: 'هو حجم البرنامج كله. لا يحتاج إلى قاعدة بيانات، وتكفيه 12 ميغابايت من الذاكرة',
        },
      ],
      layers: [
        { name: 'المتصفح', text: 'Preact وIndexedDB: الصندوق والمطبخ وقائمة الضيف والمكتب' },
        { name: 'الأجهزة', text: 'WebRTC: يتحدث بعضها إلى بعض حين يصمت الخادم' },
        {
          name: 'القواعد',
          text: 'مكتبة واحدة بلغة Rust، على الخادم وبصيغة WebAssembly على الصندوق',
        },
        { name: 'الخادم', text: 'axum: يفحص كل توقيع ويمرر الجديد' },
        { name: 'redb', text: 'ملف واحد فيه السجلات، ولا يُغيَّر فيه شيء أبداً' },
      ],
      pictures: [
        'الصالة: كل طبق على طاولته، وكم بقي له',
        'سُحب القابس، والخادم لا يسمع شيئاً',
        'تذكرة واحدة لخمسة طهاة، كل بلغته',
        'فاتورة ضريبية لم تضطر إلى الانتظار',
      ],
    },
  },
  sama: {
    name: 'Sama',
    short: 'Sama',
    arabic: 'سماء',
    repos: {
      api: `${github}/Flight-Booking-System-be`,
      web: `${github}/Flight-Booking-System-fe`,
    },
    pictures: ['start', 'seats', 'map', 'fleet'],
    proof: [{ lit: 29, of: 29 }],
    en: {
      line: 'Which side has the sunset?',
      pitch:
        'An airline with 71 aircraft and 53 cities that shows you the sky before you choose a seat: on which side the sun goes down, when the moon comes up, who sees Mount Everest. Behind it is everything from the fare to the boarding pass, and a desk where flights are delayed and cancelled, with all that follows from it.',
      form: 'A control tower, and an aircraft that has just left. Sama means sky.',
      hard: {
        title: 'The bank does not answer',
        text: [
          '24 people fight for the same seats, and the bank loses every second answer. Nobody knows then whether the money was taken. And twice a second the server is killed.',
          'A seat is a row with the flight and the seat as its key, so whoever writes it first has it. A payment is written down before the bank is asked, under a key of its own, and asked about under the same key until there is an answer. The tickets and the errand “take the money” go to the disk together, or not at all.',
        ],
      },
      proof:
        'In twelve seconds of such a sale the real program was killed 29 times. Each window is one of them, and lit, because it came back and went on. In the end no seat had two owners, and our books and those of the bank said the same: AED 1,133,050.',
      facts: [
        {
          value: '15 s',
          text: 'is how far sunrise and sunset are off on average, against the tables of the US Naval Observatory',
        },
        { value: '3 ms', text: 'for a search, with the sky of every flight in it' },
        {
          value: '101',
          text: 'mountains, rivers, islands and cities are announced, with their minute and their side',
        },
      ],
      layers: [
        {
          name: 'Browser',
          text: 'Vue: the sky as a picture, the cabin, and a globe with every flight',
        },
        { name: 'API', text: 'Rust and axum: fares, seats, payments and the day of departure' },
        {
          name: 'Airline',
          text: 'A library without a clock: sun, moon, timetable and who flies what',
        },
        { name: 'Bank', text: 'Difficult on purpose: it is slow, says no and loses answers' },
        { name: 'SQLite', text: 'One file for the airline, and another one for the bank' },
      ],
      pictures: [
        'Tomorrow’s way to London, with the sunset on the left',
        'The cabin, and the view from both sides of it',
        'Who is in the air, and where it is night',
        'One line for every aircraft, in the colours of its sky',
      ],
    },
    ar: {
      line: 'على أي جانب يكون الغروب؟',
      pitch:
        'شركة طيران لها 71 طائرة و53 مدينة، تُريك السماء قبل أن تختار مقعدك: على أي جانب تغرب الشمس، ومتى يطلع القمر، ومن يرى جبل إيفرست. ووراء ذلك كل شيء من السعر إلى بطاقة الصعود، ومكتب تُؤخَّر فيه الرحلات وتُلغى بكل ما يترتب على ذلك.',
      form: 'برج مراقبة، وطائرة أقلعت للتو نحو السماء.',
      hard: {
        title: 'المصرف لا يجيب',
        text: [
          'يتنافس 24 شخصاً على المقاعد نفسها، ويضيع جواب من كل جوابين يرسلهما المصرف. ولا أحد يعرف عندئذ هل أُخذ المال. ومرتين في الثانية يُوقَف الخادم قسراً.',
          'المقعد سطر مفتاحه الرحلة ورقم المقعد، فمن يكتبه أولاً يملكه. وتُسجَّل الدفعة قبل سؤال المصرف بمفتاح خاص بها، ويُعاد السؤال عنها بالمفتاح نفسه حتى يأتي الجواب. وتُكتب التذاكر ومهمة «خذ المال» على القرص معاً، أو لا تُكتب أبداً.',
        ],
      },
      proof:
        'في اثنتي عشرة ثانية من بيع كهذا أُوقف البرنامج الحقيقي 29 مرة. كل نافذة واحدة منها، وهي مضاءة لأنه عاد وواصل. وفي النهاية لم يكن لأي مقعد مالكان، وقالت دفاترنا ودفاتر المصرف الرقم نفسه: 1,133,050 درهماً.',
      facts: [
        {
          value: '15 ثانية',
          text: 'هي متوسط الخطأ في الشروق والغروب مقارنة بجداول المرصد البحري الأمريكي',
        },
        { value: '3 ملّي ثانية', text: 'لعملية بحث، ومعها سماء كل رحلة' },
        { value: '101', text: 'من الجبال والأنهار والجزر والمدن يُعلن عنها بدقيقتها وجانبها' },
      ],
      layers: [
        { name: 'المتصفح', text: 'Vue: السماء صورةً، والمقصورة، وكرة أرضية بكل الرحلات' },
        { name: 'الخادم', text: 'Rust وaxum: الأسعار والمقاعد والمدفوعات ويوم السفر' },
        {
          name: 'الشركة',
          text: 'مكتبة بلا ساعة: الشمس والقمر والجدول وأي طائرة تطير إلى أين',
        },
        { name: 'المصرف', text: 'صعب عن قصد: بطيء ويرفض ويضيّع الأجوبة' },
        { name: 'SQLite', text: 'ملف للشركة وملف آخر للمصرف' },
      ],
      pictures: [
        'الطريق إلى لندن غداً، والغروب على اليسار',
        'المقصورة والمنظر من جانبيها',
        'من في الجو الآن، وأين الليل',
        'خط لكل طائرة بألوان سمائها',
      ],
    },
  },
  khayt: {
    name: 'Khayt',
    short: 'Khayt',
    arabic: 'خيط',
    repos: {
      api: `${github}/SaaS-Laundry-Management-System_backend`,
      web: `${github}/SaaS-Laundry-Management-System_frontend`,
    },
    pictures: ['start', 'table', 'floor', 'round'],
    proof: [
      {
        lit: 100,
        of: 100,
        value: '7,095',
        en: 'with a drum for every customer',
        ar: 'بغسالة لكل زبون',
      },
      { lit: 21, of: 100, value: '1,513', en: 'when strangers share', ar: 'حين يتشارك الغرباء' },
    ],
    en: {
      line: 'A laundry in which nothing gets lost',
      pitch:
        'Software for a laundry in Dubai. Every shirt gets a small sewn mark, once, for life, and a phone reads forty of them at a time. So strangers can share a drum, and every order still comes home complete. The counter knows when it will be ready, the van gets its round, and the customer a link in English or Arabic.',
      form: 'A reel of red thread, and seams around the house. Khayt means thread: linen used to be marked with a few red stitches.',
      hard: {
        title: 'Why most drums turn half empty',
        text: [
          'A paper tag belongs to a bag, not to a shirt. So a careful laundry washes every customer alone, and its drums turn half empty. A careless one does not, and a sleeve goes home with somebody else.',
          'A sewn mark stays on the shirt, but it has to be read when it is turned, creased and half in the shade. The reader is written in Rust without any library and runs in the browser of the phone, so no picture leaves it. In 4,800 pictures, tilted, bent and out of focus, it took one mark for another a single time.',
        ],
      },
      proof:
        'Twelve practice laundries, three and a half days each, 18,322 pieces. So many loads did they wash:',
      facts: [
        { value: '54 ms', text: 'to read forty marks in one picture, on a laptop' },
        { value: '1', text: 'of 2,482 finished orders was later than promised' },
        { value: '24 KB', text: 'is the reader that a phone has to load' },
      ],
      layers: [
        {
          name: 'Browser',
          text: 'Solid: counter, floor, table, van, and the link of the customer',
        },
        { name: 'Reader', text: 'Rust as WebAssembly, in the browser of every phone' },
        { name: 'API', text: 'axum: who may do what, and what is written down' },
        { name: 'Floor', text: 'What may share water, in which drum, and until when it can wait' },
        { name: 'SQLite', text: 'A file for every laundry' },
      ],
      pictures: [
        'The first page, in cross-stitch',
        'The camera moves over the pile, and orders come together',
        'The drums, and what they would have been with one for every customer',
        'A van on the real streets of Dubai',
      ],
    },
    ar: {
      line: 'مغسلة لا يضيع فيها شيء',
      pitch:
        'برنامج لمغسلة في دبي. تحصل كل قطعة على علامة صغيرة مخيطة، مرة واحدة وإلى الأبد، ويقرأ الهاتف أربعين منها دفعة واحدة. فيمكن لثياب الغرباء أن تتشارك الغسالة، ويعود كل طلب كاملاً. يعرف الاستقبال متى يجهز، وتحصل الشاحنة على جولتها، والزبون على رابط بالعربية أو الإنجليزية.',
      form: 'بكرة خيط أحمر، ودرزات حول المبنى. فقديماً كان الكتان يُعلَّم ببضع غرز حمراء كي لا يضيع.',
      hard: {
        title: 'لماذا تدور معظم الغسالات نصف فارغة',
        text: [
          'البطاقة الورقية تخص الكيس لا القميص. لذلك تغسل المغسلة الحريصة ثياب كل زبون وحدها، فتدور غسالاتها نصف فارغة. أما غير الحريصة فلا تفعل، ويذهب قميص إلى بيت غير بيته.',
          'العلامة المخيطة تبقى على القميص، لكن يجب أن تُقرأ وهي مقلوبة ومجعّدة ونصفها في الظل. كُتب القارئ بلغة Rust من دون أي مكتبة ويعمل في متصفح الهاتف، فلا تغادره أي صورة. وفي 4,800 صورة مائلة ومنحنية وغير واضحة أخطأ بين علامتين مرة واحدة فقط.',
        ],
      },
      proof:
        'اثنتا عشرة مغسلة تدريبية، ثلاثة أيام ونصف لكل منها، و18,322 قطعة. وهذا عدد الغسلات التي احتاجتها:',
      facts: [
        { value: '54 ملّي ثانية', text: 'لقراءة أربعين علامة في صورة واحدة على حاسوب محمول' },
        { value: '1', text: 'من 2,482 طلباً منجزاً تأخر عن موعده' },
        { value: '24 KB', text: 'هو حجم القارئ الذي يحمّله الهاتف' },
      ],
      layers: [
        { name: 'المتصفح', text: 'Solid: الاستقبال والغسالات والطاولة والشاحنة ورابط الزبون' },
        { name: 'القارئ', text: 'Rust بصيغة WebAssembly في متصفح كل هاتف' },
        { name: 'الخادم', text: 'axum: من يحق له ماذا، وما الذي يُسجَّل' },
        { name: 'الغسالات', text: 'ما الذي يُغسل معاً، وفي أي غسالة، وإلى متى يمكنه الانتظار' },
        { name: 'SQLite', text: 'ملف لكل مغسلة' },
      ],
      pictures: [
        'الصفحة الأولى مطرّزة بالغرز',
        'تمر الكاميرا فوق الكومة فتجتمع الطلبات',
        'الغسالات، وكم كانت ستكون بغسالة لكل زبون',
        'شاحنة في شوارع دبي الحقيقية',
      ],
    },
  },
  barid: {
    name: 'Barid',
    short: 'Barid',
    arabic: 'بريد',
    repos: {
      api: `${github}/Event-Driven-Workflow-Automation-Engine-BE`,
      web: `${github}/Event-Driven-Workflow-Automation-Engine-FE`,
    },
    pictures: ['wall', 'run', 'dead', 'edit'],
    proof: [{ lit: 80, of: 80 }],
    en: {
      line: 'An order comes in, the rest happens by itself',
      pitch:
        'Charge the card, ask the manager if it is a big order, call the courier, wait for the parcel, say thank you. You hang these stations on a wall and join them with tubes, and from then on every order flies through by itself. It also arrives when the bank is closed for an hour, or when the server loses its power on the way.',
      form: 'Two houses joined by glass tubes, and a red letter box in front of them. Barid means post.',
      hard: {
        title: 'Did the bank take the money?',
        text: [
          'A request goes out, and no answer comes. Perhaps it never arrived and has to be sent again. Perhaps only the answer was lost, and sending it again charges the card a second time. From here the two look the same.',
          'So Barid writes down that it is going to ask before it asks, and the request carries a key that stays the same at every attempt, also after a restart. An order is a list of facts, and where it stands is worked out from the list. The lights can go out at any moment: in one example they go out twelve times, and the card is charged once.',
        ],
      },
      proof:
        '80 orders, a bank that fails three times out of ten, half of them after it has taken the money, and a program that is killed eight times meanwhile. Each window is an order. Lit: everything was done, and only once.',
      facts: [
        {
          value: '4,173',
          text: 'orders a second on a laptop, each of them on the disk before the answer goes out',
        },
        {
          value: '1,500',
          text: 'made-up workflows lose their memory up to twelve times each in a test, and still arrive',
        },
        {
          value: '1',
          text: 'program does all of it, without a queue, a cache or a worker next to it',
        },
      ],
      layers: [
        {
          name: 'Browser',
          text: 'Solid: the wall, the tubes, and a slider that plays an order back',
        },
        {
          name: 'Rehearsal',
          text: 'The same engine as WebAssembly, for what is not published yet',
        },
        { name: 'Server', text: 'axum: 202 means that it is on the disk' },
        {
          name: 'Engine',
          text: 'From what has happened to what happens next, with 14 kinds of stations',
        },
        { name: 'SQLite', text: 'A file for every office, and one thread that writes in it' },
      ],
      pictures: [
        'Send an order, and watch it fly',
        'One order, forwards and backwards',
        'What could not be delivered, and a button to send it on',
        'The editor: what is sent, how often, and which way leads where',
      ],
    },
    ar: {
      line: 'يصل الطلب، والباقي يحدث من تلقاء نفسه',
      pitch:
        'اسحب المبلغ من البطاقة، واسأل المدير إن كان الطلب كبيراً، واتصل بشركة التوصيل، وانتظر الطرد، ثم اشكر الزبون. تعلّق هذه المحطات على جدار وتصل بينها بأنابيب، ومن ثم يطير كل طلب عبرها من تلقاء نفسه. ويصل أيضاً حين يُغلق المصرف ساعة، أو حين تنقطع الكهرباء عن الخادم في الطريق.',
      form: 'مبنيان تصل بينهما أنابيب من زجاج، وأمامهما صندوق بريد أحمر.',
      hard: {
        title: 'هل أخذ المصرف المال؟',
        text: [
          'يخرج السؤال ولا يأتي جواب. ربما لم يصل أبداً ويجب إرساله مرة أخرى. وربما ضاع الجواب وحده، وإرساله مرة أخرى يسحب المبلغ مرتين. ومن هنا تبدو الحالتان متشابهتين.',
          'لذلك يكتب بريد أنه سيسأل قبل أن يسأل، ويحمل السؤال مفتاحاً يبقى نفسه في كل محاولة، حتى بعد إعادة التشغيل. والطلب قائمة من الوقائع، ومنها يُستنتج أين وصل. ويمكن أن تنطفئ الأضواء في أي لحظة: في أحد الأمثلة تنطفئ اثنتي عشرة مرة، ويُسحب المبلغ مرة واحدة.',
        ],
      },
      proof:
        '80 طلباً، ومصرف يفشل ثلاث مرات من كل عشر، نصفها بعد أن أخذ المال، وبرنامج يُوقَف قسراً ثماني مرات في الأثناء. كل نافذة طلب. والمضاءة: تم كل شيء، ومرة واحدة فقط.',
      facts: [
        {
          value: '4,173',
          text: 'طلباً في الثانية على حاسوب محمول، وكل منها على القرص قبل أن يخرج الجواب',
        },
        {
          value: '1,500',
          text: 'مسار مختلق يفقد كل منها ذاكرته حتى اثنتي عشرة مرة في اختبار، ويصل مع ذلك',
        },
        { value: '1', text: 'برنامج واحد يفعل كل ذلك، بلا طابور ولا ذاكرة مؤقتة بجانبه' },
      ],
      layers: [
        { name: 'المتصفح', text: 'Solid: الجدار والأنابيب، ومؤشر يعيد عرض رحلة الطلب' },
        { name: 'التجربة', text: 'المحرك نفسه بصيغة WebAssembly لما لم يُنشر بعد' },
        { name: 'الخادم', text: 'axum: الرمز 202 يعني أن الطلب على القرص' },
        { name: 'المحرك', text: 'مما حدث إلى ما يحدث بعده، مع 14 نوعاً من المحطات' },
        { name: 'SQLite', text: 'ملف لكل مكتب، وخيط واحد يكتب فيه' },
      ],
      pictures: [
        'أرسل طلباً وشاهده يطير',
        'طلب واحد إلى الأمام وإلى الوراء',
        'ما لم يمكن تسليمه، وزر يرسله من جديد',
        'المحرر: ما الذي يُرسل، وكم مرة، وإلى أين يقود كل طريق',
      ],
    },
  },
  baqala: {
    name: 'Baqala',
    short: 'Baqala',
    arabic: 'بقالة',
    repos: {
      api: `${github}/Quick-Commerce-Grocery-BE`,
      web: `${github}/Quick-Commerce-Grocery-FE`,
    },
    pictures: ['home', 'plan', 'dispatch', 'slots'],
    proof: [
      {
        lit: 64,
        of: 100,
        value: '63.5%',
        en: 'one bag for each rider, in turn',
        ar: 'كيس لكل سائق بالدور',
      },
      { lit: 96, of: 100, value: '95.9%', en: 'by the plan', ar: 'حسب الخطة' },
    ],
    en: {
      line: 'Groceries at the door when they were promised',
      pitch:
        'A shop in Karama that no customer ever enters. Six people walk between the shelves with other people’s lists, and scooters come and go at the back door. Baqala knows where every bottle lies and when it expires, which hours can still be sold, and who should ride where with what.',
      form: 'The grocery at the corner, with a striped awning and fruit outside. In the Gulf it is called a baqala. On the roof stands a bag that is ready to go.',
      hard: {
        title: 'Who rides where?',
        text: [
          'The obvious way is to give every packed bag to the rider who has waited longest. Then two of them ride to the same street, one behind the other, and when it rains more than half of the orders are late.',
          'Baqala looks at up to ten orders and eight riders at once, tries every trip with one, two or three bags, and finds the way to share them out that costs the least. That is the best plan there is and not a good guess: a test compares it with all the others. It takes less than a millisecond, so there is a new one whenever something happens.',
        ],
      },
      proof:
        'The same days twice, with the same customers, the same riders and the same weather. So many orders were on time:',
      facts: [
        { value: '14.1', text: 'minutes to the door. One bag for each rider needs 32.2' },
        {
          value: '23',
          text: 'bottles are left and 60 people want one: 23 get a basket, and 37 a clear no',
        },
        {
          value: '48',
          text: 'copies of the store live through the next three hours when somebody asks “what if”, in half a second',
        },
      ],
      layers: [
        { name: 'Browser', text: 'React: the office, the shop, and phones for pickers and riders' },
        { name: 'Pictures', text: 'Streets on a canvas, and goods that were painted with WebGPU' },
        { name: 'Server', text: 'axum, and a stream that tells only what has changed' },
        { name: 'Store', text: 'No clock, no disk, no network: the same seed gives the same day' },
        { name: 'SQLite', text: 'The book, in which every unit that moves is a line' },
      ],
      pictures: [
        'The evening at a glance: who is on the road, and what needs a decision',
        'The shelves from above, with everybody who is picking',
        'Every trip, on the map and on the clock',
        'An hour is full when no round has room for one more door',
      ],
    },
    ar: {
      line: 'البقالة عند الباب في الموعد الموعود',
      pitch:
        'متجر في الكرامة لا يدخله أي زبون. يمشي ستة أشخاص بين الرفوف بقوائم غيرهم، وتأتي الدراجات وتذهب من الباب الخلفي. يعرف بقالة أين توجد كل زجاجة ومتى تنتهي صلاحيتها، وأي الساعات ما زالت تُباع، ومن يذهب إلى أين وبماذا.',
      form: 'بقالة الزاوية بمظلتها المخططة وفاكهتها أمام الباب، وعلى السطح كيس جاهز للانطلاق.',
      hard: {
        title: 'من يذهب إلى أين؟',
        text: [
          'الطريقة البديهية أن يُعطى كل كيس جاهز للسائق الذي انتظر أطول مدة. فيذهب اثنان إلى الشارع نفسه واحداً خلف الآخر، وحين تمطر يتأخر أكثر من نصف الطلبات.',
          'ينظر بقالة إلى ما يصل إلى عشرة طلبات وثمانية سائقين معاً، ويجرّب كل رحلة بكيس أو كيسين أو ثلاثة، ويجد التوزيع الأقل كلفة. وهذه أفضل خطة ممكنة لا تخمين جيد: يقارنها اختبار بكل الخطط الأخرى. ولا يستغرق ذلك جزءاً من الألف من الثانية، فتُوضع خطة جديدة كلما حدث شيء.',
        ],
      },
      proof:
        'الأيام نفسها مرتين، بالزبائن أنفسهم والسائقين أنفسهم والطقس نفسه. وهذه نسبة الطلبات التي وصلت في موعدها:',
      facts: [
        { value: '14.1', text: 'دقيقة إلى الباب. أما كيس لكل سائق فيحتاج إلى 32.2' },
        {
          value: '23',
          text: 'زجاجة بقيت و60 شخصاً يريدونها: يحصل 23 على سلة، و37 على «لا» واضحة',
        },
        {
          value: '48',
          text: 'نسخة من المتجر تعيش الساعات الثلاث القادمة حين يسأل أحدهم «ماذا لو»، في نصف ثانية',
        },
      ],
      layers: [
        { name: 'المتصفح', text: 'React: المكتب والمتجر وهواتف العاملين والسائقين' },
        { name: 'الصور', text: 'شوارع على اللوحة، وبضائع رُسمت باستخدام WebGPU' },
        { name: 'الخادم', text: 'axum، مع بث لا يقول إلا ما تغيّر' },
        { name: 'المتجر', text: 'بلا ساعة ولا قرص ولا شبكة: البذرة نفسها تعطي اليوم نفسه' },
        { name: 'SQLite', text: 'الدفتر، وفيه سطر لكل قطعة تتحرك' },
      ],
      pictures: [
        'المساء في نظرة: من في الطريق، وما الذي يحتاج إلى قرار',
        'الرفوف من الأعلى، ومعها كل من يجمع الطلبات',
        'كل رحلة على الخريطة وعلى الساعة',
        'تمتلئ الساعة حين لا تتسع أي جولة لباب آخر',
      ],
    },
  },
  luqma: {
    name: 'Luqma',
    short: 'Luqma',
    arabic: 'لقمة',
    repos: {
      api: `${github}/Food-Delivery-Platform-BE`,
      web: `${github}/Food-Delivery-Platform-FE`,
    },
    pictures: ['evening', 'order', 'kitchens', 'admin'],
    proof: [{ lit: 84, of: 100 }],
    en: {
      line: 'Dinner, followed up to the right floor',
      pitch:
        'Food delivery for Dubai Marina, where the last part of every ride goes upwards. Customers, restaurants, riders and the admin each have a website with a login of their own, and behind it they meet in the same city. On the first page three phones play an evening next to each other.',
      form: 'The way of one order: along the street, up in the lift, to a door on the 13th floor. Luqma means bite.',
      hard: {
        title: 'The scooter that drove through a house',
        text: [
          'Between towers a phone hears the satellites by way of some facade. Half of the time it is wrong by seven metres or more, and for a while always in the same direction. Draw the riders where their phones say, and they ride through living rooms.',
          'So Luqma keeps up to 28 guesses, each of them a place on a street. They ride on, split at every crossing, and every report decides which of them are still likely. In a tower there are no satellites, but the air gets thinner with every floor, and a phone can measure that. So the customer sees the lift go up.',
        ],
      },
      proof:
        'Twelve made-up days with 3,648 orders. Each window is one order in a hundred. Lit: it came within the few minutes that the customer had been told at the start.',
      facts: [
        {
          value: '2.6 m',
          text: 'is how far the scooter on the map is off, where the phone is off by 6.8 m',
        },
        {
          value: '187',
          text: 'towers to order to, among 1,921 buildings of the real Dubai Marina',
        },
        { value: '2 ms', text: 'until a tap is answered, with a hundred cities on one laptop' },
      ],
      layers: [
        { name: 'Browser', text: 'Svelte: four websites and a stage, with the city in WebGL' },
        { name: 'Line', text: 'One WebSocket for each app, which hears only what it needs to' },
        {
          name: 'City',
          text: 'Rust: kitchens, riders and towers. The same seed, the same evening',
        },
        { name: 'Tracker', text: '28 guesses on the streets, and the air pressure in the lift' },
        { name: 'SQLite', text: 'The city now and then, and every command before it is answered' },
      ],
      pictures: [
        'An evening on three phones: customer, kitchen and rider',
        'The way of one order, as the customer sees it',
        'Kitchens by the minutes to your floor, the lift included',
        'The admin: every open order, and every rider on the map',
      ],
    },
    ar: {
      line: 'عشاء تتابعه حتى الطابق الصحيح',
      pitch:
        'توصيل طعام في مرسى دبي، حيث يصعد الجزء الأخير من كل رحلة إلى أعلى. للزبائن والمطاعم والسائقين والإدارة مواقع منفصلة، لكل منها تسجيل دخول خاص، وخلفها يلتقون في المدينة نفسها. وعلى الصفحة الأولى تعيش ثلاثة هواتف متجاورة أمسية كاملة.',
      form: 'طريق طلب واحد: على طول الشارع، ثم صعوداً بالمصعد إلى باب في الطابق الثالث عشر.',
      hard: {
        title: 'الدراجة التي مرّت عبر بيت',
        text: [
          'بين الأبراج تصل إشارة الأقمار إلى الهاتف بعد أن ترتد عن واجهة ما. في نصف الوقت يخطئ بسبعة أمتار أو أكثر، ويبقى الخطأ في الاتجاه نفسه لفترة. وإذا رُسم السائقون حيث تقول هواتفهم مرّوا عبر غرف الجلوس.',
          'لذلك يحتفظ لقمة بما يصل إلى 28 تخميناً، كل منها مكان على شارع. تمضي كلها إلى الأمام، وتتفرع عند كل تقاطع، ويقرر كل بلاغ أيها ما زال محتملاً. وفي البرج لا توجد أقمار، لكن الهواء يخفّ مع كل طابق، والهاتف يستطيع أن يقيس ذلك. فيرى الزبون المصعد وهو يصعد.',
        ],
      },
      proof:
        'اثنا عشر يوماً مختلقاً فيها 3,648 طلباً. كل نافذة طلب من كل مئة. والمضاءة: وصل ضمن الدقائق القليلة التي قيلت للزبون في البداية.',
      facts: [
        {
          value: '2.6 متر',
          text: 'هو خطأ موقع الدراجة على الخريطة، بينما يخطئ الهاتف بمقدار 6.8 متر',
        },
        { value: '187', text: 'برجاً يمكن الطلب إليها، بين 1,921 مبنى في مرسى دبي الحقيقي' },
        { value: '2 ملّي ثانية', text: 'حتى يأتي الرد على اللمسة، مع مئة مدينة على حاسوب واحد' },
      ],
      layers: [
        { name: 'المتصفح', text: 'Svelte: أربعة مواقع ومسرح، والمدينة مرسومة بـ WebGL' },
        { name: 'الخط', text: 'اتصال WebSocket لكل تطبيق، لا يسمع إلا ما يحتاج إليه' },
        { name: 'المدينة', text: 'Rust: مطابخ وسائقون وأبراج. البذرة نفسها تعطي الأمسية نفسها' },
        { name: 'المتابعة', text: '28 تخميناً على الشوارع، وضغط الهواء في المصعد' },
        { name: 'SQLite', text: 'المدينة بين حين وآخر، وكل أمر قبل الرد عليه' },
      ],
      pictures: [
        'أمسية على ثلاثة هواتف: الزبون والمطبخ والسائق',
        'طريق طلب واحد كما يراه الزبون',
        'مطابخ مرتبة بالدقائق إلى طابقك، والمصعد محسوب',
        'الإدارة: كل طلب مفتوح وكل سائق على الخريطة',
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

const without = (...slugs: Slug[]) => SLUGS.filter((slug) => !slugs.includes(slug));

/** One program with its data in a file beside it. */
const ONE_FILE: Slug[] = ['sufra', 'sama', 'khayt', 'barid', 'baqala', 'luqma'];

/** The browser side of the others is Angular, Vue, Svelte, Leptos, Solid, Preact and Flutter, or React alone. */
const REACT = without('mizan', 'sira', 'makhzan', 'ratib', 'daftar', 'nida', 'jawab', ...ONE_FILE);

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
  { name: 'Docker, GitHub Actions', used: 'all' },
  { name: 'PostgreSQL', used: without(...ONE_FILE) },
  {
    name: 'English and Arabic',
    en: 'English and Arabic, both directions',
    ar: 'العربية والإنجليزية بالاتجاهين',
    used: without('jawab', 'sama', 'barid', 'baqala', 'luqma'),
  },
  { name: 'TypeScript', used: without('ratib', 'nida') },
  { name: 'Tailwind CSS', used: without('mizan', 'nida', 'jawab', ...ONE_FILE) },
  {
    name: 'Property-based tests',
    en: 'Property-based tests',
    ar: 'اختبارات بخصائص عامة',
    used: without('sakan', 'rihla', 'jawab', 'sama'),
  },
  {
    name: 'Job queue',
    en: 'Job queue in the database',
    ar: 'طابور مهام داخل قاعدة البيانات',
    used: [...PYTHON, 'majlis', 'sira', 'makhzan', 'ratib', 'nida', 'masroof', 'thaman', 'sanad'],
  },
  { name: 'React', used: [...REACT, 'baqala'] },
  { name: 'TanStack Query', used: REACT },
  {
    name: 'Next.js',
    used: REACT.filter((slug) => !['majlis', 'masroof', 'thaman'].includes(slug)),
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
      'nida',
      'jawab',
      'sufra',
      'luqma',
    ],
  },
  {
    name: 'Claude API',
    used: [
      'sakan',
      'binaya',
      'sayyara',
      'safha',
      'hyperseo',
      'radar',
      'nisba',
      'kashif',
      'sira',
      'nida',
      'masroof',
      'sanad',
      'jawab',
    ],
  },
  { name: 'Python, FastAPI, Django', used: [...PYTHON, 'thaman', 'sanad', 'jawab'] },
  {
    name: 'Statistics',
    en: 'Statistics, machine learning',
    ar: 'الإحصاء وتعلّم الآلة',
    used: [
      'muzayada',
      'binaya',
      'hyperseo',
      'radar',
      'nisba',
      'kashif',
      'qanat',
      'makhzan',
      'masroof',
      'thaman',
      'sanad',
      'jawab',
      'luqma',
    ],
  },
  {
    name: 'Maps',
    en: 'Maps',
    ar: 'خرائط',
    used: ['sakan', 'rihla', 'sayyara', 'nida', 'thaman', 'sama', 'khayt', 'baqala', 'luqma'],
  },
  { name: 'Rust, axum', used: ['majlis', 'ratib', 'daftar', ...ONE_FILE] },
  {
    name: 'SQLite, redb',
    en: 'SQLite or redb, in one file',
    ar: 'SQLite أو redb في ملف واحد',
    used: ONE_FILE,
  },
  {
    name: 'WebAssembly',
    en: 'Rust in the browser (WebAssembly)',
    ar: 'Rust في المتصفح (WebAssembly)',
    used: ['ratib', 'sufra', 'khayt', 'barid'],
  },
  { name: 'Svelte, SvelteKit', used: ['makhzan', 'jawab', 'luqma'] },
  { name: 'Solid', used: ['daftar', 'khayt', 'barid'] },
  { name: 'Vue', used: ['sira', 'sama'] },
  { name: 'Preact', used: ['sanad', 'sufra'] },
  {
    name: 'ONNX Runtime',
    en: 'Models on our own server (ONNX)',
    ar: 'نماذج على خادمنا (ONNX)',
    used: ['sanad', 'jawab'],
  },
  { name: 'NestJS, Drizzle', used: ['sakan', 'rihla'] },
  { name: 'Stripe', used: ['rihla', 'sayyara'] },
  { name: 'Java, Spring Boot, Angular', used: ['mizan'] },
  { name: 'C#, .NET', used: ['sira'] },
  { name: 'Go', used: ['makhzan'] },
  { name: 'Elixir, Phoenix, Flutter', used: ['nida'] },
  { name: 'Kotlin, Ktor, React Native', used: ['masroof'] },
];
