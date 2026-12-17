export type ValueOutcome = {
  id: string;
  title: string;
  description: string;
  icon: "workflow" | "clapperboard" | "smartphone" | "layers";
  accent: "purple" | "cyan" | "magenta" | "yellow";
};

export type VideoExample = {
  id: string;
  title: string;
  category: string;
  caption: string;
  poster: string;
  videoSrc: string;
  width: number;
  height: number;
};

export type CurriculumModule = {
  number: string;
  title: string;
  stage: "Foundation" | "Desktop Tools" | "Mobile Tools" | "Practical Projects";
  stepCount: number;
  summary: string;
  lessons: string[];
};

export type WorkflowStep = {
  step: string;
  title: string;
  shortLabel: string;
  description: string;
  moduleRef: string;
  lessons: string[];
};

export type LearningStage = {
  stage: string;
  title: string;
  modulesRange: string;
  description: string;
  tools: string[];
};

export type ShowcaseProject = {
  id: string;
  title: string;
  tag: string;
  caption: string;
  poster: string;
  videoSrc: string;
  width: number;
  height: number;
};

export type FAQItem = {
  id: string;
  question: string;
  answer: string[];
};

export type StudentReview = {
  id: string;
  name: string;
  location: string;
  tag: string;
  avatar: string;
  quote: string;
};

export type OnboardingVideo = {
  id: string;
  step: string;
  title: string;
  description: string;
  poster: string;
  videoSrc: string;
  width: number;
  height: number;
};

export const thankYouContent = {
  eyebrow: "You're All Set · Happy Learning!",
  title: "Welcome to AI Editing Lab",
  subtitle:
    "Your learning journey starts here. Thank you for enrolling — we're excited to have you with us! Before you begin, please watch these short onboarding videos to understand how to access your course, use the learning platform, and connect with our community.",
  welcomeVideo: {
    id: "ty-welcome",
    step: "Welcome",
    title: "Thank You & Welcome Video",
    description: "A quick welcome message before you start your AI Editing Lab journey.",
    poster: "/images/skillblaze/poster-ty-welcome.jpg",
    videoSrc:
      "https://video.wixstatic.com/video/b02035_6b2f3cd07f89455fa3ce7675c96f0c8a/480p/mp4/file.mp4",
    width: 854,
    height: 480,
  },
  onboardingVideos: [
    {
      id: "ty-web-access",
      step: "Step 01",
      title: "Course Web Access Instructions",
      description: "How to log in and navigate all 14 modules on desktop or web.",
      poster: "/images/skillblaze/poster-ty-web-access.jpg",
      videoSrc:
        "https://video.wixstatic.com/video/b02035_ddf6c2121130493499ebe71ab20bc5ef/480p/mp4/file.mp4",
      width: 860,
      height: 480,
    },
    {
      id: "ty-mobile-app",
      step: "Step 02",
      title: "Mobile App Onboarding",
      description: "How to access and learn AI Editing Lab directly from the mobile app.",
      poster: "/images/skillblaze/poster-ty-mobile-app.jpg",
      videoSrc:
        "https://video.wixstatic.com/video/b02035_37c83e0617184095bfb84ec07cce8d4c/480p/mp4/file.mp4",
      width: 854,
      height: 480,
    },
    {
      id: "ty-support-qa",
      step: "Step 03",
      title: "Support, Community & Live Q&A",
      description: "How to reach support with screenshots, join live Q&A calls, and connect with peers.",
      poster: "/images/skillblaze/poster-ty-support-qa.jpg",
      videoSrc:
        "https://video.wixstatic.com/video/b02035_658468ca40af452fa9717f63d4ef652e/480p/mp4/file.mp4",
      width: 854,
      height: 480,
    },
    {
      id: "ty-quick-info",
      step: "Step 04",
      title: "Quick Instructions & Important Info",
      description: "Key notes on profile setup, certificate name accuracy, and getting started smoothly.",
      poster: "/images/skillblaze/poster-ty-quick-info.jpg",
      videoSrc:
        "https://video.wixstatic.com/video/b02035_969a81a844c44bbe848ffecfceca7e82/480p/mp4/file.mp4",
      width: 854,
      height: 480,
    },
  ] satisfies OnboardingVideo[],
};

export const heroContent = {
  announcementText: "AI Editing Lab: Mobile + Desktop — 14 Modules, 150+ Lessons, 21+ Hours · ₹897 One-Time Payment",
  eyebrow: "SKILLBLAZE PRESENTS · AI EDITING LAB",
  headline: "Master Video Editing. Create More with AI.",
  subheadline:
    "A complete learning programme to master the art of editing, creativity, storytelling, professional desktop and mobile tools, and AI-powered workflows — through real-world projects.",
  proofPoints: [
    "Complete course in one ₹897 payment (no upsells)",
    "14 modules, 150+ lessons & 21+ hours of learning",
    "Desktop (Premiere Pro, DaVinci Resolve, Filmora), Mobile (VN, Insta Edits) & AI Tools (MidJourney, RunwayML, KlingAI)",
  ],
  reassurance: "One-time payment of ₹897 · Full course access with no hidden charges or compulsory upgrades.",
};

