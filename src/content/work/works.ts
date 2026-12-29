/**
 * Work registry: one entry per project. This is the ONLY place that lists
 * projects. The home page, the all works page, the individual work page and the
 * "next project" link all read from here.
 *
 * The story itself lives in `<slug>.mdx` next to this file.
 *
 * To add a project:
 *   1. add an entry below
 *   2. create `<slug>.mdx` using the shared layout and content blocks
 *   3. (optional) add the slug to `featuredSlugs` to show it on the home page
 */

import type { ImageAsset } from "../types";

/** "YYYY-MM". Used for sorting and for the "Nov – Dec 2023" display. */
export type YearMonth = `${number}-${number}`;
export type Accent = {
	light: `#${string}`;
	dark: `#${string}`;
};

export type Work = {
	/** URL segment and MDX filename: /work/<slug> <-> content/work/<slug>.mdx */
	slug: string;
	/** Optional path to the story when it is nested under a project folder. */
	storyPath?: string;
	title: string;
	/** One or two sentences. Shown in the lists and under the case-study title. */
	summary: string;
	/** What I actually did on this project. Be exact; see ownership rules. */
	roles: readonly string[];
	/** Display context, such as Live, Concept or Final Year Group Project. */
	categoryLabel?: string;
	start: YearMonth;
	/** Omit for a single-month project. "present" for ongoing work. */
	end?: YearMonth | "present";
	/** Optional cover shown in the case-study header. No width/height needed. */
	cover?: ImageAsset;
	/** Optional preview shown on work-list rows. */
	overview?: ImageAsset;
	/** Optional project metric metadata; presentation belongs to the case study. */
	stat?: { label: string; value: string };
	/** Light and dark accent colours used by the case-study editorial styling. */
	accent?: Accent;
};

export const works: readonly Work[] = [
	{
		slug: "project-c-accenture",
		title: "project-a*",
		summary:
			"Bringing parallel reference checks into an existing HR platform.",
		roles: ["Product Analyst | Accenture"],
		accent: {
			light: "#59376f",
			dark: "#ab58db",
		},
		start: "2026-08",
		end:"present",
		overview: {
			src: "/images/work/project-c-accenture/Hero.png",
			alt: "Enterprise HR platform ecosystem diagram",
		},
		cover: {
			src: "/images/work/project-c-accenture/Hero.png",
			alt: "Enterprise HR platform ecosystem diagram",
		},
		categoryLabel: "Live",
		stat: {
			label: "Wider platform estimate",
			value: "~2,270 monthly users",
		},
	},
	{
		slug: "checkmate",
		title: "CheckMate",
		summary:
			"Helping readers assess news articles through a Telegram bot, Chrome extension and web app. Emerged 1st for Dell Cloud Native Experience Award 2025.",
		roles: ["Product Design Lead", "Frontend Software Engineer"],
		categoryLabel: "Final Year Group Project",
		accent: {
			light: "#1E5EDD",
			dark: "#3079FC",
		},
		start: "2024-07",
		end: "2025-06",
		overview: {
			src: "/images/work/checkmate/hero.png",
			alt: "CheckMate news article and AI analysis interface",
		},
		cover: {
			src: "/images/work/checkmate/hero.png",
			alt: "CheckMate web analysis with the article alongside its summary and fact checks.",
		},
	},
	/* {
		slug: "project-m-accenture",
		title: "project-m*",
		summary:
			"Optimising the User Experience for Search Feature Enhancements on a low-code REMS within the Public Sector",
		roles: ["Software Engineer Intern | Accenture"],
		start: "2024-05",
		end: "2024-08",
	}, */
	{
		slug: "barbequeue-google-ux-certificate",
		storyPath:
			"barbequeue-google-ux-certificate/barbequeue-google-ux-certificate",
		title: "BarbeQueue",
		summary:
			"A solo mobile prototype for finding BBQ restaurants, building an order and checking out.",
		roles: ["Solo Designer | Google UX Design Certification"],
		categoryLabel: "Concept",
		accent: {
			light: "#ed795d",
			dark: "#FF947C",
		},
		start: "2023-05",
		end: "2023-08",
		overview: { src: "/images/work/barbequeue-google-ux-certificate/assets/Hero.png", alt: "BarbeQueue application concept" },
		cover: { src: "/images/work/barbequeue-google-ux-certificate/assets/Hero.png", alt: "BarbeQueue application concept" },
	},
	/* Unpublished. Uncomment this entry to restore the case study and navigation.
	{
		slug: "food-for-good",
		title: "Food for Good",
		summary:
			"A High Fidelity Figma Mockup aimed at improving the food donation user experience to be more accessible and transparent.",
		roles: ["UX Design Lead"],
		categoryLabel: "High Fidelity Mobile Prototype",
		accent: {
			light: "#3e7135",
			dark: "#ADDC81",
		},
		start: "2023-08",
		end: "2023-11",
		overview: { src: "/images/work/food-for-good/Hero2.png", alt: "Food For Good Hero Image" },
		cover: { src: "/images/work/food-for-good/Hero.png", alt: "Food For Good Hero Image" },
	},
	*/
];

/** Slugs shown in "Selected work" on the home page, in this order. */
export const featuredSlugs: readonly string[] = [
	"checkmate",
	"project-c-accenture",
	"barbequeue-google-ux-certificate",
];
