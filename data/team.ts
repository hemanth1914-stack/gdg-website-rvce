export type TeamGroup =
  | "Leads"
  | "Development"
  | "AI/ML"
  | "Cloud Computing"
  | "Competitive Programming"
  | "Open Source"
  | "Research"
  | "CyberSecurity"
  | "Events";

export const TEAM_GROUPS: TeamGroup[] = [
  "Leads",
  "Development",
  "AI/ML",
  "Cloud Computing",
  "Competitive Programming",
  "Open Source",
  "Research",
  "CyberSecurity",
  "Events",
];

export interface TeamMemberLinks {
  linkedin: string;
  github: string;
  instagram: string;
}

export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  group: TeamGroup;
  tag: string;
  bio: string;
  moreNote: string;
  photo?: string;
  links: TeamMemberLinks;
}

export const teamMembers: TeamMember[] = [
  {
    slug: "prarthana-upadhyaya",
    name: "Prarthana Upadhyaya",
    role: "GDG Lead",
    group: "Leads",
    tag: "<gdg-lead>",
    bio: "Leads GDG RVCE across tracks, mentors student speakers, and fosters an open, beginner-friendly builder culture on campus.",
    moreNote:
      "Always happy to chat with first-year students looking to give their very first lightning talk or pitch a campus workshop idea.",
    links: { linkedin: "#", github: "#", instagram: "#" },
  },
  {
    slug: "aniket-kiran-hegde",
    name: "Aniket Kiran Hegde",
    role: "Development Lead",
    group: "Development",
    tag: "<dev-lead>",
    bio: "Builds full-stack web applications with TypeScript and Next.js while guiding peers through clean architecture.",
    moreNote:
      "Spends weekends refining starter templates, reviewing student PRs, and debating folder structures over filter coffee.",
    links: { linkedin: "#", github: "#", instagram: "#" },
  },
  {
    slug: "avishkar-nivas-more",
    name: "Avishkar Nivas More",
    role: "Development Lead",
    group: "Development",
    tag: "<dev-lead>",
    bio: "Passionate about mobile and web engineering, design systems, and helping students ship reliable side projects.",
    moreNote:
      "Loves helping teams turn rough Figma wireframes into fast, accessible components during campus buildathons.",
    links: { linkedin: "#", github: "#", instagram: "#" },
  },
  {
    slug: "sudarshan-sn",
    name: "Sudarshan SN",
    role: "AI/ML Lead",
    group: "AI/ML",
    tag: "<aiml-lead>",
    bio: "Explores practical machine learning, Gemini API workflows, and turning research concepts into hands-on student demos.",
    moreNote:
      "Currently focused on small evaluation harnesses and structured-output apps that run smoothly on modest student laptops.",
    links: { linkedin: "#", github: "#", instagram: "#" },
  },
  {
    slug: "shraddha-ps",
    name: "Shraddha PS",
    role: "Cloud Computing Lead",
    group: "Cloud Computing",
    tag: "<cloud-lead>",
    bio: "Focuses on containers, Cloud Run deployments, and making cloud infrastructure approachable for first-time builders.",
    moreNote:
      "Maintains our beginner Docker cheat-sheet and loves watching students deploy their first live API in under an hour.",
    links: { linkedin: "#", github: "#", instagram: "#" },
  },
  {
    slug: "dhruv-patel",
    name: "Dhruv Patel",
    role: "Cloud Computing Lead",
    group: "Cloud Computing",
    tag: "<cloud-lead>",
    bio: "Enjoys serverless tooling, DevOps automation, and walking campus teams through scalable deployment setups.",
    moreNote:
      "Ask him about automating CI checks, keeping cloud bills at zero on student tiers, or debugging tricky YAML configs.",
    links: { linkedin: "#", github: "#", instagram: "#" },
  },
  {
    slug: "rishon-thomas-joby",
    name: "Rishon Thomas Joby",
    role: "Competitive Programming Lead",
    group: "Competitive Programming",
    tag: "<cp-lead>",
    bio: "Hosts weekly problem-solving circles covering algorithms, data structures, and crisp interview-style reasoning.",
    moreNote:
      "Focuses on breaking down graph and dynamic programming intuition step by step—no gatekeeping, just whiteboards and markers.",
    links: { linkedin: "#", github: "#", instagram: "#" },
  },
  {
    slug: "aadhya-r",
    name: "Aadhya R",
    role: "Open Source Lead",
    group: "Open Source",
    tag: "<oss-lead>",
    bio: "Helps students make their first pull requests, write clear documentation, and maintain campus open-source tools.",
    moreNote:
      "Curates beginner-friendly issues ahead of every coffee meetup so newcomers never have to stare at giant codebases alone.",
    links: { linkedin: "#", github: "#", instagram: "#" },
  },
  {
    slug: "priyansh-gupta",
    name: "Priyansh Gupta",
    role: "Open Source Lead",
    group: "Open Source",
    tag: "<oss-lead>",
    bio: "Advocates for Git workflows, issue triage, and collaborative coding through weekend open-source coffee meetups.",
    moreNote:
      "Believes clean commit messages and friendly code reviews are the fastest way to level up as a student developer.",
    links: { linkedin: "#", github: "#", instagram: "#" },
  },
  {
    slug: "krish-jeswal",
    name: "Krish Jeswal",
    role: "Research Lead",
    group: "Research",
    tag: "<research-lead>",
    bio: "Bridges academic reading groups and applied engineering so students can prototype ideas from recent papers.",
    moreNote:
      "Leads bi-weekly paper walkthroughs that translate dense equations into plain intuition and small reproducible notebooks.",
    links: { linkedin: "#", github: "#", instagram: "#" },
  },
  {
    slug: "aparna-s-jagadeesan",
    name: "Aparna S Jagadeesan",
    role: "Research Lead",
    group: "Research",
    tag: "<research-lead>",
    bio: "Organises paper-reading circles and mentors student teams documenting experiments and technical write-ups.",
    moreNote:
      "Enjoys helping undergrads structure their first technical blog posts, literature surveys, and reproducible benchmarks.",
    links: { linkedin: "#", github: "#", instagram: "#" },
  },
  {
    slug: "ibrahim-kasheef",
    name: "Ibrahim Kasheef",
    role: "CyberSecurity Lead",
    group: "CyberSecurity",
    tag: "<sec-lead>",
    bio: "Runs practical web security labs, CTF walkthroughs, and secure-by-default coding sessions for student developers.",
    moreNote:
      "Teaches offensive and defensive fundamentals side by side—starting from how common auth and input bugs actually happen.",
    links: { linkedin: "#", github: "#", instagram: "#" },
  },
  {
    slug: "chaitali-jain",
    name: "Chaitali Jain",
    role: "Events Lead",
    group: "Events",
    tag: "<events-lead>",
    bio: "Coordinates workshops, study jams, and speaker logistics so every GDG RVCE gathering runs smoothly from start to end.",
    moreNote:
      "Makes sure every session starts on time, has working mics and snacks, and welcomes newcomers the moment they walk in.",
    links: { linkedin: "#", github: "#", instagram: "#" },
  },
];
