import type { CaseStudyData } from "./types";

export const realEstateCommunityAppStudy: CaseStudyData = {
  slug: "real-estate-community-app",
  figmaNodeId: "404:1276",
  accentColor: "#0D0D0D",
  heroHeading: {
    en: "Making everyday community living simpler.",
    ar: "تسهيل الحياة المجتمعية اليومية.",
  },
  heroSubtitle: {
    en: "Sobha Realty — Community Management App",
    ar: "شوبا العقارية — تطبيق إدارة المجتمع السكني",
  },
  heroImage: "/assets/case-studies/real-estate-community-app/hero.png",
  overview: {
    en: "Expanding a sales-focused application into a connected platform for resident services, amenity bookings, service requests and access management.",
    ar: "توسيع تطبيق يركز على المبيعات ليصبح منصة متكاملة لخدمات السكان، وحجز المرافق، وطلبات الصيانة والخدمات، وإدارة الدخول.",
  },
  liveLabel: {
    en: "View on Live App",
    ar: "عرض التطبيق المباشر",
  },
  metadata: [
    {
      label: { en: "Client", ar: "العميل" },
      value: { en: "Sobha Realty", ar: "شوبا العقارية" },
    },
    {
      label: { en: "My Role", ar: "دوري" },
      value: { en: "UI/UX Designer", ar: "مصمم واجهة وتجربة المستخدم (UI/UX)" },
    },
    {
      label: { en: "Category", ar: "التصنيف" },
      value: {
        en: "Mobile UX/UI Design",
        ar: "تصميم تجربة وواجهة تطبيقات الجوال",
      },
    },
  ],
  sections: [
    {
      type: "text-block",
      eyebrow: { en: "Context", ar: "السياق" },
      heading: {
        en: "Supporting residents beyond the purchase.",
        ar: "دعم السكان لما بعد الشراء.",
      },
      paragraphs: [
        {
          en: "Originally focused on property discovery and sales enquiries, the application expanded to support residents after they move in.",
          ar: "انطلق التطبيق في الأصل للتركيز على استكشاف العقارات واستفسارات المبيعات، ثم توسع ليدعم السكان بشكل مستمر بعد انتقالهم للعيش في وحداتهم.",
        },
        {
          en: "The broader platform brings community services into one place, helping residents access the services they need throughout their time in the community.",
          ar: "تجمع المنصة الموسعة خدمات المجتمع السكني في مكان واحد، مما يتيح للسكان الوصول بسهولة إلى كل ما يحتاجونه طوال فترة إقامتهم.",
        },
      ],
      image: {
        src: "/assets/case-studies/real-estate-community-app/overview-lifestyle.png",
        alt: {
          en: "Resident holding smartphone showing the Sobha Realty community app home interface",
          ar: "أحد السكان يستخدم تطبيق شوبا العقارية لإدارة المجتمع السكني على هاتفه",
        },
        aspect: "wide",
      },
    },
    {
      type: "showcase",
      heading: {
        en: "Resident Home Experience",
        ar: "تجربة الشاشة الرئيسية للسكان",
      },
      description: {
        en: "A unified home hub surfaces quick actions, property summaries, upcoming bookings and community updates at a glance.",
        ar: "تجمع الشاشة الرئيسية الموحدة الإجراءات السريعة وملخصات الوحدة والحجوزات القادمة وتحديثات المجتمع في نظرة واحدة واضحة.",
      },
      columns: 2,
      images: [
        {
          src: "/assets/case-studies/real-estate-community-app/home-page-mockup.png",
          alt: {
            en: "Sobha Realty community app home screen top view",
            ar: "واجهة الشاشة الرئيسية لتطبيق مجتمع شوبا العقارية",
          },
          aspect: "auto",
          bgColor: "#F2EEEA",
        },
        {
          src: "/assets/case-studies/real-estate-community-app/home-scroll-mockup.png",
          alt: {
            en: "Sobha Realty community app home screen scrolled services view",
            ar: "عرض الخدمات السريعة في الشاشة الرئيسية لتطبيق شوبا العقارية",
          },
          aspect: "auto",
          bgColor: "#F2EEEA",
        },
      ],
    },
    {
      type: "text-block",
      eyebrow: {
        en: "Bringing three everyday resident journeys into focus.",
        ar: "التركيز على ثلاث رحلات يومية أساسية للسكان.",
      },
      heading: {
        en: "My Contribution",
        ar: "مساهمتي",
      },
      paragraphs: [
        {
          en: "Working alongside the Lead Designer, I contributed to the amenity booking, home automation and service request modules.",
          ar: "بالعمل جنباً إلى جنب مع المصمم الرئيسي، ساهمت في تصميم وحدات حجز المرافق، وأتمتة المنزل الذكي، وطلبات الصيانة والخدمات.",
        },
        {
          en: "My design work focused on organising information, making actions understandable and maintaining a consistent experience across these resident services.",
          ar: "تركز عملي التصميمي على تنظيم المعلومات، وتوضيح الإجراءات للمستخدم، والحفاظ على تجربة متسقة وسلسة عبر مختلف خدمات السكان.",
        },
      ],
      image: {
        src: "/assets/case-studies/real-estate-community-app/my-contribution.png",
        alt: {
          en: "Designer reviewing mobile user flows and interface screens at a workstation",
          ar: "المصمم يراجع مسارات المستخدم وواجهات التطبيق على شاشة العمل",
        },
        aspect: "wide",
      },
    },
    {
      type: "pillars",
      heading: {
        en: "A clearer approach to community services.",
        ar: "نهج أكثر وضوحاً لخدمات المجتمع.",
      },
      intro: {
        en: "Everyday tasks can involve detailed information, multiple choices and different steps. The design direction focused on making these services approachable through clear grouping, familiar interactions and visible feedback.",
        ar: "قد تتضمن المهام اليومية تفاصيل كثيرة وخيارات متعددة وخطوات متتابعة. لذلك ركز التوجه التصميمي على جعل هذه الخدمات سهلة الاستخدام عبر التنظيم الواضح والتفاعلات المألوفة والتغذية الراجعة المباشرة.",
      },
      items: [
        {
          title: { en: "Easy to find", ar: "سهولة الوصول" },
          description: {
            en: "Keep frequently used services accessible and clearly labelled.",
            ar: "إبقاء الخدمات الأكثر استخداماً في متناول اليد وبعناوين واضحة ومباشرة.",
          },
        },
        {
          title: { en: "Easy to follow", ar: "وضوح الخطوات" },
          description: {
            en: "Organise bookings, controls and requests into understandable steps.",
            ar: "تنظيم الحجوزات وأدوات التحكم والطلبات ضمن خطوات منطقية يسهل تتبعها.",
          },
        },
        {
          title: { en: "Consistent to use", ar: "اتساق الاستخدام" },
          description: {
            en: "Maintain familiar layouts and interactions across modules.",
            ar: "الحفاظ على تخطيطات وأنماط تفاعل مألوفة ومتناسقة عبر جميع وحدات التطبيق.",
          },
        },
      ],
    },
    {
      type: "showcase",
      heading: {
        en: "Amenity Booking",
        ar: "حجز المرافق",
      },
      description: {
        en: "From finding a space to planning a visit. Residents can explore community amenities, review availability and choose a suitable date and time slot. The journey brings booking details together before confirmation, supporting both free and paid amenities.",
        ar: "من استكشاف المساحة إلى التخطيط للزيارة. يمكن للسكان تصفح مرافق المجتمع، والتحقق من الأوقات المتاحة، واختيار التاريخ والوقت المناسبين، مع استعراض كافة التفاصيل قبل التأكيد للمرافق المجانية والمدفوعة على حد سواء.",
      },
      steps: [
        {
          number: "01",
          title: { en: "Explore amenities", ar: "استكشاف المرافق" },
          description: {
            en: "Browse available spaces and review relevant information.",
            ar: "تصفح المساحات والمرافق المتاحة ومراجعة التفاصيل ذات الصلة.",
          },
        },
        {
          number: "02",
          title: { en: "Choose a suitable time", ar: "اختيار الوقت المناسب" },
          description: {
            en: "Check availability and select a booking slot.",
            ar: "التحقق من التوافر واختيار الفترة الزمنية المناسبة للحجز.",
          },
        },
        {
          number: "03",
          title: { en: "Manage bookings", ar: "إدارة الحجوزات" },
          description: {
            en: "Review booking details and access upcoming and past bookings.",
            ar: "مراجعة تفاصيل الحجز والوصول السريع إلى الحجوزات القادمة والسابقة.",
          },
        },
      ],
      columns: 2,
      images: [
        {
          src: "/assets/case-studies/real-estate-community-app/amenity-mockup.png",
          alt: {
            en: "Amenity booking list and time-slot interface on iPhone mockup",
            ar: "شاشة حجز المرافق واختيار الأوقات المتاحة في التطبيق",
          },
          aspect: "square",
          bgColor: "#F2EEEA",
        },
        {
          src: "/assets/case-studies/real-estate-community-app/amenity-photo.png",
          alt: {
            en: "Resident selecting an amenity booking slot on mobile",
            ar: "أحد السكان يختار موعد حجز أحد المرافق عبر الجوال",
          },
          aspect: "square",
        },
      ],
    },
    {
      type: "showcase",
      heading: {
        en: "Home Automation",
        ar: "أتمتة المنزل الذكي",
      },
      description: {
        en: "Familiar controls for a connected home. The home automation module organises connected devices by floor and room, giving residents a clear starting point for managing their home. Dedicated controls support different tasks, from adjusting air-conditioning settings to managing lighting and curtains.",
        ar: "أدوات تحكم مألوفة لمنزل متصل. تنظم وحدة المنزل الذكي الأجهزة المتصلة حسب الطابق والغرفة لتمنح السكان نقطة بداية واضحة، مع أدوات مخصصة لضبط التكييف والتحكم في الإضاءة والستائر.",
      },
      steps: [
        {
          number: "01",
          title: { en: "Navigate by room", ar: "التنقل حسب الغرفة" },
          description: {
            en: "Find connected devices within the relevant floor and room.",
            ar: "الوصول إلى الأجهزة المتصلة بسهولة حسب الطابق والغرفة المحددة.",
          },
        },
        {
          number: "02",
          title: { en: "Adjust the environment", ar: "ضبط أجواء المنزل" },
          description: {
            en: "Manage air-conditioning temperature, mode and fan settings.",
            ar: "التحكم في درجة حرارة التكييف ووضع التشغيل وسرعة المروحة.",
          },
        },
        {
          number: "03",
          title: { en: "Control everyday comfort", ar: "التحكم بالراحة اليومية" },
          description: {
            en: "Switch lights, adjust brightness and operate connected curtains.",
            ar: "تشغيل الإضاءة وتعديل شدتها والتحكم بالستائر الذكية المتصلة.",
          },
        },
      ],
      columns: 2,
      images: [
        {
          src: "/assets/case-studies/real-estate-community-app/home-automation-left.png",
          alt: {
            en: "Home automation room and floor navigation mockup",
            ar: "واجهة التنقل بين الطوابق والغرف في وحدة المنزل الذكي",
          },
          aspect: "square",
          bgColor: "#F2EEEA",
        },
        {
          src: "/assets/case-studies/real-estate-community-app/home-automation-right.png",
          alt: {
            en: "Air-conditioning temperature dial and smart lighting controls mockup",
            ar: "واجهات التحكم في درجة حرارة التكييف والإضاءة الذكية",
          },
          aspect: "square",
          bgColor: "#F2EEEA",
        },
      ],
    },
    {
      type: "showcase",
      heading: {
        en: "Service Requests",
        ar: "طلبات الصيانة والخدمات",
      },
      description: {
        en: "A structured way to report an issue. Residents can identify whether an issue relates to their unit or the community, describe the problem, attach supporting media and specify its location. The flow groups related details together to help residents provide the information needed for their request.",
        ar: "طريقة منظمة للإبلاغ عن المشكلات. يتيح التطبيق للسكان تحديد ما إذا كانت المشكلة تخص وحدتهم أم المجتمع، ووصفها، وإرفاق الصور أو الوسائط الداعمة، وتحديد الموقع بدقة لتسريع الاستجابة.",
      },
      steps: [
        {
          number: "01",
          title: { en: "Identify the issue", ar: "تحديد المشكلة" },
          description: {
            en: "Choose the relevant context for the request.",
            ar: "اختيار التصنيف والسياق المناسب لطلب الصيانة أو الخدمة.",
          },
        },
        {
          number: "02",
          title: { en: "Add useful details", ar: "إضافة التفاصيل المفيدة" },
          description: {
            en: "Describe the problem and include supporting images or media.",
            ar: "وصف المشكلة بوضوح وإرفاق صور أو وسائط توضيحية داعمة.",
          },
        },
        {
          number: "03",
          title: { en: "Specify the location", ar: "تحديد الموقع" },
          description: {
            en: "Provide context about where assistance is needed.",
            ar: "تحديد الموقع الدقيق الذي يتطلب المساعدة أو الصيانة.",
          },
        },
      ],
      columns: 2,
      images: [
        {
          src: "/assets/case-studies/real-estate-community-app/service-requests-photo.png",
          alt: {
            en: "Service request creation screen with issue details and media upload",
            ar: "شاشة إنشاء طلب صيانة مع وصف المشكلة وإرفاق الصور",
          },
          aspect: "square",
        },
        {
          src: "/assets/case-studies/real-estate-community-app/service-requests-mockup.png",
          alt: {
            en: "Interactive community map pin selection for specifying issue location",
            ar: "شاشة تحديد الموقع عبر الخريطة التفاعلية للمجتمع السكني",
          },
          aspect: "square",
          bgColor: "#F2EEEA",
        },
      ],
    },
    {
      type: "pillars",
      heading: {
        en: "The details behind the experience.",
        ar: "التفاصيل الكامنة وراء التجربة.",
      },
      items: [
        {
          title: {
            en: "Group information around the task.",
            ar: "تنظيم المعلومات حول المهمة.",
          },
          description: {
            en: "Amenity details, room controls and request information are organised around what residents are trying to do.",
            ar: "تُنظم تفاصيل المرافق وأدوات التحكم بالغرف ومعلومات الطلبات بما يتوافق مباشرة مع ما يسعى الساكن لإنجازه.",
          },
        },
        {
          title: {
            en: "Match controls to their purpose.",
            ar: "مواءمة أدوات التحكم مع وظيفتها.",
          },
          description: {
            en: "Time-slot selection, temperature adjustment and lighting controls use different interaction patterns suited to each task.",
            ar: "يعتمد اختيار الأوقات وضبط الحرارة والتحكم بالإضاءة على أنماط تفاعل مخصصة تناسب طبيعة كل مهمة.",
          },
        },
        {
          title: {
            en: "Build familiarity across services.",
            ar: "بناء الألفة عبر جميع الخدمات.",
          },
          description: {
            en: "Shared typography, navigation, controls and spacing help the modules feel like parts of one connected application.",
            ar: "تسهم الخطوط الموحدة وأنماط التنقل وعناصر التحكم والمسافات في جعل جميع الوحدات تبدو جزءاً من تطبيق واحد مترابط.",
          },
        },
      ],
    },
    {
      type: "visual-language",
      heading: {
        en: "A shared visual language.",
        ar: "لغة بصرية مشتركة.",
      },
      description: {
        en: "Dark interfaces, warm neutral accents and consistent component patterns establish continuity across the resident experience. Within my modules, the focus was on carrying that visual language through booking journeys, device controls and request forms.",
        ar: "ترسخ الواجهات الداكنة واللمسات المحايدة الدافئة وأنماط المكونات المتسقة استمرارية واضحة عبر تجربة السكان. وركزت في الوحدات التي عملت عليها على ترجمة هذه اللغة البصرية عبر رحلات الحجز وأدوات التحكم ونماذج الطلبات.",
      },
      palette: [
        { name: "Obsidian Dark", hex: "#0D0D0D" },
        { name: "Charcoal Surface", hex: "#242222" },
        { name: "Warm Sand", hex: "#F2EEEA" },
        { name: "Neutral Slate", hex: "#737373" },
      ],
      images: [],
      videoPlaceholderLabel: {
        en: "Video",
        ar: "فيديو العرض",
      },
    },
    {
      type: "learnings",
      heading: {
        en: "What I took from the project.",
        ar: "ما تعلمته من المشروع.",
      },
      paragraphs: [
        {
          en: "Designing across three different services reinforced the importance of consistency without treating every task the same.",
          ar: "أكد التصميم لثلاث خدمات مختلفة على أهمية الاتساق البصري والوظيفي دون فرض قالب واحد جامد على كل مهمة.",
        },
        {
          en: "Working alongside the Lead Designer helped me refine how I organise information and apply shared patterns while respecting the needs of each module.",
          ar: "كما ساعدني العمل إلى جانب المصمم الرئيسي على صقل أسلوبي في هيكلة المعلومات وتطبيق الأنماط المشتركة مع مراعاة الخصوصية الوظيفية لكل وحدة.",
        },
      ],
    },
  ],
};
