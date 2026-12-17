import type { IconName } from "@/components/Icon";

export const site = {
  name: "3S HR Consulting",
  tagline: "Your HR Partner",
  phone: "+971 56 433 1128",
  phoneHref: "tel:+971564331128",
  whatsapp: "https://wa.me/971564331128",
  email: "admin@3shrconsulting.com",
  address: "27th Floor, Sheikh Rashid Tower, World Trade Centre, Dubai, UAE",
  mapsQuery: "Sheikh Rashid Tower World Trade Centre Dubai",
  social: {
    facebook: "https://www.facebook.com/3S-HR-Consulting-100410446156377",
    instagram: "https://www.instagram.com/3shrconsulting/",
    linkedin: "https://www.linkedin.com/company/3shr-consulting",
  },
};

export type Service = {
  slug: string;
  /** Card / hero background photo (free Unsplash License), in public/images. */
  image: string;
  /** Second photo for the intro block, so it differs from the hero. */
  introImage: string;
  title: string;
  short: string;
  icon: IconName;
  group: "Talent Acquisition" | "HR Solutions" | "Training";
  accent: "magenta" | "orange" | "violet" | "sky";
  hero: { eyebrow: string; title: string; highlight: string; lead: string };
  intro: string;
  price?: { label: string; value: string; note?: string; was?: string };
  features: { title: string; text: string; icon?: IconName }[];
  featuresTitle: string;
  bullets?: { title: string; items: string[] };
  process?: { title: string; text: string }[];
  pricingTable?: { title: string; rows: { label: string; value: string; sub?: string }[]; note?: string };
};

