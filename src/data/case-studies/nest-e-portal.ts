import type { CaseStudyData } from "./types";

export const nestEPortalStudy: CaseStudyData = {
  slug: "nest-e-portal",
  figmaNodeId: "470:8030",
  accentColor: "#0F233C",
  heroHeading: {
    en: "Making student accommodation easier to book.",
    ar: "تسهيل حجز السكن الطلابي بوضوح وثقة.",
  },
  heroSubtitle: {
    en: "Arada — Nest E-Portal",
    ar: "أرادَ — بوابة نيست الإلكترونية",
  },
  heroImage: "/assets/case-studies/nest-e-portal/hero-campus.png",
  heroBackingColor: "#0F233C",
  overview: {
    en: "Nest E-Portal connects accommodation discovery, reservations and booking management, helping students explore options, review costs and book with confidence.",
    ar: "تربط بوابة نيست الإلكترونية بين استكشاف السكن والحجز وإدارة الحجوزات، مما يساعد الطلاب على استعراض الخيارات ومراجعة التكاليف وإتمام الحجز بثقة.",
  },
  liveLabel: {
    en: "View on Live App",
    ar: "عرض التطبيق المباشر",
  },
  metadata: [
    {
      label: { en: "Client", ar: "العميل" },
      value: { en: "Arada", ar: "أرادَ" },
    },
    {
      label: { en: "My Role", ar: "دوري" },
      value: { en: "UI/UX Designer", ar: "مصمم واجهة وتجربة مستخدم" },
    },
    {
      label: { en: "Category", ar: "الفئة" },
      value: { en: "Web & Mobile", ar: "الويب والهاتف المحمول" },
    },
  ],
  sections: [
    {
      type: "text-block",
      eyebrow: {
        en: "The Challenge",
        ar: "التحدي",
      },
      heading: {
        en: "Bringing clarity to a complex booking journey.",
        ar: "إضفاء الوضوح على رحلة حجز متشعبة.",
      },
      paragraphs: [
        {
          en: "Student accommodation booking involves several connected decisions, from choosing a room and stay duration to entering personal information and reviewing payment details. The project addressed fragmented information, unclear pricing, form-heavy workflows and inconsistent booking steps through a more structured experience.",
          ar: "يتضمن حجز السكن الطلابي عدة قرارات مترابطة، بدءاً من اختيار الغرفة ومدة الإقامة وصولاً إلى إدخال البيانات الشخصية ومراجعة تفاصيل الدفع. عالج المشروع تشتّت المعلومات وعدم وضوح التسعير والنماذج المطوّلة وخطوات الحجز غير المتسقة من خلال تجربة أكثر تنظيماً.",
        },
      ],
      image: {
        src: "/assets/case-studies/nest-e-portal/portal-laptop.png",
        alt: {
          en: "Nest E-Portal homepage presented on a laptop showing student campus booking search",
          ar: "الصفحة الرئيسية لبوابة نيست الإلكترونية على جهاز محمول تعرض بحث حجز السكن الطلابي",
        },
        aspect: "wide",
        bgColor: "#FBF6F7",
      },
    },
    {
      type: "text-block",
      eyebrow: {
        en: "Turning stakeholder needs into a clearer booking experience.",
        ar: "تحويل احتياجات أصحاب المصلحة إلى تجربة حجز أكثر وضوحاً.",
      },
      heading: {
        en: "My Contribution",
        ar: "مساهمتي",
      },
      paragraphs: [
        {
          en: "I worked with stakeholders to understand their needs and translate requirements into user flows and interface designs. My focus was on organising booking information, simplifying key steps and refining the experience through feedback.",
          ar: "عملتُ مع أصحاب المصلحة لفهم احتياجاتهم وترجمة المتطلبات إلى مسارات مستخدم وتصاميم واجهات. كان تركيزي على تنظيم معلومات الحجز وتبسيط الخطوات الأساسية وتحسين التجربة بناءً على الملاحظات.",
        },
      ],
      image: {
        src: "/assets/case-studies/nest-e-portal/contribution-workshop.png",
        alt: {
          en: "UX discovery workshop mapping student accommodation booking journeys on a whiteboard",
          ar: "ورشة عمل استكشافية لتجربة المستخدم لتخطيط رحلات حجز السكن الطلابي على السبورة",
        },
        aspect: "wide",
      },
    },
    {
      type: "pillars",
      heading: {
        en: "Core Experience Pillars",
        ar: "ركائز التجربة الأساسية",
      },
      items: [
        {
          title: {
            en: "Clear choices",
            ar: "خيارات واضحة",
          },
          description: {
            en: "Organise room details and pricing so students can understand their accommodation options.",
            ar: "تنظيم تفاصيل الغرف والأسعار لتمكين الطلاب من فهم خيارات السكن بسهولة.",
          },
        },
        {
          title: {
            en: "Guided booking",
            ar: "حجز موجّه",
          },
          description: {
            en: "Break the reservation process into manageable steps with clear progress and next actions.",
            ar: "تقسيم عملية الحجز إلى خطوات منظمة مع إظهار التقدم والإجراءات التالية بوضوح.",
          },
        },
        {
          title: {
            en: "Confident decisions",
            ar: "قرارات واثقة",
          },
          description: {
            en: "Keep booking details, costs and confirmation states visible at important moments.",
            ar: "إبقاء تفاصيل الحجز والتكاليف وحالات التأكيد واضحة في اللحظات المهمة.",
          },
        },
      ],
    },
    {
      type: "showcase",
      heading: {
        en: "Room Discovery",
        ar: "استكشاف الغرف",
      },
      description: {
        en: "Helping students understand their options. The discovery experience connects search and filters with room listings and detailed information. A consistent hierarchy brings room type, occupancy, facilities and monthly pricing together, supporting a clearer comparison before students begin a reservation.",
        ar: "مساعدة الطلاب على فهم خياراتهم. تربط تجربة الاستكشاف بين البحث والفلاتر وقوائم الغرف والمعلومات التفصيلية. يجمع التسلسل الهرمي المتسق بين نوع الغرفة والسعة والمرافق والتسعير الشهري، مما يدعم مقارنة أوضح قبل بدء الحجز.",
      },
      columns: 2,
      steps: [
        {
          number: "01",
          title: {
            en: "Relevant search criteria",
            ar: "معايير بحث دقيقة",
          },
          description: {
            en: "Bring stay dates, duration and preferences into the discovery process.",
            ar: "دمج تواريخ الإقامة والمدة والتفضيلات ضمن تجربة الاستكشاف.",
          },
        },
        {
          number: "02",
          title: {
            en: "Scannable room information",
            ar: "معلومات غرف سهلة التصفح",
          },
          description: {
            en: "Present key room details in a repeatable card structure.",
            ar: "عرض تفاصيل الغرفة الأساسية في بنية بطاقات متسقة وقابلة للتكرار.",
          },
        },
        {
          number: "03",
          title: {
            en: "Visible pricing",
            ar: "تسعير واضح وشفاف",
          },
          description: {
            en: "Make monthly costs and per-bed pricing clear where applicable.",
            ar: "إظهار التكاليف الشهرية وأسعار السرير بوضوح أينما ينطبق ذلك.",
          },
        },
      ],
      images: [
        {
          src: "/assets/case-studies/nest-e-portal/room-discovery-mobile.png",
          alt: {
            en: "Nest E-Portal mobile room discovery and listing cards",
            ar: "واجهة استكشاف الغرف وبطاقات القوائم على الهاتف المحمول لبوابة نيست الإلكترونية",
          },
          aspect: "standard",
        },
        {
          src: "/assets/case-studies/nest-e-portal/room-discovery-desktop.png",
          alt: {
            en: "Nest E-Portal desktop room discovery screen on a Mac Studio display",
            ar: "شاشة استكشاف الغرف على سطح المكتب لبوابة نيست الإلكترونية",
          },
          aspect: "standard",
        },
      ],
    },
    {
      type: "showcase",
      heading: {
        en: "Reservation Flow",
        ar: "مسار الحجز",
      },
      description: {
        en: "Turning a detailed process into guided steps. The reservation journey separates room selection, add-ons and preferences, personal information and payment into defined stages. Step indicators show progress, while a persistent booking summary keeps essential details available throughout the process.",
        ar: "تحويل عملية تفصيلية إلى خطوات موجّهة. تفصل رحلة الحجز بين اختيار الغرفة والإضافات والتفضيلات والمعلومات الشخصية والدفع في مراحل محددة، بينما تعرض مؤشرات الخطوات مستوى التقدم ويُبقي ملخص الحجز الثابت التفاصيل الأساسية متاحة طوال العملية.",
      },
      columns: 2,
      steps: [
        {
          number: "01",
          title: {
            en: "Visible progress",
            ar: "تقدّم واضح",
          },
          description: {
            en: "Show students where they are in the booking journey.",
            ar: "إظهار موقع الطلاب الحالي في رحلة الحجز بكل وضوح.",
          },
        },
        {
          number: "02",
          title: {
            en: "Transparent summaries",
            ar: "ملخصات شفافة",
          },
          description: {
            en: "Present booking details and pricing before payment.",
            ar: "عرض تفاصيل الحجز والتسعير بوضوح قبل مرحلة الدفع.",
          },
        },
        {
          number: "03",
          title: {
            en: "Helpful validation",
            ar: "تحقق فوري ومفيد",
          },
          description: {
            en: "Identify form issues while students enter their information.",
            ar: "تنبيه الطلاب إلى أخطاء النماذج أثناء إدخال بياناتهم.",
          },
        },
      ],
      images: [
        {
          src: "/assets/case-studies/nest-e-portal/reservation-flow-mobile.png",
          alt: {
            en: "Nest E-Portal mobile reservation flow with step-by-step progress",
            ar: "مسار الحجز على الهاتف المحمول لبوابة نيست الإلكترونية مع تتبع الخطوات",
          },
          aspect: "standard",
        },
        {
          src: "/assets/case-studies/nest-e-portal/reservation-flow-desktop.png",
          alt: {
            en: "Nest E-Portal desktop reservation workflow showing transparent booking summary",
            ar: "مسار الحجز على سطح المكتب لبوابة نيست الإلكترونية يعرض ملخص الحجز الشفاف",
          },
          aspect: "standard",
        },
      ],
    },
    {
      type: "showcase",
      heading: {
        en: "Booking Management",
        ar: "إدارة الحجوزات",
      },
      description: {
        en: "Keeping booking information within reach. The dashboard brings booking overview, active reservations, payment status, booking history and profile settings into one organised space. This extends the experience beyond the reservation itself, giving students a clear place to return to their information.",
        ar: "إبقاء معلومات الحجز في متناول اليد. تجمع لوحة التحكم بين نظرة عامة على الحجز والحجوزات النشطة وحالة الدفع وسجل الحجوزات وإعدادات الملف الشخصي في مساحة واحدة منظمة، مما يمتد بالتجربة لما بعد إتمام الحجز.",
      },
      columns: 1,
      steps: [
        {
          number: "01",
          title: {
            en: "Booking overview",
            ar: "نظرة عامة على الحجز",
          },
          description: {
            en: "Keep current reservation details easy to locate.",
            ar: "تسهيل الوصول إلى تفاصيل الحجز الحالي.",
          },
        },
        {
          number: "02",
          title: {
            en: "Payment visibility",
            ar: "وضوح حالة الدفع",
          },
          description: {
            en: "Provide access to payment status.",
            ar: "توفير وصول مباشر إلى حالة المدفوعات.",
          },
        },
        {
          number: "03",
          title: {
            en: "Accessible history",
            ar: "سجل حجوزات متاح",
          },
          description: {
            en: "Keep previous booking information available.",
            ar: "الاحتفاظ بمعلومات الحجوزات السابقة جاهزة للمراجعة.",
          },
        },
      ],
      images: [
        {
          src: "/assets/case-studies/nest-e-portal/booking-management.png",
          alt: {
            en: "Dual mobile views of the Nest E-Portal booking management dashboard and history",
            ar: "شاشتان على الهاتف المحمول للوحة إدارة الحجوزات وسجل الحجوزات في بوابة نيست الإلكترونية",
          },
          aspect: "auto",
          bgColor: "#F5EEF1",
        },
      ],
    },
    {
      type: "pillars",
      heading: {
        en: "The details behind a clearer experience.",
        ar: "التفاصيل الكامنة وراء تجربة أكثر وضوحاً.",
      },
      items: [
        {
          title: {
            en: "Reveal information progressively",
            ar: "كشف المعلومات تدريجياً",
          },
          description: {
            en: "Introduce details when they become relevant, keeping each stage focused.",
            ar: "تقديم التفاصيل عند الحاجة إليها فقط، مما يحافظ على تركيز كل مرحلة.",
          },
        },
        {
          title: {
            en: "Keep costs visible",
            ar: "إبقاء التكاليف واضحة",
          },
          description: {
            en: "Use a consistent pricing hierarchy across room listings and payment summaries.",
            ar: "اعتماد تسلسل هرمي متسق للتسعير عبر قوائم الغرف وملخصات الدفع.",
          },
        },
        {
          title: {
            en: "Preserve familiar patterns",
            ar: "الحفاظ على أنماط مألوفة",
          },
          description: {
            en: "Maintain navigation and step logic across web and mobile layouts.",
            ar: "الحفاظ على منطق التنقل والخطوات باتساق بين تخطيطات الويب والهاتف المحمول.",
          },
        },
      ],
    },
    {
      type: "visual-language",
      heading: {
        en: "A shared visual language across the journey.",
        ar: "لغة بصرية موحّدة عبر كامل الرحلة.",
      },
      description: {
        en: "A consistent typography, colour and component system connects discovery, booking and account management. Clear headings, readable body text and distinct primary actions support the information hierarchy throughout the platform.",
        ar: "يربط نظام متسق من الخطوط والألوان والمكوّنات بين الاستكشاف والحجز وإدارة الحساب، حيث تدعم العناوين الواضحة والنصوص المقروءة والأزرار الأساسية المميزة التسلسل الهرمي للمعلومات في جميع أنحاء المنصة.",
      },
      palette: [
        { name: "Nest Dark Blue", hex: "#0F233C" },
        { name: "Nest Pink", hex: "#E6325A" },
        { name: "Border Grey", hex: "#D5D8DC" },
        { name: "Surface Mist", hex: "#EBF0F3" },
      ],
      images: [],
      videoPlaceholderLabel: {
        en: "Video",
        ar: "فيديو العرض التفاعلي",
      },
    },
    {
      type: "learnings",
      heading: {
        en: "What I took from the project.",
        ar: "ما تعلّمته من هذا المشروع.",
      },
      paragraphs: [
        {
          en: "This project reinforced the importance of structuring information around the decisions users need to make. Clear steps, visible pricing and consistent summaries can make a detailed booking journey easier to understand without presenting everything at once.",
          ar: "عزّز هذا المشروع أهمية هيكلة المعلومات حول القرارات التي يحتاج المستخدمون إلى اتخاذها. فالخطوات الواضحة والتسعير المرئي والملخصات المتسقة تجعل رحلة الحجز التفصيلية أسهل للفهم دون عرض كل شيء دفعة واحدة.",
        },
      ],
    },
  ],
};
