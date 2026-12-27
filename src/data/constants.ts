// order = keycap layout, 6 per row
export enum SkillNames {
  HTML = "html",
  CSS = "css",
  JS = "js",
  TS = "ts",
  PYTHON = "python",
  REACT = "react",
  TAILWIND = "tailwind",
  VITE = "vite",
  GSAP = "gsap",
  FRAMER_MOTION = "framermotion",
  LENIS = "lenis",
  ELECTRON = "electron",
  CAPACITOR = "capacitor",
  FIREBASE = "firebase",
  SQLITE = "sqlite",
  FLASK = "flask",
  OPENCV = "opencv",
  KOTLIN = "kotlin",
}

export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  /** Optional local artwork for the 3D key; falls back to icon. */
  keyboardIcon?: string;
  /** Plastic color of the 3D keycap; independent of the HTML brand accent. */
  keyboardColor?: string;
  /** Browser KeyboardEvent.code, e.g. KeyJ. Defaults to the displayed key order. */
  shortcut?: string;
};

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.HTML]: {
    id: 1,
    name: "html",
    label: "HTML",
    shortDescription: "Semantic markup and structure for web pages and apps.",
    color: "#e34f26",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    keyboardIcon: "/assets/keyboard/logos/html.svg",
    keyboardColor: "#e34f26",
  },
  [SkillNames.CSS]: {
    id: 2,
    name: "css",
    label: "CSS",
    shortDescription: "Responsive layouts, styling, and visual polish.",
    color: "#663399",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    keyboardIcon: "/assets/keyboard/logos/css.svg",
    keyboardColor: "#663399",
  },
  [SkillNames.JS]: {
    id: 3,
    name: "js",
    label: "JavaScript",
    shortDescription: "Interactive logic for browser and cross-platform apps.",
    color: "#f0db4f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    keyboardIcon: "/assets/keyboard/logos/js.svg",
    keyboardColor: "#ff9408",
  },
  [SkillNames.TS]: {
    id: 4,
    name: "ts",
    label: "TypeScript",
    shortDescription: "Type-safe JavaScript for larger web and desktop projects.",
    color: "#007acc",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    keyboardIcon: "/assets/keyboard/logos/ts.svg",
    keyboardColor: "#008fd5",
  },
  [SkillNames.PYTHON]: {
    id: 5,
    name: "python",
    label: "Python",
    shortDescription: "Backend services, scripting, and computer vision workflows.",
    color: "#3776ab",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    keyboardIcon: "/assets/keyboard/logos/python.svg",
    keyboardColor: "#3776ab",
  },
  [SkillNames.REACT]: {
    id: 6,
    name: "react",
    label: "React",
    shortDescription: "Component-based UIs across web, desktop, and Android.",
    color: "#61dafb",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    keyboardIcon: "/assets/keyboard/logos/react.svg",
    keyboardColor: "#00cce8",
  },
  [SkillNames.TAILWIND]: {
    id: 7,
    name: "tailwind",
    label: "Tailwind CSS",
    shortDescription: "Utility-first styling for fast, consistent interfaces.",
    color: "#38bdf8",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    keyboardIcon: "/assets/keyboard/logos/tailwind.svg",
    keyboardColor: "#00bfd8",
  },
  [SkillNames.VITE]: {
    id: 8,
    name: "vite",
    label: "Vite",
    shortDescription: "Fast frontend bundling and development server.",
    color: "#646cff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg",
    keyboardIcon: "/assets/keyboard/logos/vite.svg",
    keyboardColor: "#646cff",
  },
  [SkillNames.GSAP]: {
    id: 9,
    name: "gsap",
    label: "GSAP",
    shortDescription: "Timeline and scroll-driven web animations.",
    color: "#2f8f3a",
    icon: "https://cdn.simpleicons.org/greensock/88CE02",
    keyboardIcon: "/assets/keyboard/logos/gsap.svg",
    keyboardColor: "#2f8f3a",
  },
  [SkillNames.FRAMER_MOTION]: {
    id: 10,
    name: "framermotion",
    label: "Framer Motion",
    shortDescription: "Declarative React animations and layout transitions.",
    color: "#0055ff",
    icon: "https://cdn.simpleicons.org/framer/0055FF",
    keyboardIcon: "/assets/keyboard/logos/framer.svg",
    keyboardColor: "#0055ff",
  },
  [SkillNames.LENIS]: {
    id: 11,
    name: "lenis",
    label: "Lenis",
    shortDescription: "Smooth scrolling for interactive web pages.",
    color: "#222222",
    icon: "/assets/keyboard/logos/lenis.svg",
    keyboardIcon: "/assets/keyboard/logos/lenis.svg",
    keyboardColor: "#222222",
  },
  [SkillNames.ELECTRON]: {
    id: 12,
    name: "electron",
    label: "Electron",
    shortDescription: "Desktop applications for Windows using web technologies.",
    color: "#2b6f7d",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/electron/electron-original.svg",
    keyboardIcon: "/assets/keyboard/logos/electron.svg",
    keyboardColor: "#2b6f7d",
  },
  [SkillNames.CAPACITOR]: {
    id: 13,
    name: "capacitor",
    label: "Capacitor",
    shortDescription: "Packaging React and Vite web apps for Android.",
    color: "#119eff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/capacitor/capacitor-original.svg",
    keyboardIcon: "/assets/keyboard/logos/capacitor.svg",
    keyboardColor: "#119eff",
  },
  [SkillNames.FIREBASE]: {
    id: 14,
    name: "firebase",
    label: "Firebase",
    shortDescription: "Authentication, database, and hosting for web apps.",
    color: "#e65100",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
    keyboardIcon: "/assets/keyboard/logos/firebase.svg",
    keyboardColor: "#e65100",
  },
  [SkillNames.SQLITE]: {
    id: 15,
    name: "sqlite",
    label: "SQLite",
    shortDescription: "Local relational storage for offline-first apps.",
    color: "#003b57",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg",
    keyboardIcon: "/assets/keyboard/logos/sqlite.svg",
    keyboardColor: "#003b57",
  },
  [SkillNames.FLASK]: {
    id: 16,
    name: "flask",
    label: "Flask",
    shortDescription: "Lightweight Python backend APIs.",
    color: "#3a3d40",
    icon: "https://cdn.simpleicons.org/flask/6B7280",
    keyboardIcon: "/assets/keyboard/logos/flask.svg",
    keyboardColor: "#3a3d40",
  },
  [SkillNames.OPENCV]: {
    id: 17,
    name: "opencv",
    label: "OpenCV",
    shortDescription: "Image processing and computer vision with Python.",
    color: "#5c3ee8",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg",
    keyboardIcon: "/assets/keyboard/logos/opencv.svg",
    keyboardColor: "#5c3ee8",
  },
  [SkillNames.KOTLIN]: {
    id: 18,
    name: "kotlin",
    label: "Kotlin",
    shortDescription: "Native Android app development with Jetpack Compose.",
    color: "#7f52ff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
    keyboardIcon: "/assets/keyboard/logos/kotlin.svg",
    keyboardColor: "#7f52ff",
  },
};