const serviceList: Omit<Service, "image" | "introImage">[] = [
  {
    slug: "recruitment",
    title: "Recruitment & Talent Acquisition",
    short: "End-to-end hiring from junior positions to executive and director roles, with 1 free replacement.",
    icon: "search-user",
    group: "Talent Acquisition",
    accent: "magenta",
    hero: {
      eyebrow: "Recruitment Services",
      title: "Find the right talent.",
      highlight: "Build a stronger team.",
      lead: "From junior positions to executive and director roles, we run your recruitment end-to-end, so you hire better, faster and smarter.",
    },
    intro:
      "Through our partnerships with leading firms across Dubai and the UAE, we headhunt managerial to executive talent for banking, IT, aviation, maritime, oil & gas, hospitality and tech start-ups. We don't just fill positions, we help you build teams that drive success.",
    price: { label: "Starting from", value: "4,000 AED", note: "Per successful hire, based on the candidate's annual salary package" },
    featuresTitle: "What's included",
    features: [
      { title: "End-to-End Recruitment", text: "From understanding your requirement to final onboarding.", icon: "route" },
      { title: "Candidate Sourcing & Screening", text: "Access to our extensive talent network across the UAE.", icon: "users" },
      { title: "Interviews & Assessments", text: "Thorough evaluation to make sure every hire is the right fit.", icon: "clipboard" },
      { title: "Offer Negotiation", text: "Ensuring a win-win outcome for both sides.", icon: "handshake" },
      { title: "1 Free Replacement", text: "If the employee leaves within 3 months of joining.", icon: "shield" },
      { title: "Post-Placement Support", text: "We stay with you after the offer is signed.", icon: "heart" },
    ],
    process: [
      { title: "Initial Consultation", text: "We understand your business, culture and hiring needs." },
      { title: "Job Analysis & Description", text: "We define the role, responsibilities and ideal profile." },
      { title: "Sourcing & Screening", text: "We search our network and screen qualified candidates." },
      { title: "Candidate Selection", text: "Shortlisting, interviews, background checks and assessments." },
      { title: "Offer & Onboarding", text: "Offer negotiation, onboarding and post-placement support." },
      { title: "Free Replacement", text: "One free replacement if the hire leaves within 3 months." },
    ],
    pricingTable: {
      title: "Transparent pricing",
      rows: [
        { label: "Below 60,000 AED / year", value: "4,000 AED" },
        { label: "60,000 – 100,000 AED / year", value: "5,000 AED" },
        { label: "Above 100,000 AED / year", value: "1 Month Salary", sub: "Equivalent to one month's salary of the candidate" },
      ],
      note: "Pricing is based on the candidate's annual salary package.",
    },
    bullets: {
      title: "Industries we recruit for",
      items: ["IT & Technology", "Corporate", "Hospitality", "Manufacturing", "Digital Marketing", "Aviation", "Banking", "Maritime", "Oil & Gas", "Tech Start-ups"],
    },
  },
  {
    slug: "emiratisation",
    title: "Emiratisation Recruitment",
    short: "Meet your Emiratisation targets with pre-screened Emirati talent and full MOHRE compliance.",
    icon: "flag",
    group: "Talent Acquisition",
    accent: "orange",
    hero: {
      eyebrow: "Supporting UAE Vision 2031",
      title: "Empowering UAE talent.",
      highlight: "Building a stronger nation.",
      lead: "We help your business meet Emiratisation goals by connecting you with qualified, motivated Emirati talent while ensuring full compliance with UAE regulations.",
    },
    intro:
      "Partner with us to contribute to the UAE's sustainable growth through meaningful Emirati employment. We align with your target roles and NAFIS requirements, then support you from hiring all the way to retention.",
    price: { label: "Starting from", value: "6,000 AED", note: "Per successful hire" },
    featuresTitle: "How we help",
    features: [
      { title: "Pre-screened Emirati Talent Pool", text: "Access qualified, motivated Emirati candidates ready to contribute.", icon: "users" },
      { title: "Emiratisation Strategy & Planning", text: "A clear plan aligned with your targets and NAFIS requirements.", icon: "chart" },
      { title: "MOHRE Compliance & Documentation", text: "Complete documentation and compliance assistance.", icon: "scale" },
      { title: "Onboarding & Retention Support", text: "We help you retain and grow your Emirati talent.", icon: "heart" },
      { title: "Achieve & Maintain Targets", text: "Hit your Emiratisation targets and stay there.", icon: "target" },
    ],
    process: [
      { title: "Understanding Your Goals", text: "We align with your target roles and NAFIS requirements." },
      { title: "Talent Sourcing & Screening", text: "We identify and assess top Emirati candidates." },
      { title: "Interviews & Assessment", text: "We ensure the right fit for your culture and role." },
      { title: "Offer & Onboarding", text: "Smooth hiring with documentation and MOHRE support." },
      { title: "Post-Placement & Retention", text: "We help you retain and grow Emirati talent." },
    ],
    pricingTable: {
      title: "Transparent pricing",
      rows: [
        { label: "Junior / Entry Level (up to 3 years)", value: "6,000 AED", sub: "Per successful hire. Ideal for fresh graduates and entry-level roles." },
        { label: "Mid Level (3 – 8 years)", value: "8,000 AED", sub: "Per successful hire. For skilled professionals with relevant experience." },
        { label: "Senior / Specialist (8+ years)", value: "1 Month Salary", sub: "For senior, specialist and hard-to-fill roles." },
      ],
      note: "Pricing is based on the candidate's annual salary package.",
    },
    bullets: {
      title: "Why partner with 3S HR Consulting?",
      items: [
        "Deep understanding of the UAE labour market & Emiratisation regulations",
        "Strong network with universities, graduates & Emirati talent communities",
        "Proven track record in placing quality Emirati professionals",
        "End-to-end support from hiring to retention",
        "Committed to your success and the UAE's future",
      ],
    },
  },
  {
    slug: "hr-outsourcing",
    title: "HR Outsourcing",
    short: "A fully managed HR department on a flexible monthly plan, sized to your company.",
    icon: "building",
    group: "HR Solutions",
    accent: "violet",
    hero: {
      eyebrow: "HR Outsourcing (Monthly)",
      title: "Your HR department,",
      highlight: "fully managed.",
      lead: "Outsource recruitment support, payroll, benefits, compliance and employee relations to reduce costs and remove the admin burden, so you can focus on growth.",
    },
    intro:
      "Our HR experts become an extension of your team. We handle the full employee lifecycle in line with UAE Labour Law, on flexible plans tailored to your company size and business needs.",
    price: { label: "Starting from", value: "2,500 AED", note: "Per month, for 1 – 5 employees" },
    featuresTitle: "Areas of support",
    features: [
      { title: "HR Administration", text: "Employee lifecycle, time & attendance, records, policy, compliance and reporting.", icon: "folder" },
      { title: "New Hire Orientation", text: "Welcoming and onboarding new employees the right way.", icon: "sparkle" },
      { title: "Employee Files", text: "Accurate, compliant and well-organised employee documentation.", icon: "file" },
      { title: "Disciplinary Actions", text: "Fair, documented and legally compliant disciplinary processes.", icon: "scale" },
      { title: "Terminations", text: "End-of-service entitlements, gratuity and benefits handled correctly.", icon: "logout" },
      { title: "Performance Review Training", text: "Equip managers to run effective performance reviews.", icon: "chart" },
      { title: "Final Interview & Offer Letters", text: "Assistance with final interviews and offer letters.", icon: "mail" },
    ],
    pricingTable: {
      title: "Flexible plans based on company size",
      rows: [
        { label: "1 – 5 Employees", value: "2,500 AED" },
        { label: "6 – 10 Employees", value: "5,000 AED" },
        { label: "11 – 30 Employees", value: "7,500 AED" },
        { label: "31 – 50 Employees", value: "10,000 AED" },
        { label: "50+ Employees", value: "Custom Pricing" },
      ],
      note: "Monthly pricing. Fully managed HR support tailored to your business needs.",
    },
    bullets: {
      title: "Benefits of outsourcing HR",
      items: ["Reduce costs", "Improve efficiency", "Comply with UAE laws", "Access HR expertise", "Drive business growth"],
    },
  },
  {
    slug: "hr-compliance-bundle",
    title: "HR Compliance Bundle",
    short: "A complete HR setup: ready-to-use templates, forms and letters aligned with UAE Labour Law.",
    icon: "box",
    group: "HR Solutions",
    accent: "magenta",
    hero: {
      eyebrow: "Complete HR setup for your business",
      title: "All the HR essentials.",
      highlight: "One complete solution.",
      lead: "Save time, stay compliant and empower your people with ready-to-use HR resources, designed for businesses in the UAE.",
    },
    intro:
      "Perfect for organisations without a dedicated HR team. The HR Compliance Bundle gives you legally sound templates, forms, letters and a basic HR audit. Everything you need to run HR professionally from day one.",
    price: { label: "One-time investment", value: "5,000 AED", was: "10,000 AED", note: "Limited offer. No hidden costs." },
    featuresTitle: "What's included",
    features: [
      { title: "Employment Templates", text: "Personalised offer letter and employment contract for new hires. Legally sound templates aligned with UAE Labour Law (MOHRE compliant).", icon: "file" },
      { title: "Recruitment Process", text: "Interview evaluation form, telephone interview evaluation form and job description template to attract and select the right talent.", icon: "search-user" },
      { title: "Basic HR Audit", text: "We take a random sample of 5 employees, audit them and provide a basic HR compliance report with key recommendations.", icon: "check-badge" },
      { title: "HR Forms", text: "A comprehensive range of forms for evaluation, requests, disciplinary actions, termination, exit and more, across the employee lifecycle.", icon: "clipboard" },
      { title: "HR Templates", text: "Onboarding checklists, activity trackers and performance improvement resources. Templates for every HR eventuality.", icon: "folder" },
      { title: "HR Letters", text: "Up to 30 ready-to-use letter templates, fully compliant with UAE regulations. Prepare for every scenario with confidence.", icon: "mail" },
      { title: "FAQs for Non-HR Managers", text: "Plain answers to the HR questions managers ask most, so they can act with confidence.", icon: "chat" },
    ],
    bullets: {
      title: "Why the HR Compliance Bundle",
      items: ["UAE Labour Law compliant", "Save time & reduce effort", "Professional & easy to use", "HR policy templates & documents", "FAQs for non-HR managers", "Supporting your business growth"],
    },
  },
  {
    slug: "hr-manual-handbook",
    title: "HR Manual Handbook",
    short: "A comprehensive employee handbook aligned with UAE Labour Law.",
    icon: "book",
    group: "HR Solutions",
    accent: "orange",
    hero: {
      eyebrow: "HR Manual Handbook",
      title: "One handbook.",
      highlight: "Every policy covered.",
      lead: "A clear, comprehensive policy guide aligned with UAE Labour Law, so your people know their rights, responsibilities and how your workplace works.",
    },
    intro:
      "Your HR Manual Handbook sets expectations, protects your business and builds a consistent culture. We tailor it to your organisation, covering leave, compensation, working hours, rights and responsibilities, confidentiality and ethics.",
    price: { label: "Special offer", value: "5,000 AED", was: "12,000 AED" },
    featuresTitle: "Comprehensive coverage",
    features: [
      { title: "Employee Rights & Responsibilities", text: "Clear rights and obligations for every employee.", icon: "scale" },
      { title: "Payroll & Operations", text: "Working hours, compensation and payroll policies.", icon: "wallet" },
      { title: "Benefits", text: "Leave, allowances and employee benefits explained.", icon: "gift" },
      { title: "Technology", text: "Acceptable use of systems, devices and data.", icon: "laptop" },
      { title: "Workplace Information", text: "Everything employees need to know about your workplace.", icon: "building" },
      { title: "Professional Conduct", text: "Confidentiality, ethics and code of conduct.", icon: "badge" },
      { title: "Safety", text: "Health and safety policies to protect your people.", icon: "shield" },
    ],
  },
  {
    slug: "hr-audit",
    title: "HR Audit",
    short: "A comprehensive 14-point review of your HR practices, policies and processes.",
    icon: "check-badge",
    group: "HR Solutions",
    accent: "sky",
    hero: {
      eyebrow: "HR Audit Services",
      title: "Strengthen. Streamline.",
      highlight: "Stay compliant.",
      lead: "A comprehensive review of your HR practices, policies and processes to identify gaps, ensure compliance and drive organisational excellence.",
    },
    intro:
      "We evaluate your policies, documentation, recruitment, performance management and compliance, then deliver clear, prioritised recommendations so you can fix risks before they become issues.",
    featuresTitle: "What we audit: 14 areas",
    features: [
      { title: "Compliance Checklist", text: "Ensure adherence to employment laws & regulations." },
      { title: "HR Policy Review", text: "Align policies with best practices & business goals." },
      { title: "Recruitment & Hiring Audit", text: "Evaluate hiring process, job roles & selection methods." },
      { title: "Employee Onboarding", text: "Assess onboarding experience & effectiveness." },
      { title: "Employee Benefits Review", text: "Analyse benefits, cost-effectiveness & compliance." },
      { title: "Training Needs Assessment", text: "Identify skill gaps & development opportunities." },
      { title: "Employee File Audit", text: "Ensure documentation accuracy & legal compliance." },
      { title: "Compensation & Benefits Review", text: "Review salary structures, incentives & competitiveness." },
      { title: "Performance Management Review", text: "Evaluate KPIs, feedback systems & recognition." },
      { title: "Diversity & Inclusion Audit", text: "Assess inclusivity practices & workforce diversity." },
      { title: "Exit Interviews", text: "Gain insights to improve retention & culture." },
      { title: "HR Analytics & Metrics", text: "Track turnover, engagement & workforce trends." },
      { title: "Employee Engagement Survey", text: "Measure satisfaction, morale & growth opportunities." },
      { title: "HR Technology Assessment", text: "Evaluate HR systems, tools & efficiency." },
    ],
    bullets: {
      title: "Why choose our HR audit?",
      items: ["Identify risks before they become issues", "Improve efficiency & HR processes", "Ensure legal compliance", "Enhance employee experience", "Data-driven HR decisions"],
    },
  },
  {
    slug: "training-development",
    title: "Training for Effective HR Management",
    short: "Leadership, soft skills and performance management training that builds capability.",
    icon: "graduation",
    group: "Training",
    accent: "violet",
    hero: {
      eyebrow: "Training & Development",
      title: "Develop your people.",
      highlight: "Elevate your business.",
      lead: "Practical training programmes that equip managers and teams with the skills to lead, perform and grow.",
    },
    intro:
      "Our training programmes are designed around your organisation's goals. We build capability in leadership, soft skills and performance management, helping your managers handle people matters with confidence.",
    featuresTitle: "Training programmes",
    features: [
      { title: "Leadership Development", text: "Build confident leaders who inspire and deliver results.", icon: "star" },
      { title: "Soft Skills", text: "Communication, teamwork and professional effectiveness.", icon: "chat" },
      { title: "Performance Management", text: "Set goals, give feedback and run fair, effective reviews.", icon: "chart" },
      { title: "HR for Non-HR Managers", text: "Essential HR knowledge for line managers and business owners.", icon: "users" },
      { title: "UAE Labour Law Essentials", text: "Understand your obligations and stay compliant.", icon: "scale" },
      { title: "Tailored Workshops", text: "Programmes customised to your team's specific needs.", icon: "sparkle" },
    ],
  },
  {
    slug: "anti-harassment-training",
    title: "Anti-Harassment Training",
    short: "Build a safe, respectful workplace with compliance-focused anti-harassment training.",
    icon: "shield",
    group: "Training",
    accent: "magenta",
    hero: {
      eyebrow: "Anti-Harassment Training",
      title: "A safe, respectful",
      highlight: "workplace for everyone.",
      lead: "Equip your employees and managers to recognise, prevent and respond to harassment, protecting your people and your business.",
    },
    intro:
      "A respectful workplace is a productive workplace. Our training covers legal compliance, retaliation prevention and managerial responsibilities, giving everyone clarity on expected behaviour and how to raise concerns.",
    featuresTitle: "What the training covers",
    features: [
      { title: "Legal Compliance", text: "Understand legal obligations and workplace standards.", icon: "scale" },
      { title: "Recognising Harassment", text: "Identify inappropriate behaviour in all its forms.", icon: "eye" },
      { title: "Retaliation Prevention", text: "Protect those who speak up and report concerns.", icon: "shield" },
      { title: "Managerial Responsibilities", text: "How managers should respond, investigate and act.", icon: "badge" },
      { title: "Reporting Procedures", text: "Clear, confidential channels for raising concerns.", icon: "chat" },
      { title: "Respectful Culture", text: "Build an inclusive environment where everyone thrives.", icon: "heart" },
    ],
  },
];

