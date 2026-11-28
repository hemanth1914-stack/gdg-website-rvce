export type SocialPlatform =
  | "WhatsApp"
  | "Instagram"
  | "LinkedIn"
  | "YouTube"
  | "GitHub";

export interface CommunityLink {
  name: SocialPlatform;
  href: string;
  label: string;
  handle: string;
}

export interface BentoPillar {
  title: string;
  description: string;
  accent: "blue" | "red" | "yellow" | "green";
  icon: "wrench" | "book" | "moon" | "terminal" | "rocket" | "presentation";
}

export interface WhatWeDoTile {
  title: string;
  description: string;
  accent: "blue" | "red" | "yellow" | "green";
  icon: "code" | "cloud" | "sparkles" | "users" | "compass";
  span: "wide" | "single";
}

export interface SiteConfig {
  name: string;
  tagline: string;
  shortIntro: string;
  joinUrl: string;
  hero: {
    label: string;
    headline: string;
    subline: string;
    primaryCta: string;
    secondaryCta: string;
  };
  heroPillars: BentoPillar[];
  whatWeDo: WhatWeDoTile[];
  communityLinks: CommunityLink[];
  homeCommunityLinks: CommunityLink[];
  finalCta: {
    headline: string;
    description: string;
    buttonLabel: string;
  };
}

const instagramLink: CommunityLink = {
  name: "Instagram",
  href: "https://www.instagram.com/gdg_rvce?avpt=ZDNlZDc0MzIxNw==",
  label: "GDG RVCE on Instagram",
  handle: "@gdg_rvce",
};

const linkedInLink: CommunityLink = {
  name: "LinkedIn",
  href: "https://www.linkedin.com/company/google-developer-groups-rvce/",
  label: "GDG RVCE on LinkedIn",
  handle: "GDG RVCE",
};

const youtubeLink: CommunityLink = {
  name: "YouTube",
  href: "https://youtube.com/@gdgindia?si=9O_4wj3On9vnbS55",
  label: "GDG RVCE on YouTube",
  handle: "Talks & recaps",
};

export const siteConfig: SiteConfig = {
  name: "Google Developer Groups RVCE",
  tagline: "Learn, build, and grow together at RV College of Engineering.",
  shortIntro:
    "A student-led developer community at RV College of Engineering exploring web, mobile, cloud, and AI through hands-on sessions.",
  joinUrl: "#",
  hero: {
    label: "<community>",
    headline: "Learn, build and grow with developers at RVCE.",
    subline:
      "An open student chapter at RV College of Engineering where beginners and builders share code, curiosity, and real projects.",
    primaryCta: "Join the community",
    secondaryCta: "See upcoming events",
  },
  heroPillars: [
    {
      title: "Workshops",
      description: "Hands-on coding sessions where everyone leaves with working code.",
      accent: "blue",
      icon: "wrench",
    },
    {
      title: "Study Jams",
      description: "Guided weekend tracks for Android, cloud, and web basics.",
      accent: "red",
      icon: "book",
    },
    {
      title: "Hack Nights",
      description: "Friendly campus sprints to prototype ideas with peers.",
      accent: "yellow",
      icon: "moon",
    },
    {
      title: "Code Jams",
      description: "Focused coding sessions, problem-solving rounds, and peer debugging.",
      accent: "green",
      icon: "terminal",
    },
    {
      title: "Bootcamps",
      description: "Multi-session guided tracks from fundamentals to deployed projects.",
      accent: "blue",
      icon: "rocket",
    },
    {
      title: "Club Showcasing",
      description: "Live campus demos celebrating projects built by RVCE students.",
      accent: "red",
      icon: "presentation",
    },
  ],
  whatWeDo: [
    {
      title: "Learn by building real tools",
      description:
        "Every workshop skips long slide decks and walks step by step through practical projects you can put on GitHub.",
      accent: "blue",
      icon: "code",
      span: "wide",
    },
    {
      title: "Cloud & deployment labs",
      description:
        "Demystify containers, APIs, and hosting without getting lost in heavy jargon.",
      accent: "green",
      icon: "cloud",
      span: "single",
    },
    {
      title: "Applied AI & research",
      description:
        "Read recent papers together and test small, thoughtful prototypes.",
      accent: "yellow",
      icon: "sparkles",
      span: "single",
    },
    {
      title: "Peer mentorship & open source",
      description:
        "Senior leads pair with first- and second-year students to review pull requests, debug setups, and grow confidence.",
      accent: "red",
      icon: "users",
      span: "wide",
    },
    {
      title: "Open tracks for every curiosity",
      description:
        "From competitive programming and cybersecurity to UI craft, find a calm space to explore what excites you.",
      accent: "blue",
      icon: "compass",
      span: "wide",
    },
  ],
  communityLinks: [instagramLink, linkedInLink, youtubeLink],
  homeCommunityLinks: [instagramLink, linkedInLink, youtubeLink],
  finalCta: {
    headline: "Ready to build something?",
    description:
      "Come to our next session, bring a friend or a half-finished idea, and learn alongside fellow developers at RVCE.",
    buttonLabel: "Join us",
  },
};
