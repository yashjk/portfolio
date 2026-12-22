import { bba, automint, theta, agastya, devicekeygen } from "../assets/images";
import {
	contact,
	css,
	express,
	git,
	github,
	html,
	javascript,
	linkedin,
	mongodb,
	mui,
	nextjs,
	nodejs,
	pricewise,
	react,
	redux,
	sass,
	snapgram,
	tailwindcss,
	apple,
	typescript,
} from "../assets/icons";

export const skills = [
	{
		imageUrl: css,
		name: "CSS",
		type: "Frontend",
	},
	{
		imageUrl: express,
		name: "Express",
		type: "Backend",
	},
	{
		imageUrl: git,
		name: "Git",
		type: "Version Control",
	},
	{
		imageUrl: github,
		name: "GitHub",
		type: "Version Control",
	},
	{
		imageUrl: html,
		name: "HTML",
		type: "Frontend",
	},
	{
		imageUrl: javascript,
		name: "JavaScript",
		type: "Frontend",
	},
	{
		imageUrl: mongodb,
		name: "MongoDB",
		type: "Database",
	},
	{
		imageUrl: mui,
		name: "Material-UI",
		type: "Frontend",
	},
	{
		imageUrl: nextjs,
		name: "Next.js",
		type: "Frontend",
	},
	{
		imageUrl: nodejs,
		name: "Node.js",
		type: "Backend",
	},
	{
		imageUrl: react,
		name: "React",
		type: "Frontend",
	},
	{
		imageUrl: redux,
		name: "Redux",
		type: "State Management",
	},
	{
		imageUrl: sass,
		name: "Sass",
		type: "Frontend",
	},
	{
		imageUrl: tailwindcss,
		name: "Tailwind CSS",
		type: "Frontend",
	},
	{
		imageUrl: typescript,
		name: "TypeScript",
		type: "Frontend",
	}
];

export const experiences = [
	{
		title: "Software Engineer",
		company_name: "BigBinary",
		icon: bba,
		iconBg: "#fbc3bc",
		date: "November 2020 - June 2024",
		points: [
			"Developed React/Next.js healthcare features with Ruby backends for Vineti, including data visualizations and third-party API integrations.",
			"Built learning modules and student analytics for BigBinary Academy; contributed developer documentation and improved Playwright test reliability.",
		],
	},
	{
		title: "Senior Software Engineer",
		company_name: "Automint",
		client: "Product: Icemint, a device-leasing fintech platform",
		icon: automint,
		iconBg: "#ffffff",
		borderColor: "#b7e4c7",
		date: "January 2025 - December 2025",
		points: [
			"Built the Next.js/React/TypeScript frontend and a reusable library of 50+ components, with responsive layouts and Zustand state management.",
			"Developed persistent multi-step checkout, OTP/JWT authentication, eligibility rules, lease calculators and Razorpay payment-status tracking.",
			"Implemented distributed tracing with OpenTelemetry and Grafana Faro, structured Pino logs and sourcemaps for production debugging.",
			"Set up Docker builds, GitHub Actions pipelines and multi-browser Playwright tests for critical user journeys.",
		],
	},
	{
		title: "Senior Software Engineer",
		company_name: "Uplers",
		client: "Client: Theta Software",
		icon: theta,
		iconBg: "#ffffff",
		borderColor: "#a2d2ff",
		date: "December 2025 - June 2026",
		points: [
			"Developed a Dynamics 365-style CRM in Next.js, TypeScript and Zustand, including forecasts, interactive charts and editable data tables.",
			"Built clinical scheduling, billing and reporting features in OpenEMR, connecting PHP/JavaScript interfaces with SQL queries, REST APIs and database migrations.",
			"Implemented saved report filters, appointment workflows, financial summaries and provider settings across the clinical platform.",
			"Created AI coding benchmarks with reference solutions, deterministic checks and LLM-based evaluation in reproducible Docker environments.",
		],
	},
	{
		title: "Member of Technical Staff",
		company_name: "Theta Software",
		icon: theta,
		iconBg: "#ffffff",
		borderColor: "#a2d2ff",
		date: "August 2026 - December 2026",
		points: [
			"Built React/TypeScript run-monitoring interfaces with table and graph views, server-side search and paginated APIs for large task libraries.",
			"Developed Python/FastAPI and PostgreSQL workflow components with immutable inputs, safe worker claims, cancellation and recovery after restarts.",
			"Built a reusable Excel recalculation engine with a TypeScript API/CLI and native Linux/macOS packages, including formula compatibility and workbook-preservation checks.",
			"Developed typed MCP tools and workflow skills for workbook inspection, audit and repair planning, with schema validation and controlled draft edits.",
			"Added synthetic regression suites, spreadsheet correctness checks and Linux validation to strengthen evaluation and release reliability.",
		],
	},
];