export const valueOutcomes: ValueOutcome[] = [
  {
    id: "thinking",
    title: "Think Like an Editor, Not Just a Button Clicker",
    description:
      "Build a strong creative foundation with the ACT-P structure, visual aesthetics, storytelling, and core editing vocabulary before touching any timeline.",
    icon: "layers",
    accent: "purple",
  },
  {
    id: "ai-workflows",
    title: "Use AI as Your Creative Partner",
    description:
      "Integrate AI prompt planning, image creation, image-to-video generation, AI voice enhancement, remixing, and AI cutout tools into your workflow.",
    icon: "workflow",
    accent: "magenta",
  },
  {
    id: "desktop-mobile",
    title: "Master Desktop & Mobile Tools Together",
    description:
      "Learn industry-standard desktop editors — Adobe Premiere Pro, DaVinci Resolve, and Filmora — plus mobile editing on VN Editor and Insta Edits.",
    icon: "smartphone",
    accent: "cyan",
  },
  {
    id: "real-projects",
    title: "Build Five Practical Portfolio Projects",
    description:
      "Apply every skill step by step on a complete AI short film, an AI documentary, chroma key compositing, masking, and motion/planar tracking.",
    icon: "clapperboard",
    accent: "yellow",
  },
];

export const aiExamples: VideoExample[] = [
  {
    id: "indian-mythology",
    title: "Indian Mythology",
    category: "AI Visual Storytelling",
    caption: "Mythology-inspired visual sequences crafted through structured prompting and AI video generation.",
    poster: "/images/skillblaze/poster-ai-mythology.jpg",
    videoSrc: "https://video.wixstatic.com/video/b02035_5c5401b352d143c9aa88ce33c8309bfc/480p/mp4/file.mp4",
    width: 854,
    height: 480,
  },
  {
    id: "commercials",
    title: "Commercials",
    category: "Brand & Ad Spots",
    caption: "Commercial-style visual pacing, lighting, and shot composition assembled in the editing workflow.",
    poster: "/images/skillblaze/poster-ai-commercials.jpg",
    videoSrc: "https://video.wixstatic.com/video/b02035_39f314ecadd84d05aaaa8559578c4a64/480p/mp4/file.mp4",
    width: 854,
    height: 480,
  },
  {
    id: "action-movies",
    title: "Action Movies",
    category: "Cinematic Sequences",
    caption: "High-energy cinematic shots combining AI image-to-video generation, SFX, and dynamic cuts.",
    poster: "/images/skillblaze/poster-ai-action.jpg",
    videoSrc: "https://video.wixstatic.com/video/b02035_d56b9101aa0f4f9b906d009e2d5946bb/480p/mp4/file.mp4",
    width: 854,
    height: 480,
  },
  {
    id: "consumer-product-ads",
    title: "Consumer Product Ads",
    category: "Product Visuals",
    caption: "Product-focused creative concepts designed for social media, YouTube, and digital marketing.",
    poster: "/images/skillblaze/poster-ai-product-ads.jpg",
    videoSrc: "https://video.wixstatic.com/video/b02035_4de64e3a6b88414fa956f9a861ddd0b3/480p/mp4/file.mp4",
    width: 854,
    height: 480,
  },
];

export const curriculumHighlights = [
  "Prompting & Creative Planning",
  "AI Image & Video Generation",
  "Mobile Video Editing (VN Editor & Insta Edits)",
  "Desktop Video Editing (Premiere Pro, DaVinci Resolve, Filmora)",
  "AI Short-Film Creation & Practical Projects",
];

export const curriculumToolsMarquee = [
  "ACT-P Structure",
  "Visual Aesthetics & Storytelling",
  "Adobe Premiere Pro",
  "DaVinci Resolve",
  "Filmora Desktop",
  "VN Editor Mobile",
  "Insta Edits",
  "AI Horror Short Film",
  "AI Documentary",
  "Chroma Key",
  "Masking",
  "Motion & Planner Tracking",
];

