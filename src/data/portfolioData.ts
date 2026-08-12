export type Language = "en" | "vi";

export interface BilingualText {
  en: string;
  vi: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  category: BilingualText;
  categoryId: "all" | "fullstack" | "gamedev" | "aiservices";
  image: string;
  year: string;
  client: string;
  role: BilingualText;
  description: BilingualText;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface EducationItem {
  degree: BilingualText;
  institution: BilingualText;
  year: string;
}

export interface ProcessStep {
  step: string;
  title: BilingualText;
  iconName: "Search" | "Lightbulb" | "PenTool" | "Code" | "Send";
  description: BilingualText;
}

export const personalInfo = {
  name: {
    en: "MAC NHU HUU",
    vi: "MẠC NHƯ HỮU",
  },
  tagline: "FULLSTACK DEVELOPER • GAME DEV • AI SERVICES",
  availability: {
    en: "AVAILABLE FOR FREELANCE",
    vi: "SẴN SÀNG NHẬN DỰ ÁN MỚI",
  },
  heroSubtitle: {
    en: "FULLSTACK DEVELOPER • GAME DEV • AI SERVICES",
    vi: "LẬP TRÌNH FULLSTACK • GAME DEV • DỊCH VỤ AI",
  },
  bio: {
    en: "I am Mac Nhu Huu — A specialist in Fullstack Web & Mobile development, cross-platform Game Development, and cutting-edge enterprise AI integrations.",
    vi: "Tôi là Mạc Như Hữu — Chuyên gia phát triển Fullstack Web & Mobile, lập trình Game đa nền tảng, và tích hợp các giải pháp AI cao cấp cho doanh nghiệp.",
  },
  locationStatus: {
    en: "VIETNAM • AVAILABLE WORLDWIDE",
    vi: "VIỆT NAM • AVAILABLE WORLDWIDE",
  },
  quoteBadge: {
    en: "Turning ideas into powerful Software, Games & AI experiences.",
    vi: "Biến ý tưởng thành sản phẩm phần mềm, Game & AI đột phá.",
  },
  stats: [
    { label: { en: "YEARS EXPERIENCE", vi: "NĂM KINH NGHIỆM" }, value: "4+" },
    { label: { en: "PROJECTS COMPLETED", vi: "DỰ ÁN HOÀN THÀNH" }, value: "50+" },
    { label: { en: "HAPPY CLIENTS", vi: "KHÁCH HÀNG HÀI LÒNG" }, value: "30+" },
  ],
  quoteCard: {
    quote: {
      en: "Great software seamlessly solves core business challenges with an intuitive & smooth user experience.",
      vi: "Công nghệ tốt nhất là công nghệ giải quyết triệt để bài toán của người dùng với trải nghiệm mượt mà.",
    },
    signature: {
      en: "Mac Nhu Huu",
      vi: "Mạc Như Hữu",
    },
    cta: {
      en: "LET'S CREATE SOMETHING GREAT TOGETHER",
      vi: "CÙNG TẠO NÊN SẢN PHẨM ĐỘT PHÁ",
    },
  },
  contact: {
    email: "contact@macnhuhuu.dev",
    website: "www.macnhuhuu.dev",
    phone: "+84 987 654 321",
    location: {
      en: "Vietnam",
      vi: "Việt Nam",
    },
  },
};

export const projectsData: Project[] = [
  {
    id: "ai-agent-platform",
    number: "01",
    title: "AI AUTOMATION AGENTS",
    category: {
      en: "AI SERVICES & SAAS",
      vi: "DỊCH VỤ AI & SAAS",
    },
    categoryId: "aiservices",
    image: "/images/project-veloce.png",
    year: "2024",
    client: "AI Enterprise Corp",
    role: {
      en: "Lead AI Engineer & Fullstack",
      vi: "Lead AI Engineer & Fullstack",
    },
    description: {
      en: "Multi-agent AI automation system for enterprise workflows, integrating LLMs (GPT-4, Claude), intelligent RAG pipelines, and a real-time Next.js dashboard.",
      vi: "Hệ thống trợ lý AI đa tác vụ tự động hóa quy trình làm việc doanh nghiệp, tích hợp LLM (GPT-4, Claude), xử lý dữ liệu thông minh và giao diện quản trị Next.js thời gian thực.",
    },
    techStack: ["Next.js", "TypeScript", "Python", "LangChain", "OpenAI API", "Tailwind CSS"],
    liveUrl: "https://example.com/ai-platform",
    githubUrl: "https://github.com/macnhuhuu/ai-automation-agent",
  },
  {
    id: "cyber-action-game",
    number: "02",
    title: "CYBER ACTION RPG",
    category: {
      en: "GAME DEVELOPMENT",
      vi: "LẬP TRÌNH GAME",
    },
    categoryId: "gamedev",
    image: "/images/project-woodcraft.png",
    year: "2024",
    client: "Indie Game Studio",
    role: {
      en: "Game Developer & Shader Programmer",
      vi: "Game Developer & Shader Programmer",
    },
    description: {
      en: "3D Cyberpunk Action RPG built on Unity & Unreal Engine. Features custom shader graph visual effects, real-time combat mechanics, and optimized physics.",
      vi: "Dự án Game hành động nhập vai 3D phong cách Cyberpunk phát triển trên Unity & Unreal Engine. Tối ưu đồ họa shader, hệ thống chiến đấu thời gian thực và vật lý chuyên sâu.",
    },
    techStack: ["Unity", "C#", "HLSL/ShaderGraph", "Unreal Engine", "Blender"],
    liveUrl: "https://example.com/cyber-game",
    githubUrl: "https://github.com/macnhuhuu/cyber-action-rpg",
  },
  {
    id: "enterprise-fullstack-app",
    number: "03",
    title: "ENTERPRISE ECOSYSTEM",
    category: {
      en: "FULLSTACK WEB APP",
      vi: "FULLSTACK WEB APP",
    },
    categoryId: "fullstack",
    image: "/images/project-urbanic.png",
    year: "2023",
    client: "Global Tech Solutions",
    role: {
      en: "Fullstack Architect",
      vi: "Fullstack Architect",
    },
    description: {
      en: "High-scale enterprise management platform featuring automated billing, real-time analytics dashboard, microservices architecture, and high concurrency resilience.",
      vi: "Nền tảng quản lý doanh nghiệp tích hợp hệ thống thanh toán tự động, dashboard phân tích dữ liệu thời gian thực và kiến trúc microservices khả năng mở rộng cao.",
    },
    techStack: ["Next.js", "Node.js", "TypeScript", "PostgreSQL", "Docker", "Redis"],
    liveUrl: "https://example.com/enterprise",
    githubUrl: "https://github.com/macnhuhuu/enterprise-ecosystem",
  },
];

export const educationData: EducationItem[] = [
  {
    degree: {
      en: "B.Sc. in Software Engineering",
      vi: "Cử nhân Kỹ thuật Phần mềm (Software Engineering)",
    },
    institution: {
      en: "IT University of Technology",
      vi: "Đại học Công nghệ / IT University",
    },
    year: "2018 - 2022",
  },
  {
    degree: {
      en: "Specialized AI & Machine Learning Certification",
      vi: "Chứng chỉ Chuyên sâu AI & Machine Learning",
    },
    institution: {
      en: "DeepLearning.AI & Google Cloud Certified",
      vi: "DeepLearning.AI & Google Cloud Certified",
    },
    year: "2023",
  },
];

export const skillsData: string[] = [
  "FULLSTACK DEV",
  "GAME DEV",
  "AI SERVICES",
  "NEXT.JS / REACT",
  "TYPESCRIPT",
  "NODE.JS / EXPRESS",
  "PYTHON",
  "UNITY (C#)",
  "UNREAL ENGINE (C++)",
  "OPENAI / LLM INTEGRATION",
  "LANGCHAIN & AI AGENTS",
  "POSTGRESQL / MONGO",
  "TAILWIND CSS",
  "DOCKER / DEVOPS",
];

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: {
      en: "DISCOVER & CONSULT",
      vi: "KHÁM PHÁ & TƯ VẤN",
    },
    iconName: "Search",
    description: {
      en: "Understanding business goals, technical constraints, and consulting optimal solutions across Fullstack, Game, or AI domains.",
      vi: "Lắng nghe yêu cầu, phân tích bài toán và tư vấn giải pháp kỹ thuật tối ưu (Fullstack/Game/AI).",
    },
  },
  {
    step: "02",
    title: {
      en: "ARCHITECTURE & CONCEPT",
      vi: "KIẾN TRÚC & CONCEPT",
    },
    iconName: "Lightbulb",
    description: {
      en: "Designing system architecture diagrams, game loops, or AI model pipeline integration strategies.",
      vi: "Xây dựng sơ đồ kiến trúc hệ thống, quy trình game loop hoặc pipeline tích hợp mô hình AI.",
    },
  },
  {
    step: "03",
    title: {
      en: "UI/UX & ART DESIGN",
      vi: "THIẾT KẾ GIAO DIỆN",
    },
    iconName: "PenTool",
    description: {
      en: "Crafting modern UI/UX interfaces, smooth interactions, and aesthetic visual design.",
      vi: "Thiết kế UI/UX hiện đại, tối ưu trải nghiệm người dùng và mỹ thuật đồ họa.",
    },
  },
  {
    step: "04",
    title: {
      en: "DEVELOPMENT",
      vi: "LẬP TRÌNH BÀI BẢN",
    },
    iconName: "Code",
    description: {
      en: "Writing clean, performant, and scalable code across Next.js, Game engines, or Python AI services.",
      vi: "Viết mã nguồn sạch, tối ưu hiệu năng, bảo mật và khả năng mở rộng dự án.",
    },
  },
  {
    step: "05",
    title: {
      en: "DELIVERY & SUPPORT",
      vi: "BÀN GIAO & BẢO TRÌ",
    },
    iconName: "Send",
    description: {
      en: "Rigorous testing, seamless cloud deployment, and ongoing technical support.",
      vi: "Kiểm thử toàn diện, triển khai (Deploy) và hỗ trợ vận hành lâu dài.",
    },
  },
];