export const socialLinks = [
	{
		name: "Contact",
		iconUrl: contact,
		link: "/contact",
	},
	{
		name: "GitHub",
		iconUrl: github,
		link: "https://github.com/yashjk",
	},
	{
		name: "LinkedIn",
		iconUrl: linkedin,
		link: "https://www.linkedin.com/in/yash-joshi-2834491a2/",
	},
];

// External social profiles rendered in the footer. `icon` matches a key in
// Footer's inline monochrome SVG set (keeps the footer cohesively muted rather
// than pulling in the brand-colored .svg assets).
export const socials = [
	{ name: "GitHub", icon: "github", link: "https://github.com/yashjk" },
	{
		name: "LinkedIn",
		icon: "linkedin",
		link: "https://www.linkedin.com/in/yash-joshi-2834491a2/",
	},
	{ name: "X", icon: "x", link: "https://x.com/joshiyash1206" },
	{
		name: "Instagram",
		icon: "instagram",
		link: "https://www.instagram.com/techy_vagabond/",
	},
];

// Posts & articles surfaced on /writing, newest first. `platform` is one of
// "Medium" | "LinkedIn"; an empty array renders a "coming soon" state.
export const writings = [
	{
		title: "The Benchmark Failed Before the Model Did",
		platform: "Medium",
		url: "https://medium.com/@injose.joshi/the-benchmark-failed-before-the-model-did-b0c5b9ec6eff",
		date: "July 2026",
		description:
			"Building LLM coding benchmarks and finding the infrastructure broke first — state contamination, prompt leakage, and ill-posed problems that failed before the model ever did.",
	},
	{
		title: "The Motivation Myth: How Discipline Outperforms Inspiration",
		platform: "Medium",
		url: "https://medium.com/@injose.joshi/kill-motivation-for-success-the-power-of-discipline-over-inspiration-d06e38fce664",
		date: "September 2024",
		description:
			"Why waiting on motivation stalls progress, and how a consistent routine and disciplined schedule become the reliable foundation for getting things done.",
	},
	{
		title: "Integrating Plaid and Dwolla with a Next.js App",
		platform: "Medium",
		url: "https://medium.com/@injose.joshi/integrating-plaid-and-dwolla-with-a-next-js-app-329022a2cd75",
		date: "July 2024",
		description:
			"A practical guide to wiring Plaid and Dwolla into a Next.js app for bank-account linking and fund transfers.",
	},
];

export const projects = [
	{
		iconUrl: devicekeygen,
		theme: "btn-back-black",
		name: "device-unique-keygen",
		description:
			"A zero-dependency browser fingerprinting library, published to npm. Generates a deterministic device ID by combining audio, canvas, WebGL, and baseline browser signals, then hashing them with a compact 53-bit hash — with graceful fallbacks when signals are blocked. Ships ESM/CJS/IIFE builds with TypeScript types.",
		npm: "https://www.npmjs.com/package/device-unique-keygen",
		source_code: "https://github.com/yashjk/device-keygen",
		live_link: "https://device-keygen.yashjoshi.in/",
	},
	{
		iconUrl: agastya,
		theme: "btn-back-blue",
		name: "Agastya Pharma",
		description:
			"Live client website for a pharmaceutical consultancy, built with Next.js (App Router), React, TypeScript, Tailwind CSS, and shadcn/ui — a multi-page marketing site with services, turnkey solutions, industries, a blog with dynamic routes, and a contact form.",
		live_link: "https://www.agastyapharma.com/",
	},
	{
		iconUrl: pricewise,
		theme: "btn-back-red",
		name: "BankEase",
		description:
			"Comprehensive banking application using TypeScript, Next.js, Chart.js, TailwindCSS, shadcn/ui, Appwrite, Plaid, and Dwolla.",
		source_code: "https://github.com/yashjk/bank-ease",
		live_link: "https://bank-ease.vercel.app/",
	},
	{
		iconUrl: apple,
		theme: "btn-back-green",
		name: "Apple website clone",
		description:
			"Developed with React, GSAP, Three.js, and Tailwind CSS, featuring dynamic animations and 3D models.",
		source_code: "https://github.com/yashjk/apple_website",
		live_link: "https://apple-website-gray.vercel.app/",
	},
	{
		iconUrl: snapgram,
		theme: "btn-back-pink",
		name: "SocialSphere",
		description:
			"Social networking platform with dynamic user profiles and rich media posts, built using React, GSAP, Tailwind CSS, React Hook Form, and SolidJS Dropzone.",
		source_code: "https://github.com/yashjk/SocialSphere",
		live_link: "https://social-sphere-lime.vercel.app/",
	}
];