export const curriculumModules: CurriculumModule[] = [
  {
    number: "01",
    title: "Module 1: ACT-P Structure",
    stage: "Foundation",
    stepCount: 4,
    summary: "Understand the ACT-P framework, why editing matters, and how editing evolves in the era of AI.",
    lessons: [
      "1.1 Introduction to ACT-P Structure",
      "1.2 How to Improve Your Editing",
      "1.3 Why Editing",
      "1.4 Editing & Era of AI",
    ],
  },
  {
    number: "02",
    title: "Module 2: Aesthetics",
    stage: "Foundation",
    stepCount: 2,
    summary: "Learn what makes a video visually compelling and the core elements behind editing aesthetics.",
    lessons: [
      "2.1 What Makes a Video Beautiful",
      "2.2 Elements of Aesthetics",
    ],
  },
  {
    number: "03",
    title: "Module 3: Concept and Creativity",
    stage: "Foundation",
    stepCount: 4,
    summary: "Explore video content formats, creative thinking in editing, and partnering with AI.",
    lessons: [
      "3.1 What is Editing",
      "3.2 Types of Video Content",
      "3.3 Creativity in Editing",
      "3.4 AI as a Creative Partner",
    ],
  },
  {
    number: "04",
    title: "Module 4: Terms",
    stage: "Foundation",
    stepCount: 3,
    summary: "Build your technical vocabulary from basic editing terms to advanced AI terminology.",
    lessons: [
      "4.1 What is Terms and Tools",
      "4.2 Basic to Intermediate Terms",
      "4.3 AI & Advanced Terms",
    ],
  },
  {
    number: "05",
    title: "Module 5: Tools — Adobe Premiere Pro",
    stage: "Desktop Tools",
    stepCount: 30,
    summary: "Comprehensive Premiere Pro training from workspace and timeline to audio, colour grading, and AI features.",
    lessons: [
      "5.1 Tools Introduction",
      "5.2 Installation and Introduction",
      "5.3 Workspace and Panels",
      "5.4 Projects Panel",
      "5.5 Sequences",
      "5.6 Source Monitor",
      "5.7 Timeline",
      "5.8 Toolbar Part 1",
      "5.9 Toolbar Part 2",
      "5.10 Quick Tips Part 1",
      "5.11 Quick Tips Part 2",
      "5.12 Effects Controls",
      "5.13 Keyframes",
      "5.14 Audio Basics",
      "5.15 Audio Clip Mixer",
      "5.16 Audio - Mini Project",
      "5.17 AI Remix Tool",
      "5.18 AI Voice Enhancer",
      "5.19 Transition Fundamentals",
      "5.20 Exploring Transitions",
      "5.21 Film Impact Extension",
      "5.22 Effects Fundamentals",
      "5.23 Custom Effects",
      "5.24 Audio Effects",
      "5.25 Text Basics",
      "5.26 Motion Graphics",
      "5.27 Foundation of Colours",
      "5.28 How to Work with Colours",
      "5.29 Colour Grading",
      "5.30 Update AI Features",
    ],
  },
  {
    number: "06",
    title: "Module 6: DaVinci Resolve Desktop",
    stage: "Desktop Tools",
    stepCount: 17,
    summary: "Learn project setup, Edit page navigation, transitions, titles, effects, colour correction, and Fairlight audio.",
    lessons: [
      "6.1 Installation and Introduction",
      "6.2 Projects and Basics",
      "6.3 Getting Started",
      "6.4 Key Preferences",
      "6.5 Media Browser",
      "6.6 Timeline Setup",
      "6.7 Editing Overview",
      "6.8 Editing Basics",
      "6.9 Inserting Clips",
      "6.10 Edit Page Navigation",
      "6.11 Timeline & Editing",
      "6.12 Exploring Transitions",
      "6.13 Text & Titles",
      "6.14 Quick Tips",
      "6.15 Effects Overview",
      "6.16 Colour Correction",
      "6.17 Fairlight",
    ],
  },
  {
    number: "07",
    title: "Module 7: Filmora Desktop",
    stage: "Desktop Tools",
    stepCount: 17,
    summary: "Master fast desktop editing in Filmora including footage tools, stock media, effects, filters, and export.",
    lessons: [
      "7.1 Installation and Foundation",
      "7.2 Overview",
      "7.3 Navigation",
      "7.4 Footage Tools",
      "7.5 Stock Media",
      "7.6 Audio",
      "7.7 Text & Titles",
      "7.8 Quick Tips",
      "7.9 Transitions",
      "7.10 Effects Part 1",
      "7.11 Effects Part 2",
      "7.12 Effects Part 3",
      "7.13 Effects Part 4",
      "7.14 Text FX & Audio FX",
      "7.15 Filters & Templates",
      "7.16 Stickers & Elements",
      "7.17 Video Export",
    ],
  },
  {
    number: "08",
    title: "Module 8: VN Editor Mobile",
    stage: "Mobile Tools",
    stepCount: 21,
    summary: "Edit full videos directly on your smartphone with masks, chroma key, AI cutout, keyframes, and colour correction.",
    lessons: [
      "8.1 Installation and Foundation",
      "8.2 Getting Started",
      "8.3 Interface Overview",
      "8.4 Working with Footage",
      "8.5 Project Settings",
      "8.6 Export Settings",
      "8.7 Creative Templates",
      "8.8 Color Correction",
      "8.9 Trimming Clips",
      "8.10 Exploring FX",
      "8.11 Clip Editing Tools",
      "8.12 AI Cutout",
      "8.13 Masks & Blending",
      "8.14 Chroma Key",
      "8.15 Freeze Frame",
      "8.16 More Tools",
      "8.17 App Preferences",
      "8.18 Animation Basics",
      "8.19 Audio & Music",
      "8.20 Text & Titles",
      "8.21 Keyframe Animation",
    ],
  },
  {
    number: "09",
    title: "Module 9: Insta Edits",
    stage: "Mobile Tools",
    stepCount: 25,
    summary: "Create social-ready content using storyboarding, teleprompter, AI captions, AI cutout, speed curves, and AI restyle.",
    lessons: [
      "9.1 Installation and Foundation",
      "9.2 Interface Overview",
      "9.3 Project Settings",
      "9.4 Getting Started",
      "9.5 Working with Footage",
      "9.6 Audio & Music",
      "9.7 Storyboarding",
      "9.8 Find Trending Templates",
      "9.9 Working with Templates",
      "9.10 Intro to Effects",
      "9.11 Color Correction",
      "9.12 More Tools",
      "9.13 Camera",
      "9.14 Teleprompter",
      "9.15 Stickers & SFX",
      "9.16 Social Tools",
      "9.17 AI Captions",
      "9.18 AI Cutout",
      "9.19 Speed Curves & Transitions",
      "9.20 AI Text",
      "9.21 Animation & Upload",
      "9.22 Audio in Project",
      "9.23 Small Project",
      "9.24 AI Restyle",
      "9.25 New Feature Carousel",
    ],
  },
  {
    number: "10",
    title: "Module 10: Projects — AI Horror Film",
    stage: "Practical Projects",
    stepCount: 17,
    summary: "Build a complete AI short film from prompt structure and shot planning to AI image/video creation, sound design, and final export.",
    lessons: [
      "10.0 Projects Overview",
      "10.1 Prompt Structure",
      "10.2 Idea Development & Shots",
      "10.3 Shot Planning",
      "10.4 AI Tools Introduction",
      "10.5 AI Image Creation Introduction",
      "10.6 AI Image Editing Introduction",
      "10.7 AI Video Creation Introduction",
      "10.8 AI Shot Image Creation Part 1",
      "10.9 AI Shot Image Creation Part 2",
      "10.10 Shot Creation & Organisation",
      "10.11 Initial Editing Setup",
      "10.12 Sourcing & Creating Sound",
      "10.13 Detailed Editing & Sound Design Part 1",
      "10.14 Detailed Editing & Sound Design Part 2",
      "10.15 Sound Effects",
      "10.16 Export Settings",
    ],
  },
  {
    number: "11",
    title: "Module 11: Projects — Documentary",
    stage: "Practical Projects",
    stepCount: 8,
    summary: "Plan, research, and edit a narrative AI documentary across three detailed editing walkthroughs.",
    lessons: [
      "11.1 Why Documentary",
      "11.2 What is Documentary",
      "11.3 Storytelling in Documentary",
      "11.4 Tips for Creating Documentary",
      "11.5 Details About Our Subject",
      "11.6 Detailed Editing Part 1",
      "11.7 Detailed Editing Part 2",
      "11.8 Detailed Editing Part 3",
    ],
  },
  {
    number: "12",
    title: "Module 12: Projects — Chroma Key",
    stage: "Practical Projects",
    stepCount: 4,
    summary: "Learn green-screen technical setup, lighting, shadows, colour matching, and clean keying in practice.",
    lessons: [
      "12.1 Chroma Introduction",
      "12.2 Technical Details",
      "12.3 Importance of Lights, Shadows & Colours",
      "12.4 Working in Tools",
    ],
  },
  {
    number: "13",
    title: "Module 13: Projects — Masking",
    stage: "Practical Projects",
    stepCount: 3,
    summary: "Set up and refine precision masks for seamless compositing and creative transitions.",
    lessons: [
      "13.1 What is Masking",
      "13.2 Setting Up Masking",
      "13.3 Mask Detailing",
    ],
  },
  {
    number: "14",
    title: "Module 14: Projects — Tracking",
    stage: "Practical Projects",
    stepCount: 3,
    summary: "Understand motion tracking and planar tracking to lock graphics and effects onto moving footage.",
    lessons: [
      "14.1 Concept of Tracking",
      "14.2 Motion Tracking",
      "14.3 Planner Tracking",
    ],
  },
];

