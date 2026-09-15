export const cv = {
	firstname: 'Guillaume',
	lastname: 'Meigniez',
	intro:
		'Senior Frontend Engineer specializing in accessibility, design systems and data visualization, with 8+ years bridging the gap between design and engineering to deliver inclusive web products.',
	contacts: {
		left: [
			{ label: 'guillaumemeigniez.me', href: 'https://guillaumemeigniez.me/' },
			{
				label: 'guillaume.meigniez@proton.me',
				href: 'mailto:guillaume.meigniez@proton.me'
			},
			{
				label: 'linkedin.com/in/guillaume-meigniez',
				href: 'https://www.linkedin.com/in/guillaume-meigniez/'
			}
		],
		right: [
			{ label: '+33 6 75 05 77 78' },
			{ label: 'github.com/GuillaumeMMM', href: 'https://github.com/GuillaumeMMM' }
		]
	},
	skills: {
		title: 'Skills & Technologies',
		skills: [
			{
				name: 'Web Accessibility',
				technos: ['WCAG', 'ARIA', 'RGAA', 'Accessibility testing (manual & automated)']
			},
			{
				name: 'Design Systems',
				technos: ['Design Tokens', 'Storybook', 'Style Dictionary', 'Figma Variables', 'Zeroheight']
			},
			{
				name: 'Frontend',
				technos: [
					'HTML',
					'CSS',
					'JavaScript',
					'TypeScript',
					'React',
					'Angular',
					'Svelte',
					'D3.js',
					'Web Components'
				]
			},
			{
				name: 'Tooling & Testing',
				technos: ['Git', 'CI/CD', 'Cypress', 'Axe', 'Jest']
			}
		]
	},
	work: {
		title: 'Work Experience',
		experiences: [
			{
				company: 'pass Culture',
				role: 'Senior Frontend Developer: Accessibility & Design System',
				location: 'Paris, France',
				dates: 'Jul. 2023 - Nov. 2025',
				points: [
					'Architected and launched an accessible-first Design System (<a class="link" href="https://github.com/pass-culture/design-system">tokens system</a> and <a class="link"href="https://pass-culture.github.io/pass-culture-main/?path=/docs/design-system-textinput--documentation">component library</a>) used by 20 developers and 8 designers across 7 teams, 2 products and multiple platforms (React & React Native).',
					'Took charge of previous accessibility (a11y) audits results, and went from a legacy app with 40% RGAA (French WCAG 2.1 AA) compliance, to +70% in one year.',
					'Set up automated accessibility testing (unit, E2E), preventing accessibility technical and visual regressions.',
					'Co-organized product-wide accessibility workshops to familiarize with a11y tools such as screen readers, Lighthouse and manual auditing.'
				]
			},
			{
				company: 'Manadge',
				role: 'Frontend Software Engineer',
				location: 'Paris, France',
				dates: 'Oct. 2019 - Jun. 2023',
				points: [
					'Led the frontend from first employee to acquisition by iHeartMedia, building the core SaaS platform and backoffice from scratch, and mentoring another developer.',
					'Developed and designed reusable styles and a component library to standardize the company web apps.'
				]
			},
			{
				company: 'Selected Freelance Projects',
				role: 'Senior Frontend Engineer',
				location: 'Remote',
				dates: '2018 - present',
				points: [
					'Created interactive world maps for investigative journalism outlets (<a class="link" href="https://fs-pegasus-one-year.netlify.app/">Forbidden</a> <a class="link" href="https://forbiddenstories.org/fr/gauri-lankesh-ere-fausses-informations/">Stories</a>, <a class="link" href="https://www.publiceye.ch/en/topics/pesticides/weltkarte/">Public Eye & Unearthed Greenpeace UK</a>).',
					'Built web apps, and interactive data visualizations (elections sentiment evaluation system at Neuftek in Taiwan, data visualization dashboards at Manadge, etc.).',
					'Participated in open source development of <a class="link" href="https://github.com/cmudig/data-navigator">data-navigator</a>, a JS a11y layer that makes web dataviz components navigable.'
				]
			},
			{
				company: 'IBM France',
				role: 'Frontend Technical consultant: Analytics & IoT',
				location: 'Paris, France',
				dates: 'Feb. 2017 - Jan. 2019',
				points: [
					"Helped build web apps to improve Cognac aging processes at Hennessy (LVMH), and visualized data to optimize L'Oréal's line operations."
				]
			}
		]
	},
	education: {
		title: 'Education',
		educations: [
			{
				name: 'Master’s degree in computer science & telecommunications',
				dates: '2014 - 2017',
				institute: 'Télécom SudParis',
				location: 'Paris, France'
			},
			{
				name: 'Maths & physics preparatory classes for the grandes écoles',
				dates: '2012 - 2014',
				institute: 'Lycée Chaptal',
				location: 'Paris, France'
			},
			{
				name: 'Baccalauréat in Sciences (British A-Level)',
				dates: '2009 - 2012',
				institute: 'Lycée Saint-Paul',
				location: 'Vannes, France'
			}
		]
	}
} as const;
