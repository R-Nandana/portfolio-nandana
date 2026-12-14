# Nandana R — Portfolio

A React, TypeScript and Vite portfolio with responsive layouts, theme switching, animated background lighting, project case study routes, and live public GitHub profile data.

## Run locally

Run npm install and then npm run dev.

Create a production build with npm run build and preview it with npm run preview.

## Project structure

src/components contains shared visual components.
src/data contains editable profile, skills, navigation and projects.
src/services contains the GitHub REST API client and local cache.
src/App.tsx contains sections, routes and interactions.
src/styles.css contains Tailwind base and site styling.
public/images stores the profile and future project and creative assets.
public/resume stores the downloadable resume.

## Customize

- Update the profile, social links, skills, and project content in src/data/portfolio.ts.
- Add an email address to profile.email to enable the contact form's mailto action.
- Replace public/images/profile.webp and public/resume/Nandana_R_Resume.pdf with current assets.
- Add project screenshots and creative work under public/images/ and update the project and gallery data.
- Add verified case study details only after checking the corresponding repository.
- Add Markdown files under src/content/blog with a first-level heading for the article title. Articles appear in the journal automatically and render with GitHub-flavored Markdown support.
- Replace the example domain in public/sitemap.xml before deployment.
- Theme preference is stored in local storage. The UI supports dark and light palettes.

## Deployment

The project is ready for Vercel. Import the repository, keep the default Vite build command (npm run build) and output directory (dist), then deploy. Add the final production domain to the sitemap and configure any preferred contact email before launch.

## Content notes

The supplied portrait and resume were carried over from the previous static portfolio. The CGPA is omitted pending confirmation. Vasool Raja is identified as a team project with individual contributions awaiting confirmation. MissionMind's feature description remains pending repository documentation review.