export const shortFilmWorkflow: WorkflowStep[] = [
  {
    step: "01",
    title: "Idea to Planning",
    shortLabel: "Plan",
    description: "Define prompt structure, develop the story concept, and plan every shot systematically.",
    moduleRef: "Lessons 10.1 – 10.3",
    lessons: [
      "10.1 Prompt Structure",
      "10.2 Idea Development & Shots",
      "10.3 Shot Planning",
    ],
  },
  {
    step: "02",
    title: "AI Image Generation & Editing",
    shortLabel: "Images",
    description: "Create and refine consistent visual frames and shot imagery using AI image tools.",
    moduleRef: "Lessons 10.4 – 10.6, 10.8 – 10.9",
    lessons: [
      "10.4 AI Tools Introduction",
      "10.5 AI Image Creation Introduction",
      "10.6 AI Image Editing Introduction",
      "10.8 AI Shot Image Creation Part 1",
      "10.9 AI Shot Image Creation Part 2",
    ],
  },
  {
    step: "03",
    title: "Image-to-Video Creation",
    shortLabel: "Video",
    description: "Animate generated scenes into dynamic video shots and organize your shot library.",
    moduleRef: "Lessons 10.7, 10.10",
    lessons: [
      "10.7 AI Video Creation Introduction",
      "10.10 Shot Creation & Organisation",
    ],
  },
  {
    step: "04",
    title: "Sound Design & SFX",
    shortLabel: "SFX",
    description: "Source and craft atmosphere, audio cues, and layered sound effects that bring scenes to life.",
    moduleRef: "Lessons 10.12, 10.15",
    lessons: [
      "10.12 Sourcing & Creating Sound",
      "10.15 Sound Effects",
    ],
  },
  {
    step: "05",
    title: "Editing & Final Assembly",
    shortLabel: "Edit",
    description: "Assemble the timeline, refine pacing with sound design, and export the final AI short film.",
    moduleRef: "Lessons 10.11, 10.13 – 10.14, 10.16",
    lessons: [
      "10.11 Initial Editing Setup",
      "10.13 Detailed Editing & Sound Design Part 1",
      "10.14 Detailed Editing & Sound Design Part 2",
      "10.16 Export Settings",
    ],
  },
];

