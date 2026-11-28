export type EventType =
  | "Workshop"
  | "Study Jam"
  | "Talk"
  | "Hackathon"
  | "Meetup";

export type EventMode = "In person" | "Online";

export interface EventAgendaItem {
  time: string;
  title: string;
}

export interface EventSpeaker {
  name: string;
  role: string;
}

export interface CommunityEvent {
  slug: string;
  title: string;
  type: EventType;
  date: string;
  startTime: string;
  endTime: string;
  mode: EventMode;
  venue: string;
  shortDescription: string;
  description: [string, string];
  agenda: EventAgendaItem[];
  speakers: EventSpeaker[];
  registrationUrl: string;
  banner?: string;
  recap?: string;
}

export const REFERENCE_DATE = "2026-11-28";

export function getUpcomingEvents(list: CommunityEvent[] = events): CommunityEvent[] {
  return [...list]
    .filter((event) => event.date >= REFERENCE_DATE)
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function getPastEvents(list: CommunityEvent[] = events): CommunityEvent[] {
  return [...list]
    .filter((event) => event.date < REFERENCE_DATE)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getEventBySlug(slug: string): CommunityEvent | undefined {
  return events.find((event) => event.slug === slug);
}

export function formatDateParts(isoDate: string) {
  const [year, month, day] = isoDate.split("-").map(Number);
  const utcDate = new Date(Date.UTC(year, month - 1, day));
  const monthShort = new Intl.DateTimeFormat("en-US", {
    month: "short",
    timeZone: "UTC",
  })
    .format(utcDate)
    .toUpperCase();
  const weekdayShort = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    timeZone: "UTC",
  }).format(utcDate);

  return {
    day: String(day).padStart(2, "0"),
    monthShort,
    year: String(year),
    weekdayShort,
    full: new Intl.DateTimeFormat("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }).format(utcDate),
  };
}

export const events: CommunityEvent[] = [
  // Upcoming events (after 25 Nov 2026)
  {
    slug: "build-with-gemini-api-workshop",
    title: "Build with Gemini API: Campus Tools Workshop",
    type: "Workshop",
    date: "2026-12-05",
    startTime: "10:00 AM",
    endTime: "1:00 PM",
    mode: "In person",
    venue: "IEM Seminar Hall, RVCE Campus",
    shortDescription:
      "Hands-on workshop building practical campus study helpers with TypeScript and the Gemini API.",
    description: [
      "Bring your laptop and learn how to turn structured prompts, JSON schemas, and lightweight web interfaces into useful student tools. We will walk through API basics, rate-limit safety, and clean UI patterns step by step.",
      "By the end of the morning, every participant will leave with a working Next.js mini-project they can extend for semester projects or hackathons.",
    ],
    agenda: [
      { time: "10:00 AM", title: "Welcome & API key setup check" },
      { time: "10:30 AM", title: "Prompt design and structured outputs" },
      { time: "11:30 AM", title: "Guided build: Campus syllabus summariser" },
      { time: "12:30 PM", title: "Lightning demos & Q&A" },
    ],
    speakers: [
      { name: "Sudarshan SN", role: "AI/ML Lead, GDG RVCE" },
      { name: "Prarthana Upadhyaya", role: "GDG Lead, GDG RVCE" },
    ],
    registrationUrl: "#",
  },
  {
    slug: "kotlin-android-study-jam-december",
    title: "Jetpack Compose Winter Study Jam",
    type: "Study Jam",
    date: "2026-12-12",
    startTime: "2:00 PM",
    endTime: "4:30 PM",
    mode: "Online",
    venue: "Google Meet",
    shortDescription:
      "Guided weekend study jam covering Compose layouts, state management, and Material 3 basics.",
    description: [
      "New to Android development or switching from XML views? This relaxed online study jam pairs short live walkthroughs with self-paced coding checkpoints in Android Studio.",
      "Mentors will stay on call to help debug emulator issues, explain state hoisting, and review your first multi-screen app.",
    ],
    agenda: [
      { time: "2:00 PM", title: "Compose fundamentals & modifiers" },
      { time: "2:45 PM", title: "Building reusable cards and lists" },
      { time: "3:30 PM", title: "Hands-on lab: Campus timetable screen" },
      { time: "4:15 PM", title: "Wrap-up & next study track resources" },
    ],
    speakers: [
      { name: "Avishkar Nivas More", role: "Development Lead, GDG RVCE" },
    ],
    registrationUrl: "#",
  },
  {
    slug: "rvce-open-source-winter-meetup",
    title: "First PR & Open Source Coffee Meetup",
    type: "Meetup",
    date: "2027-01-16",
    startTime: "11:00 AM",
    endTime: "1:00 PM",
    mode: "In person",
    venue: "RVCE Central Lawn Pavilion",
    shortDescription:
      "Casual Saturday meetup to pick beginner-friendly issues, review Git workflows, and ship a first PR.",
    description: [
      "Contributing to open source can feel intimidating when you are staring at a large repository alone. Join fellow RVCE students for an informal morning of pairing, coffee, and practical Git help.",
      "Bring any laptop with Git installed—we will help you fork a starter repo, read contributing guides, and open a clean pull request.",
    ],
    agenda: [
      { time: "11:00 AM", title: "Intros & finding good first issues" },
      { time: "11:30 AM", title: "Clean commits, branches, and PR etiquette" },
      { time: "12:00 PM", title: "Pair coding & live PR reviews" },
    ],
    speakers: [
      { name: "Aadhya R", role: "Open Source Lead, GDG RVCE" },
      { name: "Priyansh Gupta", role: "Open Source Lead, GDG RVCE" },
    ],
    registrationUrl: "#",
  },

  // Past events (before 28 Nov 2026)
  {
    slug: "general-body-meeting-nov-2026",
    title: "General Body Meeting",
    type: "Meetup",
    date: "2026-11-26",
    startTime: "4:45 PM",
    endTime: "6:15 PM",
    mode: "In person",
    venue: "BioTech Quadrangle, RVCE",
    shortDescription:
      "Welcoming new club recruits with interactive icebreakers and team games led by the junior core team.",
    description: [
      "An open evening meetup at the BioTech Quadrangle to welcome our newest GDG RVCE recruits and introduce them to the chapter's tracks, projects, and community culture.",
      "The junior core team hosted a series of interactive games and icebreakers that helped new members get to know each other, connect across domains, and settle into the club.",
    ],
    agenda: [
      { time: "4:45 PM", title: "Welcome & introductions with new recruits" },
      { time: "5:05 PM", title: "Icebreaker games led by the junior core team" },
      { time: "5:45 PM", title: "Open Q&A, track intros & informal mingling" },
    ],
    speakers: [
      { name: "GDG RVCE Junior Core Team", role: "Session Hosts & Game Coordinators" },
      { name: "Prarthana Upadhyaya", role: "GDG Lead, GDG RVCE" },
    ],
    registrationUrl: "#",
    recap:
      "New recruits and existing members gathered at the BioTech Quadrangle starting at 4:45 PM for an energetic General Body Meeting. The junior core team led interactive games and icebreakers that helped everyone get to know each other and feel at home in the club.",
  },
  {
    slug: "cloud-run-containers-workshop-nov",
    title: "Zero to Deployed: Containers on Cloud Run",
    type: "Workshop",
    date: "2026-11-14",
    startTime: "10:00 AM",
    endTime: "1:00 PM",
    mode: "In person",
    venue: "CSE Block Lab 3, RVCE",
    shortDescription:
      "Docker basics and deploying a small Node.js API cleanly to Cloud Run in one Saturday morning.",
    description: [
      "Students learned how container images work under the hood without getting lost in heavy infrastructure jargon. Starting from a bare Express server, everyone wrote a minimal Dockerfile and tested it locally.",
      "In the second half, participants deployed their containerised endpoints and configured environment variables safely.",
    ],
    agenda: [
      { time: "10:00 AM", title: "Containers explained in plain English" },
      { time: "10:45 AM", title: "Writing a multi-stage Dockerfile" },
      { time: "11:45 AM", title: "Deploying to Cloud Run" },
      { time: "12:30 PM", title: "Debugging logs & cold starts" },
    ],
    speakers: [
      { name: "Shraddha PS", role: "Cloud Computing Lead, GDG RVCE" },
      { name: "Dhruv Patel", role: "Cloud Computing Lead, GDG RVCE" },
    ],
    registrationUrl: "#",
    recap: "Thirty-eight students packed CSE Lab 3 and deployed their first containerised APIs before lunch. Most questions focused on keeping image sizes small and reading production logs calmly. Slide decks and sample Dockerfiles were shared in the community repo afterward.",
  },
  {
    slug: "rvce-campus-buildathon-2026",
    title: "RVCE Campus Buildathon 2026",
    type: "Hackathon",
    date: "2026-10-24",
    startTime: "9:00 AM",
    endTime: "6:00 PM",
    mode: "In person",
    venue: "ECE Auditorium, RVCE",
    shortDescription:
      "Nine-hour student hackathon focused on accessible tools for campus life, clubs, and peer learning.",
    description: [
      "Teams of two to four students spent a full Saturday designing, coding, and testing prototypes aimed at everyday problems around campus—from lab equipment booking to accessible study notes.",
      "Mentors rotated across tables throughout the day to help scope ideas down to something solid and demoable by evening.",
    ],
    agenda: [
      { time: "9:00 AM", title: "Check-in & problem track kickoff" },
      { time: "10:00 AM", title: "Team hacking & mentor office hours" },
      { time: "2:00 PM", title: "Mid-day architecture check-ins" },
      { time: "4:30 PM", title: "Final demos & feedback showcase" },
      { time: "5:45 PM", title: "Closing notes" },
    ],
    speakers: [
      { name: "Prarthana Upadhyaya", role: "GDG Lead, GDG RVCE" },
      { name: "Chaitali Jain", role: "Events Lead, GDG RVCE" },
    ],
    registrationUrl: "#",
    recap: "Fourteen student teams shipped working prototypes in nine hours, ranging from bus-schedule trackers to screen-reader-friendly lab guides. Reviewers highlighted clean typography and thoughtful mobile layouts across the demos. Several teams continued refining their projects into open-source campus tools.",
  },
  {
    slug: "design-systems-for-engineers-talk",
    title: "Calm Interfaces: Design Systems for Engineers",
    type: "Talk",
    date: "2026-10-03",
    startTime: "5:30 PM",
    endTime: "7:00 PM",
    mode: "Online",
    venue: "YouTube Live",
    shortDescription:
      "An evening talk on spacing, typography hierarchy, colour tokens, and accessible contrast.",
    description: [
      "Good developer projects often fail to shine simply because the interface feels cramped or inconsistent. This talk broke down a simple set of rules for pairing serif headlines with clean sans-serif body text.",
      "We also walked through practical Tailwind CSS token setups, light/dark contrast checks, and keyboard focus outlines.",
    ],
    agenda: [
      { time: "5:30 PM", title: "Why spacing beats extra decoration" },
      { time: "6:00 PM", title: "Building light & dark colour tokens" },
      { time: "6:30 PM", title: "Live redesign critique & Q&A" },
    ],
    speakers: [
      { name: "Aniket Kiran Hegde", role: "Development Lead, GDG RVCE" },
    ],
    registrationUrl: "#",
    recap: "Over sixty attendees joined the evening stream and voted on live before-and-after UI makeovers. The token checklist for readable contrast sparked lively discussion in the Q&A. A recording and Figma starter kit were posted for anyone who missed the live session.",
  },
  {
    slug: "web-accessibility-study-jam-sept",
    title: "Web Accessibility & Keyboard Nav Study Jam",
    type: "Study Jam",
    date: "2026-09-19",
    startTime: "3:00 PM",
    endTime: "5:00 PM",
    mode: "In person",
    venue: "Mechanical Seminar Room 2, RVCE",
    shortDescription:
      "Practical study jam auditing real web pages with keyboard navigation, semantic HTML, and ARIA.",
    description: [
      "Accessibility is easiest to learn by trying to browse your own site without a mouse. In this hands-on study jam, participants tested sample pages using only Tab, Shift+Tab, and Enter.",
      "Together we fixed missing form labels, improved colour contrast ratios, and added clean skip-to-content links.",
    ],
    agenda: [
      { time: "3:00 PM", title: "Unplug your mouse: 10-minute audit" },
      { time: "3:30 PM", title: "Semantic landmarks & focus rings" },
      { time: "4:15 PM", title: "Fixing a broken demo app together" },
    ],
    speakers: [
      { name: "Ibrahim Kasheef", role: "CyberSecurity Lead, GDG RVCE" },
      { name: "Krish Jeswal", role: "Research Lead, GDG RVCE" },
    ],
    registrationUrl: "#",
    recap: "Participants audited three sample club websites and caught dozens of hidden keyboard traps in under twenty minutes. Everyone left with a practical five-point checklist they could run before pushing any frontend PR. The session later inspired the accessibility guidelines for this chapter site.",
  },
  {
    slug: "firebase-and-nextjs-talk-aug",
    title: "Server Components & Static Data Patterns in Next.js",
    type: "Talk",
    date: "2026-08-29",
    startTime: "6:00 PM",
    endTime: "7:15 PM",
    mode: "Online",
    venue: "Google Meet",
    shortDescription:
      "Clear walkthrough of the Next.js App Router, file-based routing, and TypeScript data modules.",
    description: [
      "Understanding where server components end and client components begin can be tricky at first. This talk used small, visual diagrams to explain how the App Router renders pages.",
      "We also explored when a project needs no database at all—just clean TypeScript data files that are easy for student teams to maintain.",
    ],
    agenda: [
      { time: "6:00 PM", title: "App Router mental model" },
      { time: "6:25 PM", title: "Server vs Client components" },
      { time: "6:50 PM", title: "Structuring /data modules & Q&A" },
    ],
    speakers: [
      { name: "Rishon Thomas Joby", role: "Competitive Programming Lead, GDG RVCE" },
    ],
    registrationUrl: "#",
    recap: "First- and second-year students found the clear split between server and client files especially helpful for starter projects. Several attendees stayed back after 7:15 PM to troubleshoot their own App Router folders. Notes from the talk remain pinned in our beginner guide.",
  },
  {
    slug: "freshers-welcome-meetup-aug",
    title: "Freshers Tech Welcome & Lightning Meetup",
    type: "Meetup",
    date: "2026-08-08",
    startTime: "10:30 AM",
    endTime: "12:30 PM",
    mode: "In person",
    venue: "IEM Auditorium, RVCE",
    shortDescription:
      "Semester kickoff meetup introducing GDG RVCE tracks, student projects, and upcoming workshops.",
    description: [
      "Our welcome meetup brought incoming first-year students and senior builders into the same room for short five-minute demos and open conversations.",
      "There were no heavy slide decks—just real projects built by RVCE students, Q&A booths for each track, and plans for the semester ahead.",
    ],
    agenda: [
      { time: "10:30 AM", title: "Welcome & what GDG RVCE is all about" },
      { time: "11:00 AM", title: "Five student project lightning demos" },
      { time: "11:45 AM", title: "Track tables: Web, Cloud, Android & Design" },
    ],
    speakers: [
      { name: "Aparna S Jagadeesan", role: "Research Lead, GDG RVCE" },
      { name: "Chaitali Jain", role: "Events Lead, GDG RVCE" },
    ],
    registrationUrl: "#",
    recap: "More than ninety students dropped by the IEM Auditorium to chat with track leads and test campus demos firsthand. Freshers signed up across Web, Android, Cloud, and Design study circles. The morning wrapped up with an impromptu group whiteboard session on semester ideas.",
  },
];
