export interface WorkItem {
  id: string;
  type: "reel" | "post";
  title: string;
  client: string;
  category: "Education" | "Hospitality" | "Retail" | "Branding" | "Fitness";
  views: string;
  likes: string;
  shares: string;
  caption: string;
  aspectRatio: "9:16" | "1:1";
  imageUrl: string;
  thumbnailBadge?: string;
  tags: string[];
}

export const WORK_ITEMS: WorkItem[] = [
  {
    id: "arbor-roadmap-15m",
    type: "reel",
    title: "Package Upgrade – 20LPA Roadmap",
    client: "Arbor Academy",
    category: "Education",
    views: "1.5M",
    likes: "112.4K",
    shares: "18.2K",
    caption:
      "From zero experience to 20LPA software engineering role! Breakdown of the exact 6-month roadmap our graduates followed. 🚀🔥 #Fullstack #DevCareer #ArborAcademy",
    aspectRatio: "9:16",
    imageUrl: "/images/arbor_2.png",
    thumbnailBadge: "1.5M VIEWS",
    tags: ["EdTech", "Career Growth", "Education"],
  },
  {
    id: "arbor-pay-later-15m",
    type: "reel",
    title: "Learn First · Pay Later",
    client: "Arbor Academy",
    category: "Education",
    views: "1.5M",
    likes: "98.6K",
    shares: "14.5K",
    caption:
      "Zero upfront fees until you land your dream tech job. Real stories from student cohort who transformed their careers. 💻✨ #PayLater #TechEd",
    aspectRatio: "9:16",
    imageUrl: "/images/arbor_1.png",
    thumbnailBadge: "1.5M VIEWS",
    tags: ["Education", "Reel Campaign", "Career"],
  },
  {
    id: "arbor-placement-support-291k",
    type: "reel",
    title: "Placement Support Team",
    client: "Arbor Academy",
    category: "Education",
    views: "291K",
    likes: "24.2K",
    shares: "3.4K",
    caption:
      "Inside look at our dedicated placement cell preparing candidates for top tech interviews. 💼📈 #PlacementSupport #ArborAcademy",
    aspectRatio: "9:16",
    imageUrl: "/images/arbor_1.png",
    thumbnailBadge: "291K VIEWS",
    tags: ["Placement", "Education", "EdTech"],
  },
  {
    id: "arbor-fullstack-63k",
    type: "reel",
    title: "Java Fullstack Developer Program",
    client: "Arbor Academy",
    category: "Education",
    views: "63K",
    likes: "4.8K",
    shares: "890",
    caption:
      "Master Spring Boot, Microservices, React & Next.js in 16 weeks. Hands-on project portfolio build breakdown. ⚡#JavaFullstack #CodingBootcamp",
    aspectRatio: "9:16",
    imageUrl: "/images/arbor_1.png",
    thumbnailBadge: "63K VIEWS",
    tags: ["Web Dev", "Fullstack", "Course Launch"],
  },
  {
    id: "hillscape-people-19k",
    type: "reel",
    title: "It's Not The View, It's The People",
    client: "HillScape Resort",
    category: "Hospitality",
    views: "19.2K",
    likes: "2.1K",
    shares: "410",
    caption:
      "Luxury getaway experience tucked in the Western Ghats. Highlighting warm hospitality, infinity pools & gourmet dining. 🏔️✨ #HillScapeResort #Travel",
    aspectRatio: "9:16",
    imageUrl: "/images/hillscape.png",
    thumbnailBadge: "19.2K VIEWS",
    tags: ["Hospitality", "Luxury Resort", "Reel"],
  },
  {
    id: "lifestyle-portrait-11m",
    type: "reel",
    title: "Portrait & Lifestyle Brand Reel",
    client: "Creative Studio",
    category: "Branding",
    views: "1.1M",
    likes: "85.3K",
    shares: "9.8K",
    caption:
      "Cinematic color grading & dynamic camera motion for high-end aesthetic storytelling. Visual direction produced by Elementail. 🎥🌌 #CinematicReel #BrandIdentity",
    aspectRatio: "9:16",
    imageUrl: "/images/lifestyle.png",
    thumbnailBadge: "1.1M VIEWS",
    tags: ["Cinematic", "Branding", "Creative Direction"],
  },
  {
    id: "nexus-post-retail",
    type: "post",
    title: "Omnichannel Brand Scale Campaign",
    client: "Nexus",
    category: "Retail",
    views: "45.2K",
    likes: "3.8K",
    shares: "320",
    caption:
      "High-contrast minimalist packaging & grid design for Nexus winter retail drop. High-converting carousel post. 🛍️📦",
    aspectRatio: "1:1",
    imageUrl: "/images/nexus.png",
    thumbnailBadge: "RETAIL CASE STUDY",
    tags: ["Retail", "Graphics", "Carousel Post"],
  },
];
