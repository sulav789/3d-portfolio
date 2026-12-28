import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => {
  if (!live && !repo) return null;

  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_blank"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Visit Website
            <ArrowUpRight className="ml-2 w-4 h-4" />
          </Button>
        </Link>
      )}
      {repo && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_blank"
          href={repo}
        >
          <Button variant={"outline"} size={"sm"}>
            View Code
            <ArrowUpRight className="ml-2 w-4 h-4" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const brand = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});

const textMark = (title: string, short: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <span className="text-[11px] font-bold">{short}</span>,
});

const PROJECT_SKILLS = {
  html: textMark("HTML", "HTML"),
  css: textMark("CSS", "CSS"),
  js: brand("JavaScript", "javascript-mono.svg"),
  ts: brand("TypeScript", "typescript-mono.svg"),
  react19: brand("React 19", "react-mono.svg"),
  tailwind: brand("Tailwind CSS", "tailwind-css-mono.svg"),
  tailwind4: brand("Tailwind CSS v4", "tailwind-css-mono.svg"),
  vite: brand("Vite", "vite-mono.svg"),
  motion: brand("Framer Motion", "motion.svg"),
  gsap: brand("GSAP", "gsap-mono.svg"),
  lenis: textMark("Lenis", "Ln"),
  githubApi: textMark("GitHub API", "GH"),
  electron: brand("Electron", "electron-mono.svg"),
  capacitor: textMark("Capacitor", "Cap"),
  firebase: brand("Firebase", "firebase-mono.svg"),
  sqlite: brand("SQLite", "sqlite-mono.svg"),
  kotlin: textMark("Kotlin", "Kt"),
  jetpackCompose: textMark("Jetpack Compose", "JC"),
  room: textMark("Room", "Rm"),
};

export type Project = {
  id: string;
  category: string;
  title: string;
  summary: string;
  src?: string;
  bg: string;
  flagship?: boolean;
  live?: string;
  github?: string;
  skills: {
    frontend: Skill[];
    backend: Skill[];
  };
  content: React.ReactNode;
};

