export const cv = {
	"firstname": "Guillaume",
	"lastname": "Meigniez",
	"intro": "Senior Frontend Engineer specializing in accessibility, design systems and data visualization, with 8+ years bridging the gap between design and engineering to deliver inclusive web products.",
	"contacts": {
		"left": [
			{ "label": "guillaumemeigniez.me", "href": "https://guillaumemeigniez.me/" },
			{
				"label": "guillaume.meigniez@proton.me",
				"href": "mailto:guillaume.meigniez@proton.me"
			}
		],
		"right": [
			{ "label": "+33 6 75 05 77 78" },
			{ "label": "github.com/GuillaumeMMM", "href": "https://github.com/GuillaumeMMM" }
		]
	},
	"skills": {
		"title": "Skills & Technologies",
		"skills": [
			{"name": "Web Accessibility", "technos": ["WCAG", "ARIA", "RGAA (French WCAG 2.1 AA)", "Accessibility testing"]},
			{"name": "Design Systems", "technos": ["Design Tokens", "Storybook", "Style Dictionary", "Figma Variables", "Zeroheight"]},
			{"name": "Frontend & Dataviz", "technos": ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Angular", "Svelte", "D3.js"]},
			{"name": "Tooling & Testing", "technos": ["Git", "CI/CD", "Node.js", "Cypress", "Jasmine", "Jest"]},
		]
	},
	"work": {
		"title": "Work Experience",
		"experiences": [
			{
				"company": "pass Culture",
				"role": "Senior Frontend Developer: Accessibility & Design System",
				"location": "Paris, France",
				"dates": "Jul. 2023 - Nov. 2025",
				"points": [
					"Took charge of previous accessibility (a11y) audits results, and went from a legacy app with 40% RGAA (French WCAG 2.1 AA) compliance, to +70% in one year.",
					"Implemented automated accessibility testing (unit and E2E), preventing accessibility regression on all critical user journeys.",
					"Co-organized product-wide accessibility workshops to familiarize with a11y tools such as screen readers, Lighthouse and manual auditing.",
					"Architected and launched an accessible-first Design System (tokens system and component library) used by 20 developers and 8 designers across 2 products and multiple platforms (React & React Native).",
				]
			},
			{
				"company": "Manadge",
				"role": "Frontend Software Engineer",
				"location": "Paris, France",
				"dates": "Oct. 2019 - Jun. 2023",
				"points": [
					"Led the frontend from first employee to acquisition by iHeartMedia, building the core SaaS and backoffice from scratch, and mentoring another developer.",
					"Developed and designed reusable styles and a component library to standardize the company web apps."
				]
			},
			{
				"company": "Freelance",
				"role": "Senior Frontend Engineer",
				"location": "Remote",
				"dates": "2018 - present",
				"points": [
					"Created interactive world maps for investigative journalism outlets (Forbidden Stories, Public Eye & Unearthed Greenpeace UK)",
					"Built web apps, and interactive data visualizations (elections sentiment evaluation system at Neuftek in Taiwan, data visualization dashboards at Manadge, etc.)"
				]
			},
			{
				"company": "IBM France",
				"role": "Frontend Technical consultant: Analytics & IoT",
				"location": "Paris, France",
				"dates": "Feb. 2017 - Jan. 2019",
				"points": [
					"Helped build web apps to improve Cognac aging processes at Hennessy (LVMH), and visualized data to optimize L'Oréal's line operations.",
				]
			}
		]
	},
	"education": {
		"title": "Education",
		"educations": [
			{
				"name": "Master’s degree in telecommunications & networks",
				"dates": "2014 - 2017",
				"institute": "Télécom SudParis",
				"location": "Paris, France"
			},
			{
				"name": "Maths & physics preparatory classes for the grandes écoles",
				"dates": "2012 - 2014",
				"institute": "Lycée Chaptal",
				"location": "Paris, France"
			},
			{
				"name": "Baccalauréat in Sciences (British A-Level)",
				"dates": "2009 - 2012",
				"institute": "Lycée Saint-Paul",
				"location": "Vannes, France"
			}
		]
	}
} as const;