const introImages: Record<string, string> = {
  recruitment: "/images/job-seekers.jpg",
  emiratisation: "/images/tier-mid.jpg",
  "hr-outsourcing": "/images/about-team.jpg",
  "hr-compliance-bundle": "/images/why-compliance.jpg",
  "hr-manual-handbook": "/images/svc-hr-compliance-bundle.jpg",
  "hr-audit": "/images/ind-digital-marketing.jpg",
  "training-development": "/images/about-mission.jpg",
  "anti-harassment-training": "/images/svc-hr-outsourcing.jpg",
};

export const services: Service[] = serviceList.map((s) => ({
  ...s,
  image: `/images/svc-${s.slug}.jpg`,
  introImage: introImages[s.slug] ?? `/images/svc-${s.slug}.jpg`,
}));

export const serviceGroups = ["Talent Acquisition", "HR Solutions", "Training"] as const;

export const getService = (slug: string) => services.find((s) => s.slug === slug);

/**
 * Client / candidate testimonials shown in the reviews slider (after any live Google reviews).
 * Add real reviews here — copy them word for word from Google or from the client, with their permission.
 */
export const testimonials: { name: string; role: string; quote: string; rating?: number }[] = [
  {
    name: "M Alshamsi",
    role: "Emirati Professional",
    quote:
      "3S HR Consulting supported my job search in Dubai with real commitment to Emirati hiring. Professional, responsive and genuinely helpful throughout.",
  },
  {
    name: "Arpine Deroyan",
    role: "Placed Candidate",
    quote:
      "I'm truly grateful to the 3S HR team for helping me secure a great job opportunity. They guided me at every step with care and professionalism.",
  },
  {
    name: "Sushmi Sudhagaran",
    role: "Placed Candidate",
    quote:
      "Timely service throughout the whole recruitment process, right up to receiving my offer letter. Highly recommended.",
  },
];

