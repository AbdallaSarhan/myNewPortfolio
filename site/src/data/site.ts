import type { ImageMetadata } from "astro";
import deployx from "../assets/projects/deployx.png";
import quiqpost from "../assets/projects/quiqpost.png";
import platepal from "../assets/projects/platepal.png";
import cibcLogo from "../assets/logos/cibc.svg";
import sunlifeLogo from "../assets/logos/sunlife.png";
import bitspireLogo from "../assets/logos/bitspire.png";

export const links = {
  github: "https://github.com/AbdallaSarhan",
  linkedin: "https://www.linkedin.com/in/abdalla-sarhan-a80330204/",
  calendly: "https://calendly.com/abdallasarhan/30min",
  email: "mailto:abdallasarhan128@gmail.com",
};

export type Job = {
  /** "YYYY-MM" */
  start: string;
  /** "YYYY-MM", inclusive. Leave out for a current role. */
  end?: string;
  company: string;
  role: string;
  summary: string;
  /** Company logo. Without one, a monogram sticker is shown. */
  logo?: ImageMetadata;
  /** Sticker tilt, so they don't all sit perfectly straight */
  tilt: string;
};

/** Source of truth: Abdalla_s_Resume_2026_v2.pdf */
export const work: Job[] = [
  {
    start: "2025-09",
    company: "CIBC",
    role: "Sr. Application Developer, Automation & Analytics",
    summary:
      "I work on AI and automation for Capital Markets: building RAG assistants and AI agents that help teams find answers faster, and data pipelines that take repetitive work off people's plates.",
    logo: cibcLogo,
    tilt: "-4deg",
  },
  {
    start: "2023-05",
    end: "2023-12",
    company: "Sun Life",
    role: "Associate Software Engineer · Associate Infrastructure Solution Architect",
    summary:
      "Worked across security and cloud: a file-upload scanner that stops malicious files before they ever reach the company, plus containerized deployments, a serverless contact centre, and an internal chatbot.",
    logo: sunlifeLogo,
    tilt: "3deg",
  },
  {
    start: "2022-05",
    end: "2022-08",
    company: "Bitspire",
    role: "Software Engineer",
    summary:
      "A startup where I built developer tools that made spinning up cloud infrastructure much simpler, and helped move a messaging service over to Scala.",
    logo: bitspireLogo,
    tilt: "-2deg",
  },
];

/** Shown as a marker on the work timeline */
export const graduation = { label: "grad '25", date: "2025-05" };
/** Where the work timeline ruler begins */
export const timelineStart = "2022-01";

export type Project = {
  slug: string;
  title: string;
  /** The problem that started it, shown as a handwritten note on the card */
  problem?: string;
  blurb: string;
  stack: string[];
  /** retired: crossed out in pen, e.g. an app that's no longer on the App Store */
  stamp: { label: string; tone: "pen" | "rust"; tilt: string; retired?: boolean };
  image?: ImageMetadata;
  imageAlt?: string;
  placeholder?: string; // shown when there's no image yet
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "deployx",
    title: "DeployX",
    problem: "I wanted to know what actually happens when you hit “deploy” on Vercel.",
    blurb:
      "My own mini Vercel. Paste a GitHub repo and get a live URL: it clones, builds a Docker image, pushes to ECR and runs it on ECS Fargate.",
    stack: ["node", "typescript", "redis", "docker", "aws"],
    stamp: { label: "WATCH DEMO", tone: "pen", tilt: "-3deg" },
    image: deployx,
    imageAlt: "DeployX dashboard shown on a laptop",
    links: [
      { label: "demo", href: "/demos/deployx.mp4" },
      { label: "code", href: "https://github.com/AbdallaSarhan/DeployX" },
    ],
  },
  {
    slug: "youtube-summarizer",
    title: "YouTube Summarizer",
    problem: "Too many great channels, not enough hours to watch them all.",
    blurb:
      "Watches YouTube channels, transcribes new uploads with Whisper, and writes summaries using LLMs running locally through Ollama.",
    stack: ["python", "ollama", "argo", "next.js"],
    stamp: { label: "LOCAL LLM", tone: "pen", tilt: "2deg" },
    placeholder: "channel → whisper → ollama → summary",
    links: [],
  },
  {
    slug: "quiqpost",
    title: "Quiqpost",
    problem: "Shipping something small across the country costs a fortune, but someone's probably already headed there.",
    blurb:
      "Peer-to-peer delivery: send things with travelers who are already heading that way. Real-time chat, JWT auth, S3 uploads.",
    stack: ["react native", "node", "mongodb", "aws"],
    stamp: { label: "ON APP STORE", tone: "rust", tilt: "-2deg", retired: true },
    image: quiqpost,
    imageAlt: "Quiqpost app on a phone",
    links: [],
  },
  {
    slug: "platepal",
    title: "PlatePal",
    problem: "The nightly “what should I cook?” debate.",
    blurb: "Swipe through meals, save the ones you like, and cook them step by step.",
    stack: ["swift", "uikit"],
    stamp: { label: "ON APP STORE", tone: "rust", tilt: "3deg", retired: true },
    image: platepal,
    imageAlt: "PlatePal app on a phone",
    links: [{ label: "code", href: "https://github.com/aboudjalal/PlatePal" }],
  },
];

export const archive = [
  { title: "GeoSnap", href: "https://github.com/AbdallaSarhan/geosnap" },
  { title: "CampUnity", href: "https://github.com/AbdallaSarhan/CampUnity" },
  { title: "Socialbook", href: "https://github.com/AbdallaSarhan/SocialBook" },
];
