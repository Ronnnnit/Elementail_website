export interface ServicePillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  featured?: boolean;
  metrics?: string;
  tags: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverable: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  company: string;
  industry: string;
  rating: number;
  quote: string;
  resultMetric: string;
  authorTitle: string;
  avatarUrl?: string;
}

export interface MetricStat {
  label: string;
  value: string;
  growth: string;
  detail: string;
}

export const SITE_INFO = {
  name: "Elementail",
  tagline: "Your Digital Growth Partner",
  heroHeadline: "Turning Ideas Into Brands. Turning Brands Into Growth.",
  heroSubhead:
    "We build high-impact brand identities, immersive web experiences, and viral content campaigns that maximize brand presence, audience engagement, and ROI.",
  email: "hello@elementail.in",
  supportEmail: "hello.priyanshdixit@gmail.com",
  phone: "+91 88587 66014",
  rawPhone: "8858766014",
  location: "Pune, Maharashtra, India",
  websiteUrl: "https://www.elementail.in",
  socials: {
    instagram: "https://instagram.com/elementail",
    linkedin: "https://linkedin.com/company/elementail",
    facebook: "https://facebook.com/elementail",
    twitter: "https://twitter.com/elementail",
  },
};

export const DASHBOARD_METRICS = {
  visitors: "25,670",
  visitorsGrowth: "+15.6%",
  impressions: "4.6M+",
  impressionsGrowth: "+38.4%",
  conversions: "3,452",
  conversionsGrowth: "+18.7%",
  roas: "4.6x",
  roasGrowth: "+24.8%",
  sources: [
    { name: "Social Media", percentage: 75, color: "#8b7fe8" },
    { name: "Paid Advertising", percentage: 15, color: "#b8aef5" },
    { name: "Organic Search", percentage: 10, color: "#3d2e7c" },
  ],
};

export const STATS_PROOF = [
  { value: "10+", label: "Clients Served", detail: "Long-term partnerships built on trust" },
  { value: "35+", label: "Campaigns Delivered", detail: "Custom web builds, branding & video reels" },
  { value: "1.5M+", label: "Max Reel Reach", detail: "Single viral campaign impressions" },
  { value: "100%", label: "Client Satisfaction", detail: "Delivering results across every engagement" },
];