export type JourneyItem = {
  id: number;
  project: string;
  platform: string;
  problem: string;
  skills: SkillNames[];
};

export const JOURNEY: JourneyItem[] = [
  {
    id: 1,
    project: "NEBPrep",
    platform: "Web",
    problem:
      "Helps NEB students practice Physics, Chemistry, Biology, and Computer Science from a self-curated bank of 10,000+ past questions with IOE and CEE MCQ modes, email and Google sign-in, dashboard, bookmarks, streaks, and a study-time log.",
    skills: [
      SkillNames.HTML,
      SkillNames.CSS,
      SkillNames.JS,
      SkillNames.TAILWIND,
      SkillNames.FIREBASE,
    ],
  },
  {
    id: 2,
    project: "Restaurant POS",
    platform: "Windows & Android",
    problem:
      "Provides an offline point of sale for restaurants, cafes, and bakeries in Nepal with dine-in and takeaway, tables, kitchen orders, split billing, cash and manual QR payments, PDF invoices, sales reports, Excel export, cash tracking, and staff roles.",
    skills: [
      SkillNames.REACT,
      SkillNames.TS,
      SkillNames.ELECTRON,
      SkillNames.CAPACITOR,
      SkillNames.SQLITE,
    ],
  },
  {
    id: 3,
    project: "Restaurant POS Landing Page",
    platform: "Web",
    problem:
      "Presents the Restaurant POS desktop and Android app on the web with smooth scrolling, motion, and GitHub API integration.",
    skills: [
      SkillNames.REACT,
      SkillNames.TS,
      SkillNames.VITE,
      SkillNames.TAILWIND,
      SkillNames.FRAMER_MOTION,
      SkillNames.GSAP,
      SkillNames.LENIS,
    ],
  },
  {
    id: 4,
    project: "BimaSathi",
    platform: "Android & Web",
    problem:
      "Keeps an insurance agent's clients and premiums on their own device with a due tracker, WhatsApp follow-ups, premium calculator, targets, backup, Excel export, PIN lock, English and Nepali, BS and AD dates, light and dark themes, and Android reminders.",
    skills: [
      SkillNames.REACT,
      SkillNames.TS,
      SkillNames.VITE,
      SkillNames.CAPACITOR,
    ],
  },
  {
    id: 5,
    project: "VESTRA",
    platform: "Android (Prototype)",
    problem:
      "Offline digital wardrobe and 2D dressing studio for Android using Kotlin, Jetpack Compose, and Room for body model calibration, garment layering, position and size adjustment, undo/redo, and saving/exporting outfits without an account.",
    skills: [SkillNames.KOTLIN],
  },
];

export const themeDisclaimers = {
  light: [
    "Warning: Light mode emits a gazillion lumens of pure radiance!",
    "Caution: Light mode ahead! Please don't try this at home.",
    "Only trained professionals can handle this much brightness. Proceed with sunglasses!",
    "Brace yourself! Light mode is about to make everything shine brighter than your future.",
    "Flipping the switch to light mode... Are you sure your eyes are ready for this?",
  ],
  dark: [
    "Light mode? I thought you went insane... but welcome back to the dark side!",
    "Switching to dark mode... How was life on the bright side?",
    "Dark mode activated! Thanks you from the bottom of my heart, and my eyes too.",
    "Welcome back to the shadows. How was life out there in the light?",
    "Dark mode on! Finally, someone who understands true sophistication.",
  ],
};
