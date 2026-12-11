import type { CaseStudyData } from "./types";

export const talentHubStudy: CaseStudyData = {
  slug: "talent-hub",
  figmaNodeId: "484:479",
  accentColor: "#292C6B",
  heroHeading: {
    en: "Making bootcamp talent visible across Techcarrot",
    ar: "إبراز مواهب المعسكر التدريبي على مستوى Techcarrot",
  },
  heroSubtitle: {
    en: "TalentHub — Bootcamp Portal",
    ar: "TalentHub — بوابة المعسكر التدريبي",
  },
  heroImage: "/assets/case-studies/talent-hub/hero.png",
  heroBackingColor: "#E5EEFF",
  overview: {
    en: "TalentHub is an internal portal that gives Techcarrot employees a place to discover bootcampers, explore their work and join knowledge-sharing sessions. It also gives trainees a space to showcase their progress and provides dedicated workspaces for mentors and administrators.",
    ar: "TalentHub هي بوابة داخلية تمنح موظفي Techcarrot مساحة لاكتشاف متدربي المعسكر واستعراض أعمالهم والانضمام إلى جلسات تبادل المعرفة، كما تتيح للمتدربين إبراز تقدمهم وتوفر مساحات عمل مخصصة للمرشدين والمديرين.",
  },
  liveLabel: {
    en: "View on Live App",
    ar: "عرض التطبيق المباشر",
  },
  metadata: [
    {
      label: { en: "Organisation", ar: "المؤسسة" },
      value: { en: "Techcarrot", ar: "Techcarrot" },
    },
    {
      label: { en: "My Role", ar: "دوري" },
      value: { en: "UI/UX Designer", ar: "مصمم UI/UX" },
    },
    {
      label: { en: "Category", ar: "الفئة" },
      value: { en: "Internal Web Portal", ar: "بوابة ويب داخلية" },
    },
  ],
  sections: [
    {
      type: "text-block",
      heading: {
        en: "Give bootcampers and their work a place to be seen.",
        ar: "امنح متدربي المعسكر وأعمالهم مساحة للظهور.",
      },
      paragraphs: [
        {
          en: "My manager asked me to design a portal where employees could browse bootcampers, open individual profiles and access their presentations and documents. He shared references from Tech Citadel, a virtual event platform. Its gallery and booth layouts inspired the idea of giving each trainee a dedicated space within a shared experience.",
          ar: "طلب مني مديري تصميم بوابة تتيح للموظفين تصفح متدربي المعسكر وفتح ملفاتهم الشخصية والوصول إلى عروضهم التقديمية ومستنداتهم. وقد شاركني مراجع من منصة Tech Citadel للفعاليات الافتراضية، حيث ألهمتني تصاميم المعارض والأجنحة فيها لفكرة منح كل متدرب مساحة مخصصة ضمن تجربة مشتركة.",
        },
      ],
      image: {
        src: "/assets/case-studies/talent-hub/brand-logo.png",
        alt: {
          en: "TalentHub brand identity and wordmark",
          ar: "الهوية البصرية وشعار TalentHub",
        },
        aspect: "auto",
        bgColor: "#CED4E9",
      },
    },
    {
      type: "text-block",
      eyebrow: {
        en: "From the initial brief to role-specific interfaces.",
        ar: "من الموجز الأولي إلى واجهات مخصصة لكل دور.",
      },
      heading: {
        en: "My Contribution",
        ar: "مساهمتي",
      },
      paragraphs: [
        {
          en: "I gathered and organised the requirements, mapped the trainee, employee and admin journeys, and defined what information belonged on each screen. I then estimated the initial UI design effort and designed the core portal experience, along with dedicated Mentor and Admin views.",
          ar: "قمت بجمع المتطلبات وتنظيمها، ورسم رحلات المتدربين والموظفين والمديرين، وتحديد المعلومات المناسبة لكل شاشة. بعد ذلك قدّرت الجهد المبدئي لتصميم الواجهات وصممت تجربة البوابة الأساسية، إلى جانب واجهات مخصصة للمرشدين والمديرين.",
        },
      ],
      image: {
        src: "/assets/case-studies/talent-hub/contribution.png",
        alt: {
          en: "Designer working at an office desk on the TalentHub portal",
          ar: "مصمم يعمل على مكتب لتصميم بوابة TalentHub",
        },
        aspect: "auto",
      },
    },
    {
      type: "pillars",
      heading: {
        en: "Core Design Goals",
        ar: "الأهداف الأساسية للتصميم",
      },
      items: [
        {
          title: {
            en: "Make trainees easy to discover",
            ar: "تسهيل اكتشاف المتدربين",
          },
          description: {
            en: "Give employees an engaging starting point and a directory for browsing the full cohort.",
            ar: "منح الموظفين نقطة انطلاق جذابة ودليلاً لتصفح الدفعة الكاملة من المتدربين.",
          },
          icon: "/assets/case-studies/talent-hub/icon-discover.png",
        },
        {
          title: {
            en: "Make trainee work easy to explore",
            ar: "تسهيل استكشاف أعمال المتدربين",
          },
          description: {
            en: "Bring bios, skills, certifications and supporting materials together within each profile.",
            ar: "جمع السير الذاتية والمهارات والشهادات والمواد الداعمة معاً داخل كل ملف شخصي.",
          },
          icon: "/assets/case-studies/talent-hub/icon-explore.png",
        },
        {
          title: {
            en: "Give each role a clear place to work",
            ar: "منح كل دور مساحة عمل واضحة",
          },
          description: {
            en: "Design around what employees, trainees, mentors and administrators need to do in the portal.",
            ar: "التصميم استناداً إلى المهام التي يحتاج الموظفون والمتدربون والمرشدون والمديرون إلى إنجازها في البوابة.",
          },
          icon: "/assets/case-studies/talent-hub/icon-roles.png",
        },
      ],
    },
    {
      type: "showcase",
      heading: {
        en: "Bootcamp Booth & Directory",
        ar: "جناح المعسكر والدليل",
      },
      description: {
        en: "Two ways to discover bootcampers. The Bootcamp Booth adapts the virtual booth idea into a showcase for featured trainees. Employees can move between trainees or use All Bootcampers to scan the full cohort and open an individual profile.",
        ar: "طريقتان لاكتشاف متدربي المعسكر. يكيّف جناح المعسكر فكرة الأجنحة الافتراضية إلى عرض تفاعلي للمتدربين المميزين، حيث يمكن للموظفين التنقل بينهم أو استخدام «جميع المتدربين» لاستعراض الدفعة الكاملة وفتح أي ملف شخصي.",
      },
      columns: 2,
      images: [
        {
          src: "/assets/case-studies/talent-hub/booth-mockup.png",
          alt: {
            en: "Bootcamp Booth displayed on a MacBook Pro mockup",
            ar: "عرض جناح المعسكر التدريبي على جهاز MacBook Pro",
          },
          aspect: "auto",
        },
        {
          src: "/assets/case-studies/talent-hub/directory-listing.png",
          alt: {
            en: "All Bootcampers directory listing interface",
            ar: "واجهة دليل جميع متدربي المعسكر",
          },
          aspect: "auto",
          bgColor: "#CED4E9",
        },
      ],
    },
    {
      type: "showcase",
      heading: {
        en: "Trainee Profiles & Library",
        ar: "ملفات المتدربين والمكتبة",
      },
      description: {
        en: "A closer look at each trainee’s work. The profile brings together a trainee’s bio, bootcamp programme, training and certifications. The Library groups documents, images and videos so employees can browse a trainee’s work, while trainees have dedicated forms to add or update their materials.",
        ar: "نظرة أقرب على أعمال كل متدرب. يجمع الملف الشخصي السيرة الذاتية للمتدرب وبرنامج المعسكر والتدريب والشهادات، بينما تنظّم المكتبة المستندات والصور ومقاطع الفيديو ليتصفحها الموظفون، مع نماذج مخصصة للمتدربين لإضافة موادهم أو تحديثها.",
      },
      columns: 2,
      images: [
        {
          src: "/assets/case-studies/talent-hub/trainee-profile.png",
          alt: {
            en: "Trainee profile and Library view showing bio, certifications and uploads",
            ar: "واجهة الملف الشخصي للمتدرب والمكتبة لعرض السيرة والشهادات والملفات",
          },
          aspect: "auto",
          bgColor: "#CED4E9",
        },
        {
          src: "/assets/case-studies/talent-hub/trainee-laptop.png",
          alt: {
            en: "Employee browsing a trainee profile on a laptop",
            ar: "موظفة تتصفح الملف الشخصي لأحد المتدربين عبر حاسوب محمول",
          },
          aspect: "auto",
        },
      ],
    },
    {
      type: "showcase",
      heading: {
        en: "Presentations & Engagement",
        ar: "العروض التقديمية والتفاعل",
      },
      description: {
        en: "Keep the conversation going after a session. The Presentations page distinguishes upcoming sessions from past ones. Employees can see when an upcoming session starts and how to join. The post-session view brings together the recording when available, Q&A and feedback. The Photo Booth and Leader Board give trainees other ways to share milestones and see how participation earns points.",
        ar: "استمرار التفاعل بعد انتهاء الجلسة. تفرّق صفحة العروض التقديمية بين الجلسات القادمة والسابقة، ليعرف الموظفون موعد الجلسة القادمة وكيفية الانضمام إليها. وتجمع واجهة ما بعد الجلسة التسجيل عند توفره، والأسئلة والأجوبة، والملاحظات. كما يمنح ركن الصور ولوحة المتصدرين للمتدربين طرقاً إضافية لمشاركة الإنجازات ومتابعة النقاط المكتسبة من المشاركة.",
      },
      columns: 1,
      images: [
        {
          src: "/assets/case-studies/talent-hub/presentations-engagement.png",
          alt: {
            en: "Presentations schedule, post-session view, Photo Booth and Leader Board showcase",
            ar: "عرض لجدول العروض التقديمية وواجهة ما بعد الجلسة وركن الصور ولوحة المتصدرين",
          },
          aspect: "auto",
        },
      ],
    },
    {
      type: "showcase",
      heading: {
        en: "Mentor & Admin Workspaces",
        ar: "مساحات عمل المرشدين والمديرين",
      },
      description: {
        en: "Dedicated views for the people running the programme. The Mentor Portal supports trainee profile reviews and work with skill groups. The Admin Portal includes tools for managing trainee records and updating shared content, including mentor listings, stories, community highlights and FAQs.",
        ar: "واجهات مخصصة للقائمين على إدارة البرنامج. تدعم بوابة المرشدين مراجعة ملفات المتدربين والعمل مع مجموعات المهارات، بينما تضم بوابة المديرين أدوات لإدارة سجلات المتدربين وتحديث المحتوى المشترك بما يشمل قوائم المرشدين والقصص وأبرز أنشطة المجتمع والأسئلة الشائعة.",
      },
      columns: 1,
      images: [
        {
          src: "/assets/case-studies/talent-hub/mentor-admin-workspaces.png",
          alt: {
            en: "Overview of Mentor and Admin portal screens including listings, skill groups, highlights and FAQs",
            ar: "نظرة شاملة على شاشات بوابة المرشدين والمديرين بما في ذلك القوائم ومجموعات المهارات والأسئلة الشائعة",
          },
          aspect: "auto",
          bgColor: "#CED4E9",
        },
      ],
    },
    {
      type: "pillars",
      heading: {
        en: "The details behind a clearer bootcamp experience.",
        ar: "التفاصيل التي صنعت تجربة أوضح للمعسكر.",
      },
      items: [
        {
          title: {
            en: "Give employees two ways to browse",
            ar: "منح الموظفين طريقتين للتصفح",
          },
          description: {
            en: "Use the Bootcamp Booth to spotlight featured trainees and the directory to help employees scan the full cohort.",
            ar: "استخدام جناح المعسكر لتسليط الضوء على المتدربين المميزين، والدليل لمساعدة الموظفين على استعراض الدفعة كاملة.",
          },
        },
        {
          title: {
            en: "Keep each trainee’s work in one place",
            ar: "تجميع أعمال كل متدرب في مكان واحد",
          },
          description: {
            en: "Group the bio, certifications and Library within the profile so employees can find documents, images and videos.",
            ar: "تجميع السيرة الذاتية والشهادات والمكتبة داخل الملف الشخصي ليسهل على الموظفين العثور على المستندات والصور والفيديوهات.",
          },
        },
        {
          title: {
            en: "Design around each role’s tasks",
            ar: "التصميم وفق مهام كل دور",
          },
          description: {
            en: "Give mentors a workspace to review trainee profiles and skill groups, and give admins tools to manage records and shared content.",
            ar: "منح المرشدين مساحة لمراجعة ملفات المتدربين ومجموعات المهارات، ومنح المديرين أدوات لإدارة السجلات والمحتوى المشترك.",
          },
        },
      ],
    },
    {
      type: "visual-language",
      heading: {
        en: "A shared visual language across the journey.",
        ar: "لغة بصرية موحدة على امتداد الرحلة.",
      },
      description: {
        en: "Deep navy connects the welcome page, Bootcamp Booth and trainee profiles. Orange highlights key actions, while recurring cards, tabs and forms give users familiar patterns across the portal.",
        ar: "يربط الأزرق الكحلي العميق بين صفحة الترحيب وجناح المعسكر وملفات المتدربين، بينما يبرز البرتقالي الإجراءات الرئيسية، وتوفر البطاقات والتبويبات والنماذج المتكررة أنماطاً مألوفة للمستخدمين عبر البوابة.",
      },
      palette: [
        { name: "Deep Navy", hex: "#292C6B" },
        { name: "Action Orange", hex: "#D94E26" },
        { name: "Soft Ice Blue", hex: "#DDEAFF" },
        { name: "Slate Mist", hex: "#CED4E9" },
      ],
      images: [],
      videoPlaceholderLabel: {
        en: "Video",
        ar: "فيديو استعراض البوابة",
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
          en: "This project showed me how an interactive showcase can support a practical task. Connecting each booth to a trainee profile gave employees a clear next step, from discovering a bootcamper to exploring their work.",
          ar: "أظهر لي هذا المشروع كيف يمكن للعرض التفاعلي أن يخدم مهمة عملية بوضوح. فربط كل جناح بملف المتدرب الشخصي منح الموظفين خطوة تالية واضحة، تبدأ من اكتشاف المتدرب وصولاً إلى استكشاف أعماله.",
        },
      ],
    },
  ],
};