const projects: Project[] = [
  {
    id: "nebprep",
    category: "Flagship · Web App",
    title: "NEBPrep",
    src: "/assets/projects-screenshots/nebprep.jpg",
    bg: "/assets/backgrounds/nebprep.jpg",
    live: "https://nebprep.vercel.app/",
    flagship: true,
    summary:
      "Exam question generator for NEB students with a self-curated bank of 10,000+ past questions.",
    skills: {
      frontend: [
        PROJECT_SKILLS.html,
        PROJECT_SKILLS.css,
        PROJECT_SKILLS.js,
        PROJECT_SKILLS.tailwind,
      ],
      backend: [PROJECT_SKILLS.firebase],
    },
    content: (
      <div>
        <TypographyP className="font-mono text-base leading-relaxed">
          Exam question generator for NEB students with a self-curated bank of
          10,000+ past questions.
        </TypographyP>
        <ProjectsLinks live="https://nebprep.vercel.app/" />
        <TypographyH3 className="my-4 mt-8">Features</TypographyH3>
        <ul className="list-disc ml-6 space-y-2 font-mono text-sm text-muted-foreground">
          <li>Physics, Chemistry, Biology, and Computer Science.</li>
          <li>IOE and CEE MCQ modes.</li>
          <li>
            Email and Google sign-in, dashboard, bookmarks, streaks, and
            study-time log.
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: "restaurant-pos",
    category: "Windows & Android",
    title: "Restaurant POS",
    src: "/assets/projects-screenshots/restaurant-pos.png",
    bg: "/assets/backgrounds/restaurant-pos.jpg",
    summary:
      "Offline point of sale for restaurants, cafes and bakeries in Nepal.",
    github: "https://github.com/sulav789/Restaurant-POS-and-Management-System",
    skills: {
      frontend: [
        PROJECT_SKILLS.react19,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.electron,
        PROJECT_SKILLS.capacitor,
      ],
      backend: [PROJECT_SKILLS.sqlite],
    },
    content: (
      <div>
        <TypographyP className="font-mono text-base leading-relaxed">
          Offline point of sale for restaurants, cafes and bakeries in Nepal.
          Windows and Android keep separate local databases (no sync).
        </TypographyP>
        <ProjectsLinks
          repo="https://github.com/sulav789/Restaurant-POS-and-Management-System"
        />
        <TypographyH3 className="my-4 mt-8">Features</TypographyH3>
        <ul className="list-disc ml-6 space-y-2 font-mono text-sm text-muted-foreground">
          <li>
            Dine-in and takeaway, tables, kitchen orders, and split billing.
          </li>
          <li>
            Cash and QR payments (Fonepay, eSewa, Khalti, confirmed manually by
            staff).
          </li>
          <li>
            PDF invoices, sales reports, Excel export, cash tracking, and staff
            roles.
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: "restaurant-pos-web",
    category: "Product Website",
    title: "Restaurant POS Landing Page",
    src: "/assets/projects-screenshots/restopos-landing.jpg",
    bg: "/assets/backgrounds/restopos-landing.jpg",
    summary: "Product website for the POS app.",
    live: "https://restoposweb.vercel.app/",
    github: "https://github.com/sulav789/restoposweb",
    skills: {
      frontend: [
        PROJECT_SKILLS.react19,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.vite,
        PROJECT_SKILLS.tailwind4,
        PROJECT_SKILLS.motion,
        PROJECT_SKILLS.gsap,
        PROJECT_SKILLS.lenis,
      ],
      backend: [PROJECT_SKILLS.githubApi],
    },
    content: (
      <div>
        <TypographyP className="font-mono text-base leading-relaxed">
          Product website for the POS app, built with React 19, TypeScript,
          Vite, Tailwind CSS v4, Framer Motion, GSAP, Lenis, and the GitHub
          API.
        </TypographyP>
        <ProjectsLinks
          live="https://restoposweb.vercel.app/"
          repo="https://github.com/sulav789/restoposweb"
        />
      </div>
    ),
  },
  {
    id: "bimasathi",
    category: "Android & Web",
    title: "BimaSathi",
    src: "/assets/projects-screenshots/bimasathi.jpg",
    bg: "/assets/backgrounds/bimasathi.jpg",
    summary:
      "Keeps an insurance agent's clients and premiums on their own device.",
    live: "https://bimaasathi.vercel.app/",
    github: "https://github.com/sulav789/BimaSaathi",
    skills: {
      frontend: [
        PROJECT_SKILLS.react19,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.vite,
        PROJECT_SKILLS.capacitor,
      ],
      backend: [],
    },
    content: (
      <div>
        <TypographyP className="font-mono text-base leading-relaxed">
          Keeps an insurance agent&apos;s clients and premiums on their own
          device.
        </TypographyP>
        <ProjectsLinks
          live="https://bimaasathi.vercel.app/"
          repo="https://github.com/sulav789/BimaSaathi"
        />
        <TypographyH3 className="my-4 mt-8">Features</TypographyH3>
        <ul className="list-disc ml-6 space-y-2 font-mono text-sm text-muted-foreground">
          <li>
            Due tracker, WhatsApp follow-ups, premium calculator, and targets.
          </li>
          <li>
            Backup, Excel export, PIN lock, and Android reminders.
          </li>
          <li>
            English and Nepali, BS and AD dates, and light and dark themes.
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: "vestra",
    category: "Android Prototype",
    title: "VESTRA",
    bg: "/assets/backgrounds/vestra.jpg",
    summary: "Offline digital wardrobe and 2D dressing studio for Android.",
    github:
      "https://github.com/sulav789/VESTRA-Your-Wardrobe.-Your-World-Prototype-",
    skills: {
      frontend: [PROJECT_SKILLS.kotlin, PROJECT_SKILLS.jetpackCompose],
      backend: [PROJECT_SKILLS.room],
    },
    content: (
      <div>
        <TypographyP className="font-mono text-base leading-relaxed">
          Offline digital wardrobe and 2D dressing studio for Android. No
          account needed.
        </TypographyP>
        <ProjectsLinks repo="https://github.com/sulav789/VESTRA-Your-Wardrobe.-Your-World-Prototype-" />
        <TypographyH3 className="my-4 mt-8">Features</TypographyH3>
        <ul className="list-disc ml-6 space-y-2 font-mono text-sm text-muted-foreground">
          <li>
            Body model calibration, layering garments, and adjusting position
            and size.
          </li>
          <li>
            Undo/redo and saving and exporting outfits.
          </li>
        </ul>
      </div>
    ),
  },
];

export default projects;
