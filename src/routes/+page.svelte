<script lang="ts">
	import { cv } from '$lib/assets/cv';

	function downloadPDF() {
		const content = document.getElementById('page')!.outerHTML;
		const original = document.body.innerHTML;

		document.body.innerHTML = content;
		window.print();
		document.body.innerHTML = original;
		window.location.reload();
	}
</script>

<div class="container">
	<button type="button" class="download" onclick={downloadPDF}>Download PDF</button>
	<div class="page" id="page">
		<div class="page-content">
			<div class="header">
				<div class="name">
					<h1 class="mdf-title2 title">
						{cv.firstname} <span class="lastname">{cv.lastname}</span>
					</h1>
				</div>
				<div class="contacts">
					<ul class="left">
						{#each cv.contacts.left as contact}
							<li>
								{#if contact.href}
									<a href={contact.href}>{contact.label}</a>
								{:else}
									{contact.label}
								{/if}
							</li>
						{/each}
					</ul>
					<ul class="right">
						{#each cv.contacts.right as contact}
							<li>
								{#if contact.href}
									<a href={contact.href}>{contact.label}</a>
								{:else}
									{contact.label}
								{/if}
							</li>
						{/each}
					</ul>
				</div>
			</div>
			<p class="intro">{cv.intro}</p>
			<div class="skills">
				<h2 class="skills-title mdf-title3">{cv.skills.title}</h2>
				<div>
					{#each cv.skills.skills as skill, index}
						<div>
							<span class="skill-name">{skill.name}</span>: {skill.technos.join(', ')}
						</div>
					{/each}
				</div>
			</div>
			<div class="work">
				<h2 class="work-title mdf-title3">{cv.work.title}</h2>
				<ul class="work-experiences">
					{#each cv.work.experiences as experience}
						<li class="work-experience">
							<h3 class="work-experience-title">
								{experience.company} – <span class="mdf-emphasis">{experience.role}</span>
								({experience.location})
							</h3>
							<div class="work-timeline">{experience.dates}</div>
							{#if experience.description}
								<p class="work-experience-description">{experience.description}</p>
							{/if}
							<ul class="work-experience-points">
								{#each experience.points as point}
									<li>{@html point}</li>
								{/each}
							</ul>
						</li>
					{/each}
				</ul>
			</div>
			<div class="education">
				<h2 class="education-title mdf-title3">{cv.education.title}</h2>
				<ul class="educations">
					{#each cv.education.educations as education}
						<li class="education">
							<div>
								{education.name} – {education.institute} ({education.location})
								<span class="education-dates">{education.dates}</span>
							</div>
						</li>
					{/each}
				</ul>
			</div>
		</div>
	</div>
</div>

<style>
	* {
		font-family: 'IBM Plex Sans', 'system-ui', 'Arial';
	}

	:global {
		a {
			text-underline-offset: 2px;
		}
	}

	h1,
	h2,
	h1 *,
	h2 * {
		font-family: 'Playfair Display', serif;
	}

	.container {
		max-width: 794px;
		border: 1px solid rgb(178, 178, 178);
		border-radius: 5px;
		margin: 1rem;
		background-color: white;
	}

	.page {
		padding: 2rem 2.5rem;
		max-width: 794px;
		height: calc(794px * 29.7 / 21);
		line-height: 1.3;
		font-size: 0.9rem;
		display: flex;
		flex-direction: column;
	}

	.page-content {
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.title {
		font-weight: 400;
	}

	.lastname {
		text-transform: uppercase;
		font-weight: 600;
	}

	.contacts {
		display: flex;
		margin: 1rem 0;

		.left,
		.right {
			flex: 1;
			display: flex;
			gap: 5px;
			flex-direction: column;
		}

		.right {
			text-align: right;
		}

		a:visited {
			color: #0000ee;
		}
	}

	.skills-title,
	.work-title,
	.education-title {
		font-weight: 400;
		margin-top: 1.25rem;
		margin-bottom: 0.5rem;
		font-size: 2rem;
	}

	.skill-name {
		font-weight: 500;
	}

	.work-experiences {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.work-timeline {
		font-size: 0.7rem;
		font-style: italic;
		margin: 5px 0;
	}

	.education-dates {
		font-style: italic;
		margin: 5px 0;
	}

	.work-experience-points {
		list-style: circle;
		padding-left: 1rem;
		margin-top: 5px;
		font-size: 0.8rem;
	}

	.work-experience-description {
		font-size: 0.8rem;
	}

	.educations {
		display: flex;
		flex-direction: column;
		gap: 5px;
	}

	.education-dates {
		font-style: italic;
	}

	.download {
		position: fixed;
		bottom: 1rem;
		right: 1rem;
		background: rgb(255, 255, 255);
		border: 1px solid rgb(190, 190, 190);
		font-size: 1.2rem;
		padding: 15px 1.5rem;
		border-radius: 10px;
		box-shadow: 2px 2px 3px rgba(0, 0, 0, 0.174);
		cursor: pointer;
		transition: box-shadow 0.3s ease-out;

		&:hover {
			background: rgb(242, 242, 242);
			box-shadow: 0px 2px 5px rgba(0, 0, 0, 0.174);
		}
	}
</style>
