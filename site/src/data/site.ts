import type { ImageMetadata } from "astro";
import deployx from "../assets/projects/deployx.png";
import quiqpost from "../assets/projects/quiqpost.png";
import geosnap from "../assets/projects/geosnap.png";
import campunity from "../assets/projects/campunity.png";
import platepal from "../assets/projects/platepal.png";
import platepalV2 from "../assets/projects/platepal-v2.png";
import reviewInsights from "../assets/projects/review-insights.png";
import earn from "../assets/projects/earn.png";
import earnPlan from "../assets/projects/earn-plan.png";
import earnRewards from "../assets/projects/earn-rewards.png";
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
  /** What it is, in a couple of words, shown next to the title ("habit app") */
  kind?: string;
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
  /** Short "under the hood" notes, hidden behind a toggle on the card */
  details?: string[];
  /** Full-width card. With `gallery`, shows several screens side by side instead of `image`. */
  wide?: boolean;
  gallery?: { src: ImageMetadata; alt: string }[];
  /**
   * Versions of the same idea, oldest first. When set, the card is drawn as a
   * full-width "revision" page: earlier versions crossed out, the latest one in front.
   */
  revisions?: Revision[];
};

export type Revision = {
  version: string; // "v1"
  when: string; // "2025"
  summary: string;
  /** Short "under the hood" bullets */
  details?: string[];
  /** Handwritten "why I rebuilt it", shown on the arrow leading into this version */
  why?: string;
  credit?: string; // "built with a friend"
  retired?: boolean;
  stack: string[];
  image?: ImageMetadata;
  imageAlt?: string;
  placeholder?: string;
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "earn",
    title: "Earn",
    kind: "habit app",
    problem: "I got shown an ad for a habit app I liked, but it was paid. So I built my own.",
    blurb:
      "A 70-day reset that turns your goals into daily missions. Finish tasks to earn coins, spend them on rewards you pick, and watch step counts and timers update live on your lock screen.",
    stack: ["react native", "typescript", "supabase", "healthkit"],
    stamp: { label: "LATEST", tone: "pen", tilt: "3deg" },
    wide: true,
    gallery: [
      { src: earnPlan, alt: "Earn plan screen built from onboarding answers" },
      { src: earn, alt: "Earn home screen showing the day's missions" },
      { src: earnRewards, alt: "Earn rewards screen where coins are spent" },
    ],
    details: [
      "Plans come from rules, not a fixed script: each task has a weekly rhythm and a progression that only goes up, shaped by your onboarding answers.",
      "Timers and a reading stopwatch run as Live Activities on the lock screen, and step goals sync from HealthKit.",
      "Progress backs up to Supabase a few seconds after each change, so switching phones doesn't lose anything.",
    ],
    links: [],
  },
  {
    slug: "app-review-insights",
    title: "App Review Insights",
    problem: "Star ratings tell you people are unhappy, not why.",
    blurb:
      "Uses a local LLM to sort thousands of Play Store reviews into bugs, pricing complaints and feature requests, then checks it against reviews I labelled by hand to see how far to trust it.",
    stack: ["python", "ollama", "pandas", "jupyter"],
    stamp: { label: "BENCHMARKED", tone: "pen", tilt: "-2deg" },
    image: reviewInsights,
    imageAlt: "Bar chart of what 1–2 star reviews are about for three habit apps",
    details: [
      "Benchmarked against 200 reviews I labelled blind, plus a second annotator, so the accuracy number actually means something.",
      "Caught a common preprocessing bug: removing stopwords deletes “not” and “no”, which turned complaints into praise for the sentiment models.",
      "Runs entirely on a laptop with qwen3 through Ollama, so there are no API costs.",
    ],
    links: [
      { label: "write-up", href: "https://github.com/AbdallaSarhan/app-review-insights/blob/main/notebooks/analysis.ipynb" },
      { label: "code", href: "https://github.com/AbdallaSarhan/app-review-insights" },
    ],
  },
  {
    slug: "deployx",
    title: "DeployX",
    kind: "deploy platform",
    problem: "I wanted to know what actually happens when you hit “deploy” on Vercel.",
    blurb:
      "My own mini Vercel. Paste a GitHub repo and get a live URL: it clones, builds a Docker image, pushes to ECR and runs it on ECS Fargate.",
    stack: ["node", "typescript", "redis", "docker", "aws"],
    stamp: { label: "WATCH DEMO", tone: "pen", tilt: "-3deg" },
    image: deployx,
    imageAlt: "DeployX dashboard shown on a laptop",
    details: [
      "Upload and deploy are separate services connected by a Redis queue, so slow Docker builds never block new uploads and can scale on their own.",
      "Each deploy clones the repo to S3, builds and pushes an image to ECR, then starts a Fargate task with a public IP.",
    ],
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
    slug: "platepal",
    title: "PlatePal",
    kind: "meal planner",
    problem: "The nightly “what should I cook?” debate.",
    blurb: "",
    stack: [],
    stamp: { label: "REBUILT", tone: "pen", tilt: "-3deg" },
    links: [],
    revisions: [
      {
        version: "v1",
        when: "2025",
        summary: "Swipe through meals like a dating app, match with what you're craving, and cook it step by step.",
        credit: "built with a friend",
        retired: true,
        stack: ["swiftui", "themealdb", "admob"],
        image: platepal,
        imageAlt: "PlatePal v1 app on a phone",
        links: [{ label: "v1 code", href: "https://github.com/aboudjalal/PlatePal" }],
      },
      {
        version: "v2",
        when: "2026",
        why: "picking dinner was easy. sticking to a plan wasn't.",
        summary:
          "Rebuilt on my own as a meal planner: a daily plan built around your goals, recipes to cook from, and weekly check-ins.",
        details: [
          "A recipe engine that pulls raw recipes and has Claude rewrite the steps, parse the ingredients and estimate macros before loading them into Supabase.",
          "Recipes too low on protein get AI-suggested tweaks, which I review before they go in.",
          "An admin dashboard for the recipe database, from AI-generated food photos to each recipe's protein density.",
        ],
        stack: ["react native", "supabase", "claude api", "higgsfield mcp"],
        image: platepalV2,
        imageAlt: "PlatePal v2 daily plan screen",
        links: [],
      },
    ],
  },
];