export const learningJourney: LearningStage[] = [
  {
    stage: "Stage 01",
    title: "Foundation",
    modulesRange: "Modules 01–04",
    description: "Develop your editing mindset, aesthetics, creativity, and technical vocabulary.",
    tools: ["ACT-P Structure", "Visual Aesthetics", "Storytelling", "AI Vocabulary"],
  },
  {
    stage: "Stage 02",
    title: "Desktop Tools",
    modulesRange: "Modules 05–07",
    description: "Learn Adobe Premiere Pro, DaVinci Resolve, and Filmora.",
    tools: ["Adobe Premiere Pro", "DaVinci Resolve", "Filmora"],
  },
  {
    stage: "Stage 03",
    title: "Mobile Tools",
    modulesRange: "Modules 08–09",
    description: "Master smartphone editing and social media content creation.",
    tools: ["VN Editor", "Insta Edits"],
  },
  {
    stage: "Stage 04",
    title: "Practical Projects",
    modulesRange: "Modules 10–14",
    description: "Apply your knowledge through AI filmmaking, documentary editing, Chroma Key, masking, and tracking.",
    tools: ["AI Shortfilm", "AI Documentary", "Chroma Key", "Masking & Tracking"],
  },
];

export const showcaseProjects: ShowcaseProject[] = [
  {
    id: "ai-shortfilm",
    title: "Complete AI Shortfilm",
    tag: "Module 10 Project",
    caption: "End-to-end AI short film workflow from prompt planning and image-to-video generation to sound design and final export.",
    poster: "/images/skillblaze/poster-project-shortfilm.jpg",
    videoSrc: "https://video.wixstatic.com/video/b02035_37f3397ee2b34c9d9419fb084946d93e/1080p/mp4/file.mp4",
    width: 1920,
    height: 1080,
  },
  {
    id: "ai-documentary",
    title: "AI Documentary",
    tag: "Module 11 Project",
    caption: "Narrative documentary storytelling and multi-part editorial pacing covered in Module 11.",
    poster: "/images/skillblaze/poster-project-documentary.jpg",
    videoSrc: "https://video.wixstatic.com/video/b02035_8c6ef76ae594498e8dcec1035fbff562/1080p/mp4/file.mp4",
    width: 1920,
    height: 1076,
  },
  {
    id: "chroma-key",
    title: "Chroma Key",
    tag: "Module 12 Project",
    caption: "Clean green-screen keying, lighting awareness, shadow balance, and colour integration.",
    poster: "/images/skillblaze/poster-project-chroma.jpg",
    videoSrc: "https://video.wixstatic.com/video/b02035_87c934cfaac345efbeca513f97f71b13/1080p/mp4/file.mp4",
    width: 1920,
    height: 1080,
  },
  {
    id: "masking",
    title: "Masking",
    tag: "Module 13 Project",
    caption: "Mask setup and fine edge detailing for layered visual storytelling.",
    poster: "/images/skillblaze/poster-project-masking.jpg",
    videoSrc: "https://video.wixstatic.com/video/b02035_b6fce31875ff4e28a9eea355a76f2efd/1080p/mp4/file.mp4",
    width: 1920,
    height: 1080,
  },
  {
    id: "motion-planner-tracking",
    title: "Motion and Planner Tracking",
    tag: "Module 14 Project",
    caption: "Motion tracking and planar tracking techniques to anchor visuals seamlessly in a scene.",
    poster: "/images/skillblaze/poster-project-tracking.jpg",
    videoSrc: "https://video.wixstatic.com/video/b02035_0f0be343143140a38199fe5cc37cc1cf/1080p/mp4/file.mp4",
    width: 1920,
    height: 1080,
  },
];

