export const siteContent = {
  ar: {
    header: {
      logo: "نهج",
      navLinks: [
        { label: "من نحن", href: "#about" },
        { label: "البرامج", href: "/programs" },
        { label: "الأثر", href: "#impact" },
        { label: "تواصل معنا", href: "#get-involved" },
      ],
      langToggle: "EN",
    },

    hero: {
      headline: "نمكّن الشباب. نبني المستقبل.",
      subtext: "نهج جمعية غير ربحية تهدف إلى تمكين طلاب وطالبات المملكة من استكشاف مساراتهم المهنية من عمر مبكر، وبناء وعيهم بأنفسهم وبالفرص من حولهم.",
      primaryCta: { label: "استكشف البرامج", href: "/programs" },
      secondaryCta: { label: "تعرف على نهج", href: "#about" },
    },

    about: {
      kicker: "بدعم من مؤسسة مسك",
      title: "نؤمن بأن كل شاب يستحق أن يعرف طريقه",
      mission: "نهج جمعية غير ربحية سعودية تأسست لسد الفجوة بين التعليم وسوق العمل. نمكّن طلاب وطالبات المملكة من استكشاف مساراتهم المهنية من عمر مبكر، ونبني وعيهم بأنفسهم وبالفرص من حولهم.",
      vision: "نسعى لبناء جيل واعٍ بذاته، قادر على اتخاذ قرارات مهنية مدروسة تُسهم في بناء مستقبل المملكة.",
      imageCaption: "شباب نهج خلال برنامج استكشاف المسار المهني",
      stats: [
        { value: "10,000+", label: "مستفيد" },
        { value: "2+", label: "سنوات من العطاء" },
        { value: "25+", label: "مسار مهني" },
      ],
      quote: {
        text: "نحن لا نخبر الشباب ماذا يختارون، بل نمنحهم الأدوات ليكتشفوا بأنفسهم.",
        attribution: "فريق نهج",
      },
    },

    tracks: {
      title: "برامج نهج",
      subtitle: "تنقسم برامج نهج إلى ثلاثة برامج رئيسية",
      viewAllButton: "استكشف جميع البرامج",
      items: [
        {
          id: "volunteer",
          name: "مسار استكشاف الذات",
          tagline: "البرامج التطوعية",
          description: "يركّز على البرامج التطوعية، حيث نوفر فرصًا تطوعية تمكّن الطالب من اكتشاف نفسه، وتنمية خصاله الشخصية، وفهم ميوله وقدراته من خلال التجربة.",
          icon: "heart",
          details: "من خلال برامجنا التطوعية، نمكّن الشباب من المشاركة الفعّالة في خدمة المجتمع مع اكتشاف شغفهم ومهاراتهم. نعمل مع مختلف الجهات الخيرية والمؤسسات المجتمعية لتوفير فرص تطوعية متنوعة تناسب اهتمامات الجميع.",
          achievements: [
            "3,000+ متطوع نشط",
            "50+ شراكة مع جهات خيرية",
            "15,000+ ساعة تطوعية",
          ],
        },
        {
          id: "experience",
          name: "برامج التجربة",
          tagline: "التدريب العملي",
          description: "فرص تدريبية وتجارب عملية واقعية تُمكّن الشباب من خوض تجربة العمل في مسارات مهنية مختلفة.",
          icon: "briefcase",
          details: "نوفر للشباب فرصًا للتدريب العملي في أفضل الشركات والمؤسسات، حيث يتعلمون من خبراء المجال ويكتسبون مهارات حقيقية. برامجنا التدريبية مصممة لتعطي تجربة واقعية وشاملة للحياة المهنية.",
          achievements: [
            "500+ فرصة تدريبية",
            "100+ شركة شريكة",
            "85% نسبة رضا المتدربين",
          ],
        },
        {
          id: "content",
          name: "برامج المحتوى",
          tagline: "جلسات وورش العمل",
          description: "جلسات ولقاءات تعريفية مع أشخاص يعملون في مجالات مختلفة، تساعد الطالب على فهم المسار، طبيعته، وتحدياته.",
          icon: "users",
          details: "نستضيف محترفين ورياديين من مختلف المجالات لمشاركة خبراتهم وتجاربهم مع شبابنا. هذه اللقاءات تفتح آفاقًا جديدة وتساعد الشباب على اتخاذ قرارات مهنية مبنية على معرفة حقيقية.",
          achievements: [
            "200+ جلسة تعريفية",
            "150+ متحدث ملهم",
            "25+ مسار مهني مغطى",
          ],
        },
      ],
    },

    impact: {
      title: "أثرنا",
      subtitle: "أرقام تحكي قصة التمكين",
      items: [
        { value: "10,000+", label: "طالب وطالبة", description: "استفادوا من برامج نهج خلال آخر سنتين" },
        { value: "30,000+", label: "ساعة", description: "من التوعية والإرشاد المهني" },
        { value: "25+", label: "مسار مهني", description: "تغطية عبر مختلف برامج نهج" },
      ],
    },

    getInvolved: {
      title: "انضم إلينا",
      subtitle: "كن جزءًا من رحلة التمكين",
      cta: "تواصل معنا",
      formFields: {
        name: { label: "الاسم الكامل", placeholder: "أدخل اسمك" },
        email: { label: "البريد الإلكتروني", placeholder: "example@email.com" },
        role: { label: "أنا", options: ["طالب/طالبة", "متطوع/متطوعة", "شريك", "أخرى"] },
        message: { label: "رسالتك (اختياري)", placeholder: "أخبرنا كيف تود المشاركة" },
      },
      successMessage: "شكرًا لتواصلك — سنرد عليك قريبًا.",
    },

    footer: {
      logo: "نهج",
      tagline: "نمكّن الشباب من استكشاف مساراتهم المهنية",
      links: [
        { label: "من نحن", href: "#about" },
        { label: "البرامج", href: "/programs" },
        { label: "الأثر", href: "#impact" },
        { label: "تواصل معنا", href: "#get-involved" },
      ],
      contact: {
        email: "info@nahj.org.sa",
      },
      copyright: "نهج. جميع الحقوق محفوظة.",
      miskBadge: "بدعم من مؤسسة مسك",
    },
  },

  en: {
    header: {
      logo: "Nahj",
      navLinks: [
        { label: "About", href: "#about" },
        { label: "Programs", href: "/programs" },
        { label: "Impact", href: "#impact" },
        { label: "Contact", href: "#get-involved" },
      ],
      langToggle: "عربي",
    },

    hero: {
      headline: "Empowering Youth. Building Futures.",
      subtext: "Nahj is a non-profit organization that aims to empower students in Saudi Arabia to explore their career paths from an early age, building self-awareness and understanding of the opportunities around them.",
      primaryCta: { label: "Explore Programs", href: "/programs" },
      secondaryCta: { label: "About Nahj", href: "#about" },
    },

    about: {
      kicker: "Supported by Misk Foundation",
      title: "We believe every young person deserves to know their path",
      mission: "Nahj is a Saudi non-profit organization founded to bridge the gap between education and the job market. We empower students across the Kingdom to explore their career paths from an early age, building self-awareness and understanding of the opportunities around them.",
      vision: "We strive to build a generation that is self-aware, capable of making informed career decisions that contribute to building the Kingdom's future.",
      imageCaption: "Nahj youth during a career exploration program",
      stats: [
        { value: "10,000+", label: "Beneficiaries" },
        { value: "2+", label: "Years of Impact" },
        { value: "25+", label: "Career Paths" },
      ],
      quote: {
        text: "We don't tell youth what to choose — we give them the tools to discover it themselves.",
        attribution: "Nahj Team",
      },
    },

    tracks: {
      title: "Nahj Programs",
      subtitle: "Our programs are divided into three main tracks",
      viewAllButton: "Explore All Programs",
      items: [
        {
          id: "volunteer",
          name: "Self-Discovery Track",
          tagline: "Volunteer Programs",
          description: "Focuses on volunteer programs, providing opportunities that enable students to discover themselves, develop personal qualities, and understand their interests and abilities through experience.",
          icon: "heart",
          details: "Through our volunteer programs, we empower youth to actively participate in community service while discovering their passions and skills. We work with various charitable organizations and community institutions to provide diverse volunteer opportunities that suit everyone's interests.",
          achievements: [
            "3,000+ Active Volunteers",
            "50+ Charity Partnerships",
            "15,000+ Volunteer Hours",
          ],
        },
        {
          id: "experience",
          name: "Experience Programs",
          tagline: "Hands-on Training",
          description: "Training opportunities and real-world practical experiences that enable youth to experience work in different career paths.",
          icon: "briefcase",
          details: "We provide youth with opportunities for hands-on training at top companies and institutions, where they learn from industry experts and gain real skills. Our training programs are designed to give a realistic and comprehensive experience of professional life.",
          achievements: [
            "500+ Training Opportunities",
            "100+ Partner Companies",
            "85% Trainee Satisfaction",
          ],
        },
        {
          id: "content",
          name: "Content Programs",
          tagline: "Sessions & Workshops",
          description: "Sessions and meetings with people working in different fields, helping students understand the career path, its nature, and challenges.",
          icon: "users",
          details: "We host professionals and entrepreneurs from various fields to share their experiences with our youth. These meetings open new horizons and help young people make career decisions based on real knowledge.",
          achievements: [
            "200+ Information Sessions",
            "150+ Inspiring Speakers",
            "25+ Career Paths Covered",
          ],
        },
      ],
    },

    impact: {
      title: "Our Impact",
      subtitle: "Numbers that tell the story of empowerment",
      items: [
        { value: "10,000+", label: "Students", description: "benefited from Nahj programs in the last two years" },
        { value: "30,000+", label: "Hours", description: "of career awareness and guidance" },
        { value: "25+", label: "Career Paths", description: "covered across various Nahj programs" },
      ],
    },

    getInvolved: {
      title: "Join Us",
      subtitle: "Be part of the empowerment journey",
      cta: "Contact Us",
      formFields: {
        name: { label: "Full Name", placeholder: "Enter your name" },
        email: { label: "Email Address", placeholder: "you@example.com" },
        role: { label: "I am a", options: ["Student", "Volunteer", "Partner", "Other"] },
        message: { label: "Message (Optional)", placeholder: "Tell us how you'd like to get involved" },
      },
      successMessage: "Thank you — we will contact you soon.",
    },

    footer: {
      logo: "Nahj",
      tagline: "Empowering youth to explore their career paths",
      links: [
        { label: "About", href: "#about" },
        { label: "Programs", href: "/programs" },
        { label: "Impact", href: "#impact" },
        { label: "Contact", href: "#get-involved" },
      ],
      contact: {
        email: "info@nahj.org.sa",
      },
      copyright: "Nahj. All rights reserved.",
      miskBadge: "Supported by Misk Foundation",
    },
  },
};

export type Language = "ar" | "en";
export type ContentType = typeof siteContent.ar;