/** Earlier apps that have since been shelved, shown on their own shelf under the main projects */
export const retiredProjects: Project[] = [
  {
    slug: "quiqpost",
    title: "Quiqpost",
    kind: "peer-to-peer delivery",
    problem: "Shipping something small across the country costs a fortune, but someone's probably already headed there.",
    blurb:
      "Send things with travelers who are already heading that way, and chat in real time to sort out the handoff.",
    stack: ["react native", "node", "mongodb", "aws"],
    stamp: { label: "ON APP STORE", tone: "rust", tilt: "-2deg", retired: true },
    image: quiqpost,
    imageAlt: "Quiqpost app on a phone",
    details: [
      "Custom JWT auth, and real-time chat over WebSockets with push notifications through OneSignal.",
      "Address autocomplete from Google Maps, and photo uploads straight to S3 with pre-signed URLs.",
      "The backend ran in Docker on EC2.",
    ],
    links: [],
  },
  {
    slug: "geosnap",
    title: "GeoSnap",
    kind: "photo map",
    problem: "Memories are tied to places, but camera rolls sort them by date.",
    blurb:
      "Share and explore photos on a map, pinned to the places they were taken.",
    stack: ["react native", "node", "mongodb", "mapbox", "aws"],
    stamp: { label: "2024", tone: "rust", tilt: "3deg" },
    image: geosnap,
    imageAlt: "GeoSnap map with photo pins on a phone",
    details: [
      "Photo pins cluster as you zoom, using the Mapbox SDK.",
      "The Node server hands out pre-signed URLs, so photos upload straight from the phone to S3.",
      "Places are tagged with LocationIQ autocomplete.",
    ],
    links: [{ label: "code", href: "https://github.com/AbdallaSarhan/geosnap" }],
  },
  {
    slug: "campunity",
    title: "CampUnity",
    kind: "campus marketplace",
    problem: "Half the campus is selling what the other half is about to buy new.",
    blurb: "Students buy, sell and offer services to each other, with real-time listings and photo uploads.",
    stack: ["react native", "firebase"],
    stamp: { label: "2022", tone: "rust", tilt: "-3deg" },
    image: campunity,
    imageAlt: "CampUnity marketplace app on a phone",
    links: [{ label: "code", href: "https://github.com/AbdallaSarhan/CampUnity" }],
  },
];

/** One-line "older work" list. No href = nothing left to link to. */
export const archive: { title: string; href?: string; retired?: boolean }[] = [
  { title: "Socialbook", href: "https://github.com/AbdallaSarhan/SocialBook" },
];
