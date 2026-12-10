export const siteContent = {
  ar: {
    header: {
      logo: "نهج",
      navLinks: [
        { label: "من نحن", href: "#about" },
        { label: "البرامج", href: "#tracks" },
        { label: "الأثر", href: "#impact" },
        { label: "الجلسات", href: "/sessions" },
        { label: "الأعضاء", href: "/members" },
        { label: "المنشورات", href: "/publications" },
        { label: "شركاؤنا", href: "#partners" },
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
      subtitle: "تنقسم برامج نهج إلى مسارين رئيسيين",
      items: [
        {
          id: "track-1",
          name: "اكتشف نهجك",
          description: "مسار يهدف إلى مساعدة الشباب في تحديد توجهاتهم المهنية من خلال برامج متخصصة.",
          programs: [
            {
              id: "nahjak",
              name: "اكتشفت نهجك",
              tagline: "برنامج التمكين المهني",
              description: "برنامج يُمكّن الشباب من اكتساب المهارات العملية والخبرات المهنية من خلال فرص تدريبية حقيقية.",
              icon: "briefcase",
              details: "نهجك هو برنامج التدريب العملي الرائد، حيث نوفر للشباب فرصًا للتدريب في أفضل الشركات والمؤسسات السعودية والعالمية.",
              achievements: [
                "500+ فرصة تدريبية سنوياً",
                "100+ شركة ومؤسسة شريكة",
                "85% نسبة رضا المتدربين",
              ],
              activities: [
                { title: "التدريب الصيفي", description: "فرص تدريبية في كبرى الشركات السعودية والعالمية" },
                { title: "ورش تطوير المهارات", description: "جلسات تدريبية متخصصة في مهارات القرن الحادي والعشرين" },
                { title: "لقاءات مع المحترفين", description: "تواصل مباشر مع قيادات ومحترفين من مختلف القطاعات" },
                { title: "الإرشاد المهني", description: "برنامج مرافق مهني يربطك بمتخصص في مجالك" },
                { title: "المحاكاة الوظيفية", description: "تجربة يوم عمل حقيقي داخل بيئة مؤسسية متكاملة" },
              ],
            },
            {
              id: "resala",
              name: "رسالة",
              tagline: "برنامج الإلهام والتوعية",
              description: "جلسات ولقاءات تعريفية مع محترفين وخبراء من مختلف المجالات، تساعد الطالب على فهم المسارات المهنية.",
              icon: "users",
              details: "رسالة هو برنامج المحتوى والإلهام، حيث نستضيف محترفين ورياديين وخبراء لمشاركة خبراتهم.",
              achievements: [
                "200+ جلسة تعريفية",
                "150+ متحدث ملهم",
                "آلاف الطلاب المستفيدين",
              ],
              activities: [
                { title: "جلسات الخبراء", description: "حوارات مباشرة مع متخصصين من مختلف المجالات المهنية" },
                { title: "محاضرات التعريف المهني", description: "تعرّف على متطلبات وتفاصيل كل مسار وظيفي" },
                { title: "حلقات النقاش المفتوحة", description: "نقاشات جماعية حول توجهات سوق العمل ومستقبل المهن" },
                { title: "قصص النجاح", description: "استمع إلى تجارب حقيقية ملهمة من شباب اليوم وقادة الغد" },
                { title: "البودكاست المهني", description: "محتوى صوتي أسبوعي يناقش أحدث اتجاهات القطاعات المختلفة" },
              ],
            }
          ]
        },
        {
          id: "track-2",
          name: "اكتشف ذاتك",
          description: "مسار يركز على تنمية الشخصية واكتشاف القدرات الذاتية من خلال العمل التطوعي.",
          programs: [
            {
              id: "badir",
              name: "بادر",
              tagline: "برنامج العمل التطوعي",
              description: "فرص تطوعية تمكّن الطالب من اكتشاف نفسه، وتنمية خصاله الشخصية، وفهم ميوله وقدراته.",
              icon: "heart",
              details: "بادر هو برنامج العمل التطوعي في نهج، حيث نمكّن الشباب من المشاركة الفعّالة في خدمة المجتمع.",
              achievements: [
                "3,000+ متطوع نشط",
                "15,000+ ساعة تطوعية",
                "تأثير مباشر على المجتمع",
              ],
              activities: [
                { title: "التطوع في المستشفيات", description: "مساعدة المرضى وذويهم في البيئات الطبية" },
                { title: "المبادرات البيئية", description: "حملات تشجير وتنظيف وتوعية بيئية في المجتمعات المحلية" },
                { title: "دعم ذوي الاحتياجات الخاصة", description: "برامج ترفيهية وتعليمية مصممة لمن يحتاجون إلى دعم إضافي" },
                { title: "الفعاليات المجتمعية", description: "تنظيم وإدارة الأنشطة والفعاليات الخيرية في المنطقة" },
                { title: "تعليم الأطفال", description: "جلسات دعم تعليمي ومحو أمية للأطفال في المناطق المحتاجة" },
              ],
            }
          ]
        },
      ],
    },

    reach: {
      title: "أين وصلت نهج",
      subtitle: "نفخر بتواجدنا في عدة مناطق ودول لتمكين الشباب",
      fallbackCount: "٦",
      fallbackLabel: "مواقع حول العالم",
      locations: [
        { name: "الرياض", country: "السعودية" },
        { name: "جدة", country: "السعودية" },
        { name: "المنطقة الشرقية", country: "السعودية" },
        { name: "الكويت", country: "الكويت" },
        { name: "برلين", country: "ألمانيا" },
        { name: "أبو ظبي", country: "الإمارات" },
      ],
    },

    impact: {
      title: "أثرنا",
      subtitle: "أرقام تحكي قصة التمكين",
      items: [
        { value: "10,000+", label: "طالب وطالبة", description: "استفادوا من برامج نهج خلال آخر سنتين" },
        { value: "30,000+", label: "ساعة", description: "من التوعية والإرشاد المهني" },
        { value: "25+", label: "مسار مهني", description: "تغطية عبر مختلف برامج نهج" },
        { value: "40+", label: "شركة شريكة", description: "من أفضل الشركات المحلية والعالمية" },
        { value: "70+", label: "مدرسة وجامعة", description: "في جميع أنحاء المملكة والمنطقة" },
      ],
    },

    getInvolved: {
      title: "انضم إلينا",
      subtitle: "ابدأ رحلتك اليوم وسجّل كمستكشف في نهج، بخطوات بسيطة ومعلومات أساسية، لتكون جزءًا من رحلة اكتشافك لذاتك ومسارك المهني.",
      quote: "نهج… حيث يلتقي مسارك بالهدف.",
      cta: "كن عضوًا",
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
        { label: "الترخيص", href: "/license.pdf" },
      ],
      contact: {
        email: "info@nahj.org.sa",
      },
      copyright: "نهج. جميع الحقوق محفوظة.",
      miskBadge: "صادر بدعم من مؤسسة مسك",
    },
  },

  en: {
    header: {
      logo: "Nahj",
      navLinks: [
        { label: "About", href: "#about" },
        { label: "Programs", href: "#tracks" },
        { label: "Impact", href: "#impact" },
        { label: "Sessions", href: "/sessions" },
        { label: "Members", href: "/members" },
        { label: "Publications", href: "/publications" },
        { label: "Partners", href: "#partners" },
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
      subtitle: "Our programs are divided into two main paths",
      items: [
        {
          id: "track-1",
          name: "Discover Your Path",
          description: "A path focused on helping youth define their career directions through specialized programs.",
          programs: [
            {
              id: "nahjak",
              name: "Discover Your Path",
              tagline: "Career Empowerment Program",
              description: "A program that empowers youth to gain practical skills through real opportunities.",
              icon: "briefcase",
              details: "Discover Your Path is our flagship training program, providing youth with opportunities at top companies.",
              achievements: [
                "500+ Training Opportunities",
                "100+ Partner Companies",
                "85% Satisfaction Rate",
              ],
              activities: [
                { title: "Summer Internships", description: "Placements at leading Saudi and global companies" },
                { title: "Skills Development Workshops", description: "Hands-on training in 21st century professional skills" },
                { title: "Professional Networking", description: "Direct access to industry leaders and executives" },
                { title: "Career Mentorship", description: "One-on-one guidance from a mentor in your field" },
                { title: "Job Simulation Days", description: "Experience a real workday inside a professional environment" },
              ],
            },
            {
              id: "resala",
              name: "Resala",
              tagline: "Inspiration & Awareness Program",
              description: "Sessions with professionals to help students understand various career paths.",
              icon: "users",
              details: "Resala is our content program, hosting professionals to share their experiences.",
              achievements: [
                "200+ Information Sessions",
                "150+ Inspiring Speakers",
                "Thousands of Students Benefited",
              ],
              activities: [
                { title: "Expert Sessions", description: "Live conversations with specialists across industries" },
                { title: "Career Path Lectures", description: "Deep dives into what each profession really looks like" },
                { title: "Open Panels", description: "Group discussions on future job markets and emerging fields" },
                { title: "Success Stories", description: "Inspiring first-hand accounts from young leaders and pioneers" },
                { title: "Professional Podcast", description: "Weekly audio content covering the latest industry trends" },
              ],
            }
          ]
        },
        {
          id: "track-2",
          name: "Discover Yourself",
          description: "A path focused on personal development and self-discovery through volunteer work.",
          programs: [
            {
              id: "badir",
              name: "Badir",
              tagline: "Volunteer Work Program",
              description: "Volunteer opportunities that enable students to discover their interests.",
              icon: "heart",
              details: "Badir is our volunteer program, empowering youth to serve the community.",
              achievements: [
                "3,000+ Active Volunteers",
                "15,000+ Volunteer Hours",
                "Direct Community Impact",
              ],
              activities: [
                { title: "Hospital Volunteering", description: "Supporting patients and families in medical facilities" },
                { title: "Environmental Initiatives", description: "Tree planting, clean-up drives, and community eco-awareness" },
                { title: "Special Needs Support", description: "Recreational and educational programs for those needing extra care" },
                { title: "Community Events", description: "Organizing and managing local charity activities and fairs" },
                { title: "Child Education", description: "Tutoring and literacy sessions for children in underserved areas" },
              ],
            }
          ]
        },
      ],
    },

    reach: {
      title: "Where Nahj Has Reached",
      subtitle: "Proudly present in multiple regions and countries to empower youth",
      fallbackCount: "6",
      fallbackLabel: "locations worldwide",
      locations: [
        { name: "Riyadh", country: "Saudi Arabia" },
        { name: "Jeddah", country: "Saudi Arabia" },
        { name: "Eastern Province", country: "Saudi Arabia" },
        { name: "Kuwait City", country: "Kuwait" },
        { name: "Berlin", country: "Germany" },
        { name: "Abu Dhabi", country: "UAE" },
      ],
    },

    impact: {
      title: "Our Impact",
      subtitle: "Numbers that tell the story of empowerment",
      items: [
        { value: "10,000+", label: "Students", description: "benefited from Nahj programs in the last two years" },
        { value: "30,000+", label: "Hours", description: "of career awareness and guidance" },
        { value: "25+", label: "Career Paths", description: "covered across various Nahj programs" },
        { value: "40+", label: "Partner Companies", description: "from top local and international organizations" },
        { value: "70+", label: "Schools & Universities", description: "across the Kingdom and the region" },
      ],
    },

    getInvolved: {
      title: "Join Us",
      subtitle: "Start your journey today and register as an explorer at Nahj. With simple steps and basic information, become part of the journey to discover yourself and your career path.",
      quote: "Nahj... where your path meets your purpose.",
      cta: "Become a Member",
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
        { label: "License", href: "/license.pdf" },
      ],
      contact: {
        email: "info@nahj.org.sa",
      },
      copyright: "Nahj. All rights reserved.",
      miskBadge: "Published by Misk",
    },
  },
};

export type Language = "ar" | "en";
export type ContentType = typeof siteContent.ar;
