export const siteContent = {
  header: {
    logo: "Nahj",
    navLinks: [
      { label: "Tracks", href: "#tracks" },
      { label: "Framework", href: "#framework" },
      { label: "Impact", href: "#impact" },
      { label: "Principles", href: "#principles" },
      { label: "Get Involved", href: "#get-involved" },
    ],
  },

  hero: {
    headline: "Structured tracks empowering youth toward leadership, service, and opportunity.",
    subtext: "Nahj is a non-profit providing diverse youth programs, fostering leadership and providing necessary resources through structured pathways.",
    primaryCta: { label: "Explore the Tracks", href: "#tracks" },
    secondaryCta: { label: "Partner with Nahj", href: "#get-involved" },
  },

  metrics: {
    title: "Nahj at a Glance",
    subtitle: "Building tomorrow's leaders through structured programs",
    items: [
      { value: 2500, label: "Youth Served", tooltip: "Young people impacted by our programs", icon: "users" },
      { value: 150, label: "Sessions Delivered", tooltip: "Workshops, talks, and training sessions", icon: "presentation" },
      { value: 8000, label: "Volunteer Hours", tooltip: "Community service hours contributed", icon: "clock" },
      { value: 75, label: "Internship Matches", tooltip: "Youth placed in professional opportunities", icon: "briefcase" },
    ],
  },

  framework: {
    title: "How It Works",
    subtitle: "Three interconnected tracks guide youth from inspiration to opportunity",
    steps: [
      {
        id: "resala",
        number: 1,
        title: "Inspire",
        track: "Resala",
        description: "Exposure through talks with industry professionals",
      },
      {
        id: "badir",
        number: 2,
        title: "Engage",
        track: "Badir",
        description: "Service through volunteering and community work",
      },
      {
        id: "nomakkin",
        number: 3,
        title: "Enable",
        track: "Nomakkin",
        description: "Opportunity through internships and career matching",
      },
    ],
  },

  tracks: {
    title: "Track Navigator",
    subtitle: "Discover the pathway that fits your goals",
    items: [
      {
        id: "resala",
        name: "Resala",
        tagline: "Talks with Career Professionals",
        whatItIs: "Resala connects youth with industry leaders through curated speaker sessions designed to inspire and inform career decisions.",
        howItWorks: [
          { step: "Register", description: "Sign up for upcoming sessions", icon: "clipboard" },
          { step: "Attend", description: "Join live talks with professionals", icon: "video" },
          { step: "Connect", description: "Network and ask questions", icon: "message-circle" },
        ],
        outcomes: [
          "Exposure to diverse career paths",
          "Mentorship connections",
          "Informed career decision-making",
        ],
        sampleCards: [
          { title: "Tech Leadership", speaker: "Senior Engineer", format: "Virtual Talk", duration: "60 min" },
          { title: "Healthcare Careers", speaker: "Medical Director", format: "In-Person Panel", duration: "90 min" },
          { title: "Entrepreneurship 101", speaker: "Startup Founder", format: "Workshop", duration: "2 hours" },
        ],
        cta: { label: "Attend a Resala Session", href: "#get-involved" },
      },
      {
        id: "badir",
        name: "Badir",
        tagline: "Volunteering & Community Service",
        whatItIs: "Badir empowers youth to give back through structured volunteer opportunities that develop leadership and empathy.",
        howItWorks: [
          { step: "Browse", description: "Explore volunteer opportunities", icon: "search" },
          { step: "Commit", description: "Choose your time and role", icon: "calendar" },
          { step: "Serve", description: "Make an impact in your community", icon: "heart" },
        ],
        outcomes: [
          "Leadership skill development",
          "Community impact certification",
          "Service hours documentation",
        ],
        sampleCards: [
          { title: "Youth Mentor", commitment: "4 hrs/week", impact: "Guide younger students", location: "Local Schools" },
          { title: "Event Coordinator", commitment: "Project-based", impact: "Organize community events", location: "Various" },
          { title: "Outreach Ambassador", commitment: "2 hrs/week", impact: "Spread awareness", location: "Remote/Hybrid" },
        ],
        cta: { label: "Volunteer with Badir", href: "#get-involved" },
      },
      {
        id: "nomakkin",
        name: "Nomakkin",
        tagline: "Internship Matching",
        whatItIs: "Nomakkin bridges youth with professional internship opportunities tailored to their interests and skills.",
        howItWorks: [
          { step: "Profile", description: "Create your skills profile", icon: "user" },
          { step: "Match", description: "Get matched with opportunities", icon: "target" },
          { step: "Apply", description: "Submit applications with guidance", icon: "send" },
        ],
        outcomes: [
          "Professional work experience",
          "Industry connections",
          "Resume-building credentials",
        ],
        sampleCards: [
          { title: "Software Development Intern", duration: "3 months", location: "Hybrid", company: "Tech Startup" },
          { title: "Marketing Assistant", duration: "Summer", location: "On-site", company: "Media Agency" },
          { title: "Research Intern", duration: "6 months", location: "Remote", company: "Research Institute" },
        ],
        cta: { label: "Apply for Nomakkin", href: "#get-involved" },
      },
    ],
  },

  opportunityMatcher: {
    title: "Find Your Match",
    subtitle: "Discover internship opportunities tailored to you",
    disclaimer: "Sample opportunities shown for demonstration",
    interests: ["Technology", "Healthcare", "Business", "Arts & Design", "Education", "Engineering"],
    availability: ["Full-time (40 hrs/week)", "Part-time (20 hrs/week)", "Flexible", "Weekends only"],
    locations: ["Remote", "On-site", "Hybrid", "Any"],
    results: [
      { title: "Junior Developer", company: "InnovateTech", duration: "3 months", location: "Remote", match: 95 },
      { title: "UX Design Intern", company: "DesignCo", duration: "Summer", location: "Hybrid", match: 88 },
      { title: "Business Analyst", company: "ConsultGroup", duration: "6 months", location: "On-site", match: 82 },
    ],
  },

  impact: {
    title: "Impact & Achievements",
    subtitle: "Measuring our success through meaningful outcomes",
    description: "Since our founding, Nahj has connected thousands of youth with opportunities that shape their futures. Our programs focus on sustainable impact and measurable outcomes.",
    metricsSinceFoundation: [
      { value: 2500, label: "Youth Impacted" },
      { value: 150, label: "Sessions Held" },
      { value: 8000, label: "Service Hours" },
      { value: 75, label: "Internships" },
    ],
    metricsLastYear: [
      { value: 850, label: "Youth Impacted" },
      { value: 48, label: "Sessions Held" },
      { value: 2800, label: "Service Hours" },
      { value: 28, label: "Internships" },
    ],
  },

  principles: {
    title: "Principles & Values",
    subtitle: "The foundation of everything we do",
    items: [
      {
        title: "Structured Development",
        description: "We believe in systematic approaches to youth development with clear milestones and measurable progress.",
        icon: "layers",
      },
      {
        title: "Opportunity with Purpose",
        description: "Every opportunity we provide is designed to create lasting impact and meaningful career advancement.",
        icon: "target",
      },
      {
        title: "Youth-Centered Design",
        description: "Programs are shaped by youth input, ensuring relevance and resonance with the communities we serve.",
        icon: "users",
      },
      {
        title: "Community Responsibility",
        description: "We foster a sense of civic duty and encourage youth to contribute positively to their communities.",
        icon: "heart",
      },
    ],
  },

  founder: {
    name: "Ahmed Al-Rashid",
    title: "Founder & Executive Director",
    quote: "Every young person deserves a clear path to their potential. At Nahj, we build those pathways—structured, supportive, and full of opportunity.",
    readMore: "Ahmed founded Nahj after witnessing the gap between youth potential and accessible opportunities in the region.",
  },

  pathCards: {
    title: "Find Your Path",
    subtitle: "Choose how you want to engage with Nahj",
    cards: [
      {
        title: "I'm a Youth",
        description: "Explore programs designed to develop your skills and open doors",
        cta: { label: "Explore Tracks", href: "#tracks" },
        icon: "graduation-cap",
      },
      {
        title: "I Want to Volunteer",
        description: "Join our community of changemakers making real impact",
        cta: { label: "Join Badir", href: "#tracks", tab: "badir" },
        icon: "hand-helping",
      },
      {
        title: "I'm a Partner",
        description: "Collaborate with Nahj to empower the next generation",
        cta: { label: "Partner with Us", href: "#get-involved" },
        icon: "handshake",
      },
    ],
  },

  getInvolved: {
    title: "Get Involved with Nahj",
    subtitle: "Take the first step toward making a difference",
    cta: "Join the Movement",
    formFields: {
      name: { label: "Full Name", placeholder: "Enter your name" },
      email: { label: "Email Address", placeholder: "you@example.com" },
      role: { label: "I am a", options: ["Youth", "Volunteer", "Partner", "Other"] },
      message: { label: "Message (Optional)", placeholder: "Tell us how you'd like to get involved" },
    },
    successMessage: "Thank you — we will contact you soon.",
  },

  footer: {
    logo: "Nahj",
    tagline: "Empowering youth through structured pathways",
    links: [
      { label: "About", href: "#" },
      { label: "Programs", href: "#tracks" },
      { label: "Impact", href: "#impact" },
      { label: "Contact", href: "#get-involved" },
    ],
    contact: {
      email: "info@nahj.org",
      phone: "+1 (555) 123-4567",
    },
    copyright: "Nahj. All rights reserved.",
  },
};

export type Track = typeof siteContent.tracks.items[0];
export type Metric = typeof siteContent.metrics.items[0];
export type Principle = typeof siteContent.principles.items[0];
export type PathCard = typeof siteContent.pathCards.cards[0];
