export type Project = {
  slug: string;
  title: string;
  category:
    | "Business Websites"
    | "E-commerce"
    | "Portfolio Websites"
    | "Educational Websites"
    | "Web Applications"
    | "Landing Pages";
  shortDesc: string;
  thumbnailGradient: string;
  technologies: string[];
  liveUrl?: string;
  clientDisplay: string;
  caseStudy: {
    background: string;
    requirements: string[];
    problems: string[];
    solution: string;
    features: string[];
    outcomes: string[];
  };
};

export const projects: Project[] = [
  {
    slug: "northstar-logistics",
    title: "Northstar Logistics Portal",
    category: "Business Websites",
    shortDesc:
      "Corporate logistics website with shipment tracking and quote requests.",
    thumbnailGradient: "from-cyan-500/25 via-blue-600/15 to-slate-900",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    liveUrl: "https://example.com",
    clientDisplay: "Anonymized — permission pending final sign-off",
    caseStudy: {
      background:
        "A regional freight company needed a modern digital presence to replace an outdated brochure site and streamline incoming quote requests.",
      requirements: [
        "Clear service breakdown by freight type",
        "Online quote request workflow",
        "Mobile-friendly tracking reference lookup",
        "Fast loading on low-bandwidth connections",
      ],
      problems: [
        "Previous site had no mobile layout",
        "Quote requests arrived through scattered emails",
        "Customers could not find service coverage details",
      ],
      solution:
        "We designed a structured corporate website with a guided quote form, structured service pages, and a lightweight tracking lookup interface.",
      features: [
        "Guided quote request form with validation",
        "Service coverage matrix",
        "Responsive 4G-first performance budget",
        "Admin inquiry overview",
      ],
      outcomes: [
        "Centralized all quote requests into one dashboard",
        "Reduced page load time by over 60%",
      ],
    },
  },
  {
    slug: "atelier-store",
    title: "Atelier Store",
    category: "E-commerce",
    shortDesc:
      "Modern product catalogue and checkout experience for an independent retail brand.",
    thumbnailGradient: "from-indigo-500/25 via-purple-600/15 to-slate-900",
    technologies: ["Next.js", "Stripe", "PostgreSQL", "Tailwind CSS"],
    clientDisplay: "Atelier Retail (with permission)",
    caseStudy: {
      background:
        "An independent home-goods brand wanted to move from social media DMs to a dedicated online storefront.",
      requirements: [
        "Categorized product catalogue",
        "Cart and checkout flow",
        "Shipping and tax configuration",
        "Order notification emails",
      ],
      problems: [
        "Manual order taking caused delays",
        "No inventory visibility",
        "Brand looked inconsistent across platforms",
      ],
      solution:
        "We built a clean storefront with product variants, search/filtering, Stripe checkout, and automated order confirmation.",
      features: [
        "Product search and category filters",
        "Stripe payment gateway",
        "Order history and status notifications",
        "Mobile-first checkout",
      ],
      outcomes: [
        "Enabled 24/7 online ordering",
        "Cut manual order confirmation time significantly",
      ],
    },
  },
  {
    slug: "campus-learn",
    title: "CampusLearn Hub",
    category: "Educational Websites",
    shortDesc:
      "Course directory and admissions inquiry platform for an educational institute.",
    thumbnailGradient: "from-emerald-500/20 via-teal-600/15 to-slate-900",
    technologies: ["Next.js", "Prisma", "PostgreSQL", "Tailwind CSS"],
    clientDisplay: "Anonymized educational client",
    caseStudy: {
      background:
        "An educational center needed a clear course catalogue and simple application inquiry flow for prospective students.",
      requirements: [
        "Course catalogue by department",
        "Downloadable syllabus summaries",
        "Admissions inquiry form",
        "Event and notice announcements",
      ],
      problems: [
        "Course details were buried in PDFs",
        "Parents struggled to find contact information on mobile",
      ],
      solution:
        "We structured courses into searchable cards with clear timelines, fees, and direct inquiry buttons.",
      features: [
        "Department and level filters",
        "Admissions inquiry form",
        "FAQ and notice board sections",
        "Accessible typography and contrast",
      ],
      outcomes: [
        "Increased direct admissions inquiries",
        "Reduced repetitive phone queries",
      ],
    },
  },
  {
    slug: "pulse-dashboard",
    title: "Pulse Operations Dashboard",
    category: "Web Applications",
    shortDesc:
      "Internal web application for team task tracking and client reporting.",
    thumbnailGradient: "from-amber-500/20 via-orange-600/15 to-slate-900",
    technologies: ["Next.js", "PostgreSQL", "Prisma", "Tailwind CSS"],
    clientDisplay: "Internal / anonymized",
    caseStudy: {
      background:
        "A growing service company needed a custom dashboard to track projects and generate weekly client updates.",
      requirements: [
        "Role-based staff login",
        "Project status and milestone tracking",
        "Client notes and attachments",
        "Weekly summary export",
      ],
      problems: [
        "Project updates were spread across spreadsheets and chat",
        "No clear status view for management",
      ],
      solution:
        "We built a focused internal web app with clean status pipelines, filtering, and reporting views.",
      features: [
        "Authenticated admin workspace",
        "Search, filter, and status workflow",
        "Internal notes timeline",
        "Printable weekly summaries",
      ],
      outcomes: [
        "Single source of truth for project status",
        "Faster weekly reporting",
      ],
    },
  },
  {
    slug: "launch-sprint",
    title: "LaunchSprint Landing Page",
    category: "Landing Pages",
    shortDesc:
      "High-converting single-page product launch site with lead capture.",
    thumbnailGradient: "from-pink-500/20 via-rose-600/15 to-slate-900",
    technologies: ["Next.js", "Tailwind CSS", "Framer Motion"],
    clientDisplay: "Startup client (with permission)",
    caseStudy: {
      background:
        "A startup needed a focused pre-launch landing page to validate demand and collect early-access signups.",
      requirements: [
        "Strong hero value proposition",
        "Feature highlights and social proof",
        "Early-access form",
        "Fast mobile load speed",
      ],
      problems: [
        "No dedicated page for paid ad traffic",
        "Signups were tracked manually",
      ],
      solution:
        "We created a single-page experience with clear calls to action, sticky navigation, and instant lead capture.",
      features: [
        "Hero with animated visual",
        "Feature comparison block",
        "Lead capture form",
        "Analytics-ready structure",
      ],
      outcomes: [
        "Improved ad conversion clarity",
        "All signups stored in one inbox/database",
      ],
    },
  },
  {
    slug: "folio-personal",
    title: "Folio Personal Brand",
    category: "Portfolio Websites",
    shortDesc:
      "Minimal personal portfolio for a creative consultant with case studies.",
    thumbnailGradient: "from-sky-500/20 via-cyan-600/15 to-slate-900",
    technologies: ["Next.js", "Tailwind CSS", "Framer Motion"],
    clientDisplay: "Independent consultant (with permission)",
    caseStudy: {
      background:
        "A freelance consultant wanted a clean portfolio that showcased projects and made booking calls effortless.",
      requirements: [
        "Selected work grid",
        "Short case study pages",
        "Simple contact form",
        "Fast mobile experience",
      ],
      problems: [
        "Portfolio links were scattered across social profiles",
        "Client inquiries lacked project context",
      ],
      solution:
        "We built a calm editorial portfolio with structured project cards and a guided contact form.",
      features: [
        "Project gallery with filters",
        "Case study layout",
        "Guided inquiry form",
        "SEO metadata per project",
      ],
      outcomes: [
        "Single link for all client outreach",
        "Better-qualified inquiry messages",
      ],
    },
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}