export const translations = {
  nav: {
    projects: { en: "PROJECTS", vi: "DỰ ÁN" },
    skills: { en: "SKILLS & EXP", vi: "KỸ NĂNG & HỌC VẤN" },
    process: { en: "PROCESS", vi: "QUY TRÌNH" },
    contact: { en: "CONTACT", vi: "LIÊN HỆ" },
  },
  hero: {
    greeting: { en: "Hello, I'm", vi: "Xin chào, tôi là" },
    getInTouch: { en: "Get In Touch", vi: "Liên Hệ Ngay" },
    viewProjects: { en: "View Projects", vi: "Xem Dự Án" },
    estPortfolio: { en: "MAC NHU HUU © 2026 PORTFOLIO", vi: "MẠC NHƯ HỮU © 2026 PORTFOLIO" },
  },
  projects: {
    heading: { en: "SELECTED PROJECTS", vi: "DỰ ÁN TIÊU BIỂU" },
    allProjects: { en: "ALL PROJECTS", vi: "TẤT CẢ DỰ ÁN" },
    viewAll: { en: "VIEW ALL PROJECTS", vi: "XEM TẤT CẢ DỰ ÁN" },
    categories: {
      all: { en: "ALL PROJECTS", vi: "TẤT CẢ DỰ ÁN" },
      fullstack: { en: "FULLSTACK", vi: "FULLSTACK" },
      gamedev: { en: "GAME DEV", vi: "GAME DEV" },
      aiservices: { en: "AI SERVICES", vi: "DỊCH VỤ AI" },
    },
  },
  educationSkills: {
    heading: { en: "EDUCATION & SKILLS", vi: "HỌC VẤN & KỸ NĂNG" },
    eduTitle: { en: "EDUCATION & CERTIFICATIONS", vi: "HỌC VẤN & CHỨNG CHỈ" },
    skillsTitle: { en: "SKILLS & TECH STACK", vi: "KỸ NĂNG & CÔNG NGHỆ" },
    processHeading: { en: "WORK PROCESS", vi: "QUY TRÌNH LÀM VIỆC" },
  },
  contact: {
    badge: { en: "GET IN TOUCH", vi: "LIÊN HỆ & CỘNG TÁC" },
    heading1: { en: "LET'S WORK", vi: "CÙNG LÀM VIỆC" },
    heading2: { en: "TOGETHER", vi: "TẠO NÊN GIÁ TRỊ" },
    subheading: {
      en: "I am open for new Fullstack applications, Game development, and AI integration services. Let's build something remarkable.",
      vi: "Tôi luôn sẵn sàng tiếp nhận các dự án Fullstack Web/Mobile, lập trình Game, và triển khai dịch vụ AI tích hợp cho doanh nghiệp. Hãy kết nối ngay hôm nay.",
    },
    emailCard: { en: "SEND EMAIL", vi: "GỬI EMAIL" },
    emailCopied: { en: "Email Copied!", vi: "Đã sao chép email!" },
    websiteCard: { en: "OFFICIAL WEBSITE", vi: "WEBSITE CHÍNH THỨC" },
    phoneCard: { en: "PHONE / WHATSAPP", vi: "ĐIỆN THOẠI / ZALO" },
    locationCard: { en: "LOCATION", vi: "ĐỊA ĐIỂM" },
    formTitle: { en: "SEND A DIRECT MESSAGE", vi: "GỬI TIN NHẮN TRỰC TIẾP" },
    nameLabel: { en: "YOUR NAME", vi: "HỌ VÀ TÊN" },
    emailLabel: { en: "YOUR EMAIL", vi: "EMAIL CỦA BẠN" },
    serviceLabel: { en: "PROJECT TYPE", vi: "LOẠI DỊCH VỤ / DỰ ÁN" },
    messageLabel: { en: "YOUR MESSAGE", vi: "NỘI DUNG TRAO ĐỔI" },
    submitBtn: { en: "SEND PROJECT REQUEST", vi: "GỬI YÊU CẦU DỰ ÁN" },
    successTitle: { en: "Message Sent Successfully!", vi: "Tin nhắn đã được gửi thành công!" },
    successSub: {
      en: "Thank you for reaching out. Mac Nhu Huu will reply within 24 hours.",
      vi: "Cảm ơn bạn đã liên hệ. Mạc Như Hữu sẽ phản hồi trong vòng 24 giờ.",
    },
    studioSub: {
      en: "Fullstack Web • Game Development • Cutting-Edge AI Solutions",
      vi: "Fullstack Web • Game Development • Cutting-Edge AI Solutions",
    },
  },
};