export const SERVICES_LIST: ServicePillar[] = [
  {
    id: "performance-marketing",
    title: "Performance Marketing",
    subtitle: "High-ROI Brand Scale",
    description:
      "Meta, Google, and LinkedIn ad campaigns engineered for immediate brand presence, audience acquisition, and maximum ROAS scale.",
    iconName: "TrendingUp",
    featured: true,
    metrics: "Average 4.6x ROAS across campaigns",
    tags: ["Meta Ads", "Google PPC", "Retargeting", "ROAS Scaling"],
  },
  {
    id: "branding-creative",
    title: "Branding & Creative Design",
    subtitle: "Distinctive Visual Identities",
    description:
      "Faceted brand strategies, visual identity systems, logo design, style guides, and creative collateral that position you as an industry leader.",
    iconName: "Palette",
    tags: ["Logo & Identity", "Brand Strategy", "Design System", "Art Direction"],
  },
  {
    id: "web-dev",
    title: "Website Design & Development",
    subtitle: "High-Converting Web Apps",
    description:
      "Modern Next.js, WebGL interactive graphics, and custom web applications optimized for lightning speed, mobile responsiveness, and high conversion rates.",
    iconName: "Code2",
    tags: ["Next.js", "React & R3F", "UI/UX Architecture", "Conversion Optimization"],
  },
  {
    id: "seo-growth",
    title: "Search Engine Optimization",
    subtitle: "Dominant Organic Visibility",
    description:
      "Technical SEO audits, high-intent keyword strategies, structured data optimization, and content authority that capture top Google rankings.",
    iconName: "Search",
    tags: ["Technical SEO", "Keyword Strategy", "Content Authority", "Local & Global Search"],
  },
  {
    id: "content-creation",
    title: "Content Creation & Social",
    subtitle: "Viral Storytelling & Media",
    description:
      "High-engagement video reels, motion graphic posts, and copy crafted to captivate audiences and build loyal brand communities.",
    iconName: "Video",
    tags: ["Reel Production", "Social Copy", "Short-Form Video", "Viral Campaigns"],
  },
  {
    id: "growth-strategy",
    title: "Digital Growth Strategy",
    subtitle: "End-to-End Brand Scaling",
    description:
      "Data-backed roadmap execution, audience architecture, and brand presence consultation tooling to scale your reach predictably.",
    iconName: "Compass",
    tags: ["Brand Architecture", "Analytics Insights", "Audience Engagement", "Conversion Audit"],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    subtitle: "Uncovering Brand DNA",
    description: "Deep dive into your business vision, brand identity, target persona, and market opportunities.",
    deliverable: "Brand DNA & Audience Blueprint",
  },
  {
    number: "02",
    title: "Research",
    subtitle: "Competitive Intelligence",
    description: "Analyzing competitor gaps, visual trends, high-intent keyword intent, and high-performing creative formats.",
    deliverable: "Competitive Visual Intelligence Report",
  },
  {
    number: "03",
    title: "Strategy",
    subtitle: "Architecting Brand Scale",
    description: "Building the custom marketing strategy, visual design direction, tech architecture, and KPI roadmap.",
    deliverable: "360° Omnichannel Execution Roadmap",
  },
  {
    number: "04",
    title: "Create",
    subtitle: "Production & Build",
    description: "Designing sleek UI/UX, producing high-impact video reels, coding WebGL features, and writing brand copy.",
    deliverable: "Brand Assets, Interactive Site & Video Reels",
  },
  {
    number: "05",
    title: "Launch",
    subtitle: "Go-Live & Campaign Activation",
    description: "Deploying high-speed web apps, launching targeted ad sets, and setting up telemetry analytics.",
    deliverable: "Live Product Release & Telemetry Analytics",
  },
  {
    number: "06",
    title: "Optimize",
    subtitle: "Continuous Brand Scaling",
    description: "A/B testing ad creatives, refining landing page copy, and scaling high-performing brand channels.",
    deliverable: "Weekly ROI Dashboards & Scale Reports",
  },
];

export const INDUSTRIES_SERVED = [
  { name: "Education & EdTech", icon: "GraduationCap", highlight: "Arbor Academy (1.5M+ Reach)" },
  { name: "Real Estate & Architecture", icon: "Building2", highlight: "Luxury Villa & Estate Brand Scale" },
  { name: "E-commerce & Retail", icon: "ShoppingBag", highlight: "Nexus Brand Scale" },
  { name: "Healthcare & Wellness", icon: "Stethoscope", highlight: "Patient Engagement Funnels" },
  { name: "Fitness & Lifestyle", icon: "Dumbbell", highlight: "Membership Scale Campaigns" },
  { name: "Food & Hospitality", icon: "Utensils", highlight: "HillScape Resort (140% Booking Boost)" },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "arbor-academy",
    clientName: "Arbor Academy",
    company: "EdTech & Software Training",
    industry: "Education",
    rating: 5,
    quote:
      "Elementail completely transformed our digital footprint and brand presence. Their reel content reached over 1.5 million prospective developers, boosting our brand awareness to national levels.",
    resultMetric: "+312% Brand Reach · 1.5M Reel Impressions",
    authorTitle: "Head of Marketing & Brand",
  },
  {
    id: "nexus-retail",
    clientName: "Nexus Retail Group",
    company: "Omnichannel Brand",
    industry: "E-Commerce",
    rating: 5,
    quote:
      "From brand identity redesign to performance ad scaling, working with Elementail has been seamless. We reached a steady 4.6x ROAS within the first 60 days of launch.",
    resultMetric: "4.6x Consistent ROAS · 8,200+ New Engagements",
    authorTitle: "Founder & Chief Operations Officer",
  },
  {
    id: "hillscape-resort",
    clientName: "HillScape Resort",
    company: "Luxury Mountain Retreat",
    industry: "Hospitality",
    rating: 5,
    quote:
      "The creative storytelling video reel 'It's not the view, it's the people' brought our resort brand to life. Bookings increased by 140% almost immediately after the campaign went live.",
    resultMetric: "+140% Direct Bookings · 19.2K Engagement",
    authorTitle: "General Manager",
  },
];