export const whyUs: { title: string; text: string; icon: IconName; image: string }[] = [
  { title: "Compliance & Quality", text: "We keep pace with UAE labour law and continuously train our team, so your HR is always compliant.", icon: "scale", image: "/images/why-compliance.jpg" },
  { title: "Drive in HR Excellence", text: "We optimise your HR processes to support efficiency and sustainable growth.", icon: "chart", image: "/images/why-excellence.jpg" },
  { title: "Client-Centric Approach", text: "We build long-term partnerships with solutions tailored to your business.", icon: "handshake", image: "/images/why-client.jpg" },
];

export const trustBadges = [
  "UAE Labour Law Compliant",
  "MOHRE Compliant",
  "100% Confidential",
  "Supporting UAE Vision 2031",
  "Tailored Hiring Solutions",
  "Trusted by Businesses Across the UAE",
  "No Hidden Costs",
];

export const industries = [
  { name: "IT & Technology", image: "/images/ind-it.jpg" },
  { name: "Banking & Finance", image: "/images/ind-banking.jpg" },
  { name: "Aviation", image: "/images/ind-aviation.jpg" },
  { name: "Hospitality", image: "/images/ind-hospitality.jpg" },
  { name: "Oil & Gas", image: "/images/ind-oil-gas.jpg" },
  { name: "Maritime", image: "/images/ind-maritime.jpg" },
  { name: "Manufacturing", image: "/images/ind-manufacturing.jpg" },
  { name: "Digital Marketing", image: "/images/ind-digital-marketing.jpg" },
  { name: "Corporate", image: "/images/ind-corporate.jpg" },
  { name: "Tech Start-ups", image: "/images/ind-startups.jpg" },
];