export const instructorInfo = {
  name: "Prashaant C Raval",
  role: "Founder, SkillBlaze · Creative Educator & 3D/VFX Veteran",
  mission: "Mission: To create meaningful learning experiences that prepare aspiring creators for the evolving creative industry.",
  credentials: [
    "20+ Years in Animation & VFX.",
    "Autodesk & Adobe Certified Professional.",
    "MBA Qualified, business knowledge with creative and technical expertise.",
    "Experienced 3D Artist, Content Creator & Educator.",
    "Trainer & Mentor across institutes and universities.",
    "Trained Thousands of Aspiring Creators.",
    "Education Entrepreneur passionate about creative learning.",
    "Bridging Creative Talent & Emerging Technology.",
  ],
};

export const pricingInclusions = [
  "Full course access — all 14 modules included",
  "150+ structured video lessons (159 steps)",
  "21+ hours of practical learning",
  "Lifetime access to lessons",
  "Free eBook: The Art of Video Editing",
  "Certificate of Completion on finishing the course",
  "No compulsory upgrades, hidden charges, or upsells",
];

export const faqItems: FAQItem[] = [
  {
    id: "faq-1",
    question: "1. Is this course suitable for beginners?",
    answer: [
      "Absolutely! The course starts with the fundamentals of video editing and gradually takes you towards advanced editing techniques and AI-powered creative workflows.",
    ],
  },
  {
    id: "faq-2",
    question: "2. Do I need previous editing experience?",
    answer: [
      "No. You can start from scratch. We guide you step by step through the concepts, tools and practical projects.",
    ],
  },
  {
    id: "faq-3",
    question: "3. Do I need a powerful computer?",
    answer: [
      "Not necessarily. You can learn mobile editing with a smartphone. For desktop editing, a reasonably capable computer is recommended. Performance requirements depend on the software and projects you choose.",
    ],
  },
  {
    id: "faq-4",
    question: "4. Can I learn using only my mobile?",
    answer: [
      "Yes! Dedicated modules cover mobile video editing using VN Editor and Insta Edits. You can learn and practise mobile editing without a desktop computer.",
    ],
  },
  {
    id: "faq-5",
    question: "5. Do I need paid editing software?",
    answer: [
      "Not necessarily for every part of the course. You can explore mobile editing tools and available free software options. Some desktop software and advanced features may require a paid plan.",
    ],
  },
  {
    id: "faq-6",
    question: "6. Are AI tools included in the course fee?",
    answer: [
      "No. The course teaches you how to use AI tools and integrate them into your creative workflow, but subscriptions or credits for third-party AI tools are not included.",
      "AI tool usage varies from person to person and depends on individual requirements and credit consumption. Including these costs in the course fee would make the course considerably more expensive.",
      "Many AI platforms offer free trials, free credits and special offers, so you can explore and practise without immediately purchasing a subscription.",
      "However, for consistent, uninterrupted work, we recommend purchasing suitable AI tool subscriptions. This also helps you maintain access to your projects, generated content and trained models, subject to each platform's storage and subscription policies.",
    ],
  },
  {
    id: "faq-7",
    question: "7. Is there a separate AI video editing course?",
    answer: [
      "No separate course is required to access the AI learning covered here. AI-powered creative workflows and the complete AI short-film creation process are included in AI Editing Lab.",
    ],
  },
  {
    id: "faq-8",
    question: "8. How long will I have access to the course?",
    answer: ["This course comes with Lifetime access to Lessons."],
  },
  {
    id: "faq-9",
    question: "9. Can I ask questions if I get stuck?",
    answer: [
      "Absolutely! We want you to have a clear way to get help whenever you face difficulties during your learning journey.",
      "After purchasing the course, please go through our Onboarding Video and Support Access Video to understand how to connect with us.",
      "You can reach out to our team through chat. When reporting an issue, please share relevant screenshots of the problem you're facing. This will help us understand the issue better and assist you more effectively.",
    ],
  },
  {
    id: "faq-10",
    question: "10. Are live Q&A sessions included?",
    answer: ["Yes, refer to questions 9 and 11 for more details."],
  },
  {
    id: "faq-11",
    question: "11. Can I attend Q&A sessions if I have purchased another SkillBlaze course?",
    answer: [
      "Yes, absolutely!",
      "At SkillBlaze, we believe in the freedom to learn without unnecessary restrictions. You are welcome to join our Q&A sessions even if you have purchased a different SkillBlaze course.",
      "You can participate in the live calls, ask your questions or submit them through our pre-call question forms. We always try our best to support our students and help them gain the knowledge and confidence they need to grow.",
    ],
  },
  {
    id: "faq-12",
    question: "12. Will the course be updated?",
    answer: [
      "We aim to keep the learning experience relevant as creative tools and AI technologies evolve. Our focus is to provide you with a complete and valuable learning experience with the course content currently available.",
      "As technology and creative workflows continue to evolve, we may consider adding or improving lessons whenever we feel it can bring additional value to your learning journey.",
      "While we don't promise a fixed update schedule, we always appreciate student feedback and suggestions. Your learning experience matters to us!",
    ],
  },
  {
    id: "faq-13",
    question: "13. Do I need to pay anything extra after purchasing?",
    answer: [
      "No. Your one-time payment gives you access to the complete course, including 14 Modules, 150+ Lessons, 21+ Hours of learning content, Free eBook, and future additions to the course, if any.",
      "There are no compulsory upsells or additional payments required to unlock any course modules or included content. You will also receive your Certificate of Completion after completing the course.",
    ],
  },
  {
    id: "faq-14",
    question: "14. When will I receive my certificate? Can I change my name?",
    answer: [
      "You will receive your Certificate of Completion after completing the course.",
      "Please note that your name cannot be changed on the certificate after it has been generated. So, make sure you enter your correct name in your user profile before starting the course. Your certificate will display the name provided in your profile.",
    ],
  },
];

