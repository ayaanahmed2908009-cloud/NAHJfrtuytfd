export const siteContent = {
  ar: {
    header: {
      logo: "نهج",
      navLinks: [
        { label: "من نحن", href: "#about" },
        { label: "البرامج", href: "#tracks" },
        { label: "الأثر", href: "#impact" },
        { label: "تواصل معنا", href: "#get-involved" },
      ],
      langToggle: "EN",
    },

    hero: {
      headline: "نمكّن الشباب. نبني المستقبل.",
      subtext: "نهج جمعية غير ربحية تهدف إلى تمكين طلاب وطالبات المملكة من استكشاف مساراتهم المهنية من عمر مبكر، وبناء وعيهم بأنفسهم وبالفرص من حولهم.",
      primaryCta: { label: "استكشف البرامج", href: "#tracks" },
      secondaryCta: { label: "تعرف على نهج", href: "#about" },
    },

    about: {
      title: "ما هي نهج؟",
      description: "نهج جمعية غير ربحية أُطلقت بدعم من مؤسسة الأمير محمد بن سلمان (مسك)، وتهدف إلى تمكين طلاب وطالبات المملكة من استكشاف مساراتهم المهنية المختلفة من عمر مبكر، وبناء وعيهم بأنفسهم وبالفرص من حولهم.",
      miskBadge: "بدعم من مؤسسة مسك",
      pillars: [
        { icon: "compass", title: "استكشاف", description: "نفتح آفاقًا جديدة أمام الشباب" },
        { icon: "lightbulb", title: "وعي", description: "نبني فهمًا عميقًا للذات والفرص" },
        { icon: "rocket", title: "تمكين", description: "نجهّز الشباب لمستقبلهم المهني" },
      ],
    },

    tracks: {
      title: "برامج نهج",
      subtitle: "تنقسم برامج نهج إلى مسارين رئيسيين",
      items: [
        {
          id: "self-discovery",
          name: "مسار استكشاف الذات",
          tagline: "البرامج التطوعية",
          description: "يركّز على البرامج التطوعية، حيث نوفر فرصًا تطوعية تمكّن الطالب من اكتشاف نفسه، وتنمية خصاله الشخصية، وفهم ميوله وقدراته من خلال التجربة.",
          icon: "heart",
        },
        {
          id: "career-exploration",
          name: "مسار استكشاف المسار المهني",
          tagline: "التجربة والمحتوى",
          description: "وينقسم إلى نوعين من البرامج: برامج التجربة وبرامج المحتوى.",
          subPrograms: [
            {
              name: "برامج التجربة",
              description: "فرص تدريبية وتجارب عملية واقعية تُمكّن الشباب من خوض تجربة العمل في مسارات مهنية مختلفة.",
              icon: "briefcase",
            },
            {
              name: "برامج المحتوى",
              description: "جلسات ولقاءات تعريفية مع أشخاص يعملون في مجالات مختلفة، تساعد الطالب على فهم المسار، طبيعته، وتحدياته من خلال التجربة البشرية المباشرة.",
              icon: "users",
            },
          ],
          icon: "compass",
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
        { label: "البرامج", href: "#tracks" },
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
        { label: "Programs", href: "#tracks" },
        { label: "Impact", href: "#impact" },
        { label: "Contact", href: "#get-involved" },
      ],
      langToggle: "عربي",
    },

    hero: {
      headline: "Empowering Youth. Building Futures.",
      subtext: "Nahj is a non-profit organization that aims to empower students in Saudi Arabia to explore their career paths from an early age, building self-awareness and understanding of the opportunities around them.",
      primaryCta: { label: "Explore Programs", href: "#tracks" },
      secondaryCta: { label: "About Nahj", href: "#about" },
    },

    about: {
      title: "What is Nahj?",
      description: "Nahj is a non-profit organization launched with the support of the Mohammed bin Salman Foundation (Misk), aiming to empower students in Saudi Arabia to explore their various career paths from an early age, building self-awareness and understanding of the opportunities around them.",
      miskBadge: "Supported by Misk Foundation",
      pillars: [
        { icon: "compass", title: "Explore", description: "Opening new horizons for youth" },
        { icon: "lightbulb", title: "Awareness", description: "Building deep understanding of self and opportunities" },
        { icon: "rocket", title: "Empower", description: "Preparing youth for their career future" },
      ],
    },

    tracks: {
      title: "Nahj Programs",
      subtitle: "Our programs are divided into two main tracks",
      items: [
        {
          id: "self-discovery",
          name: "Self-Discovery Track",
          tagline: "Volunteer Programs",
          description: "Focuses on volunteer programs, providing opportunities that enable students to discover themselves, develop personal qualities, and understand their interests and abilities through experience.",
          icon: "heart",
        },
        {
          id: "career-exploration",
          name: "Career Exploration Track",
          tagline: "Experience & Content",
          description: "Divided into two types of programs: Experience Programs and Content Programs.",
          subPrograms: [
            {
              name: "Experience Programs",
              description: "Training opportunities and real-world practical experiences that enable youth to experience work in different career paths.",
              icon: "briefcase",
            },
            {
              name: "Content Programs",
              description: "Sessions and meetings with people working in different fields, helping students understand the career path, its nature, and challenges through direct human experience.",
              icon: "users",
            },
          ],
          icon: "compass",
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
        { label: "Programs", href: "#tracks" },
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