export const emiratiTiers = [
  { level: "Junior / Entry Level", exp: "Up to 3 years", price: "6,000 AED", note: "Ideal for fresh graduates and entry-level roles.", image: "/images/tier-junior.jpg", grad: "from-violet to-indigo" },
  { level: "Mid Level", exp: "3 – 8 years", price: "8,000 AED", note: "For skilled professionals with relevant experience.", image: "/images/tier-mid.jpg", grad: "from-magenta to-[#b42fd0]" },
  { level: "Senior / Specialist", exp: "8+ years", price: "1 Month Salary", note: "For senior, specialist and hard-to-fill roles.", image: "/images/tier-senior-boardroom.jpg", grad: "from-orange to-sun" },
];

/** Client logos, cut from the client wall on the original About page. */
export const clients: { name: string; logo: string }[] = [
  { name: "Al Ghurair", logo: "/images/clients/al-ghurair.png" },
  { name: "P&D Pilates & Dance", logo: "/images/clients/pd-pilates-dance.png" },
  { name: "Frontier", logo: "/images/clients/frontier.png" },
  { name: "Netbulk – S&V Group", logo: "/images/clients/netbulk.png" },
  { name: "The Knowledge Academy", logo: "/images/clients/the-knowledge-academy.png" },
  { name: "Arc Partners", logo: "/images/clients/arc-partners.png" },
  { name: "Synergy Build", logo: "/images/clients/synergy-build.png" },
  { name: "CS Tech AI", logo: "/images/clients/cs-tech-ai.png" },
  { name: "Gloryfy", logo: "/images/clients/gloryfy.png" },
  { name: "Pasha1 Developers", logo: "/images/clients/pasha1-developers.png" },
  { name: "XBD Collective", logo: "/images/clients/xbd-collective.png" },
  { name: "Schottel", logo: "/images/clients/schottel.png" },
  { name: "Platinum Insurance Broker", logo: "/images/clients/platinum-insurance-broker.png" },
  { name: "Fourvenues", logo: "/images/clients/fourvenues.png" },
  { name: "Mayfield", logo: "/images/clients/mayfield.png" },
  { name: "Point", logo: "/images/clients/point.png" },
  { name: "Aerviva", logo: "/images/clients/aerviva.png" },
  { name: "A Life by Design", logo: "/images/clients/a-life-by-design.png" },
  { name: "Qcon", logo: "/images/clients/qcon.png" },
  { name: "Accurate Accounting", logo: "/images/clients/accurate-accounting.png" },
  { name: "Equifax", logo: "/images/clients/equifax.png" },
  { name: "Biz City Business Centre", logo: "/images/clients/biz-city-business-centre.png" },
  { name: "Tamara Ralph", logo: "/images/clients/tamara-ralph.png" },
  { name: "Mara Restaurant & Lounge", logo: "/images/clients/mara-restaurant-and-lounge.png" },
  { name: "House of Thindees", logo: "/images/clients/house-of-thindees.png" },
  { name: "Bah Story", logo: "/images/clients/bah-story.png" },
  { name: "Creative Plus Design", logo: "/images/clients/creative-plus-design.png" },
  { name: "Pro Global Logistics", logo: "/images/clients/pro-global-logistics.png" },
  { name: "Tabrah Flowers", logo: "/images/clients/tabrah-flowers.png" },
  { name: "Human Space", logo: "/images/clients/human-space.png" },
  { name: "TradeSphere", logo: "/images/clients/tradesphere.png" },
  { name: "Zar – Beauty of Design", logo: "/images/clients/zar-beauty-of-design.png" },
  { name: "McLaren", logo: "/images/clients/mclaren.png" },
  { name: "Meccademia Events", logo: "/images/clients/meccademia-events.png" },
  { name: "Hola Keto", logo: "/images/clients/hola-keto.png" },
  { name: "Ideaaids", logo: "/images/clients/ideaaids.png" },
  { name: "Maithri Tech", logo: "/images/clients/maithri-tech.png" },
  { name: "Metworld Group", logo: "/images/clients/metworld-group.png" },
  { name: "LITCO", logo: "/images/clients/litco.png" },
];
