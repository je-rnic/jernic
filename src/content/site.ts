/**
 * Site chrome: things that belong to the website itself (nav labels, logo text, metadata)
 * Project entries live in content/work/works.ts
 * Case-study stories in content/work/<slug>.mdx.
 */

export const site = {
	name: "Jernic Yeo",
	title: "Jernic Yeo — Product Designer",
	description: "",
	logo: "/favicon.ico",
	nav: [
		{ label: "Work", href: "/#work" },
		{ label: "About", href: "/about" },
		{ label: "Contact", href: "#contact" },
	],
} as const;

export const allWorksPage = {
	title: "All Works",
	intro: "A gallery of projects across product design, project management and frontend development.",
} as const;

export const aboutPage = {
	title: "boy ah, this one how to use ah?",
	paragraphs: [
		"growing up, my parents often thought my studying of 'computing' somehow meant i was a tech genius - from broken wifi connections, an email inbox out of storage, to navigating websites that simply had too much advertisements plastered over it.",
		"somewhere along the way this made me realise that my passion for tech wasn't necessarily driven by how technically impressive something could be - it was when users could skim through a product with ease wanting to come back and use it again.",
		"being a creative from young (see Yeo, 2007) came with its own set of foibles: i've always been kaypoh (intrigued) by the visual touches that guide our environment and culture -> the tactile pavements at our mrt stations that aid our peers with visual impairments, the sloped roofs of our HDB's that keep our heavy rains out, and the trumpet flowers that bloom at Bishan Park during our 'spring' season.",
		"a part of me likes to think that the beauty in design lies in the beauty of our people. and it's why design and tech cannot coexist without first understanding the people needed beneath it. this makes me particularly drawn to products that serve to use AI in a complementary manner, rather than one that overwrites it. it's equally essential that we keep our human touch within the same products we build - you might have seen my handwriting scattered around this page by now.",
		"outside of my day to day rigour, you might find me indulging in my old soul hobbies: putting on jazz, hot oat latte, and people-watching by the window seat. on other days, you might find me breaking it down in a cypher outside bras besah station.",
	],
} as const;

export const heroImage: {
	src: string;
	alt: string;
	width: number;
	height: number;
	loading: string;
} = {
	src: "/images/background.jpg",
	alt: "Background image",
	width: 3024,
	height: 2005,
	loading: "eager"
};