export const studentReviews: StudentReview[] = [
  {
    id: "rev-1",
    name: "Vishwa",
    location: "Ahmedabad",
    tag: "AI Video Editing",
    avatar: "/images/reviews/avatar-1.svg",
    quote:
      "Learning AI video editing from Prashant Sir was a great experience. I finally understood how to use prompting, lighting, and colour grading creatively to bring my ideas to life.",
  },
  {
    id: "rev-2",
    name: "Lipsa",
    location: "Morbi",
    tag: "AI Video Creation",
    avatar: "/images/reviews/avatar-2.svg",
    quote:
      "Exploring AI video creation under Prashant Sir's guidance was super practical. Learning prompting along with colour, lighting, and motion helped me turn rough ideas into clean clips.",
  },
  {
    id: "rev-3",
    name: "Alkin",
    location: "Ahmedabad",
    tag: "Beginner Friendly",
    avatar: "/images/reviews/avatar-3.svg",
    quote:
      "Prashant Sir makes even complex editing software look straightforward. His patience and step-by-step teaching style actually make practising every evening enjoyable.",
  },
  {
    id: "rev-4",
    name: "Krish",
    location: "Ahmedabad",
    tag: "AI Short Film",
    avatar: "/images/reviews/avatar-4.svg",
    quote:
      "Loved how he explained different AI tools alongside storytelling. Instead of random effects, you learn how to build proper scenes that look cohesive from start to finish.",
  },
  {
    id: "rev-5",
    name: "Sonal",
    location: "Cosmos Batch",
    tag: "Foundations & Lighting",
    avatar: "/images/reviews/avatar-5.svg",
    quote:
      "He breaks down tough concepts like composition, lighting, and visual mood so clearly. That strong foundation made a big difference in how I approach my edits now.",
  },
  {
    id: "rev-6",
    name: "Pranav",
    location: "Cosmos Batch",
    tag: "Practical Mentorship",
    avatar: "/images/reviews/avatar-6.svg",
    quote:
      "The sessions were detailed without feeling rushed, and the support team actually replies when you share a screenshot of where you got stuck.",
  },
  {
    id: "rev-7",
    name: "Aashish",
    location: "Cosmos Batch",
    tag: "Industry Workflow",
    avatar: "/images/reviews/avatar-7.svg",
    quote:
      "What stood out for me is the order of lessons—starting with thinking and aesthetics before touching tools. Everything clicked much faster after Module 1.",
  },
  {
    id: "rev-8",
    name: "Mahek",
    location: "Cosmos Batch",
    tag: "Creative Growth",
    avatar: "/images/reviews/avatar-8.svg",
    quote:
      "Getting feedback from someone with real animation and VFX experience helped me spot small mistakes in pacing and colour that I used to ignore.",
  },
  {
    id: "rev-9",
    name: "Anzar",
    location: "Cosmos Batch",
    tag: "Structured Learning",
    avatar: "/images/reviews/avatar-9.svg",
    quote:
      "Consistent guidance from start to finish. I wasn't just copying buttons; I actually understood why a cut or transition works.",
  },
  {
    id: "rev-10",
    name: "Varun",
    location: "Cosmos Batch",
    tag: "Confidence Boost",
    avatar: "/images/reviews/avatar-10.svg",
    quote:
      "Simplifying technical tools into clear mini-steps really boosted my confidence. I started taking up freelance reel edits right after finishing the mobile modules.",
  },
  {
    id: "rev-11",
    name: "Amey",
    location: "Cosmos Batch",
    tag: "Clear Explanations",
    avatar: "/images/reviews/avatar-11.svg",
    quote:
      "Truly appreciate the dedication in every lesson. Topics that felt intimidating on YouTube tutorials suddenly made complete sense here.",
  },
  {
    id: "rev-12",
    name: "Rohan Desai",
    location: "Pune",
    tag: "VN & Insta Edits",
    avatar: "/images/reviews/avatar-12.svg",
    quote:
      "I didn't have a heavy laptop at first, so Modules 8 and 9 on VN Editor and Insta Edits were a lifesaver. Built three client reels straight from my phone.",
  },
  {
    id: "rev-13",
    name: "Neha Kulkarni",
    location: "Mumbai",
    tag: "Premiere Pro",
    avatar: "/images/reviews/avatar-13.svg",
    quote:
      "The Premiere Pro module covers 30 focused lessons without fluff. The AI Voice Enhancer and Remix tool alone saved me hours on podcast clips.",
  },
  {
    id: "rev-14",
    name: "Siddharth Verma",
    location: "Jaipur",
    tag: "One-Time ₹897",
    avatar: "/images/reviews/avatar-14.svg",
    quote:
      "Honestly wasn't expecting 21+ hours of actual depth at ₹897 with zero hidden upsells. Everything from basics to DaVinci Resolve is right there.",
  },
  {
    id: "rev-15",
    name: "Pooja Nair",
    location: "Kochi",
    tag: "AI Horror Film",
    avatar: "/images/reviews/avatar-15.svg",
    quote:
      "Module 10 walking through shot planning, image-to-video, and sound effects step by step was my favourite part. Watching how sound transforms an AI clip is eye-opening.",
  },
  {
    id: "rev-16",
    name: "Harsh Patel",
    location: "Surat",
    tag: "DaVinci Resolve",
    avatar: "/images/reviews/avatar-16.svg",
    quote:
      "Moved from basic cuts to proper colour correction and Fairlight audio in DaVinci Resolve. Glad both Premiere and Resolve are taught in one place.",
  },
  {
    id: "rev-17",
    name: "Tanvi Sharma",
    location: "Delhi",
    tag: "Free eBook + Course",
    avatar: "/images/reviews/avatar-17.svg",
    quote:
      "The Art of Video Editing eBook that comes free with the course is actually worth reading—great quick reference whenever I'm planning a story sequence.",
  },
  {
    id: "rev-18",
    name: "Karanveer Singh",
    location: "Chandigarh",
    tag: "Chroma & Masking",
    avatar: "/images/reviews/avatar-18.svg",
    quote:
      "The dedicated projects on Chroma Key, masking, and planar tracking cleared up green-screen spill issues I struggled with for months.",
  },
  {
    id: "rev-19",
    name: "Meera Iyer",
    location: "Bengaluru",
    tag: "Documentary Editing",
    avatar: "/images/reviews/avatar-19.svg",
    quote:
      "Loved the documentary module—especially how to structure narrative pacing around a subject instead of just throwing B-roll together.",
  },
  {
    id: "rev-20",
    name: "Devansh Joshi",
    location: "Indore",
    tag: "Mobile + Desktop",
    avatar: "/images/reviews/avatar-20.svg",
    quote:
      "Started on Filmora and VN Editor in week one, and now I edit YouTube videos comfortably in Premiere. Having a single clear roadmap saved me months of guesswork.",
  },
];
