# Md Rabiul Hasan | Portfolio

A personal portfolio and writing site built with Astro. It includes:

- About / home page
- Travel diary section
- Thoughts archive with category and time filters
- Book reviews archive with category and time filters
- Research, projects, and CV sections
- Static site generation for easy deployment on GitHub Pages

## Tech Stack

- Astro
- TypeScript
- Markdown contents
- Static generation

## Project Structure

```text
portfolio/
├── public/
│   ├── documents/
│   └── images/
├── src/
│   ├── components/
│   ├── content/
│   ├── layouts/
│   ├── pages/
│   ├── styles/
│   └── content.config.ts
├── astro.config.mjs
├── package.json
├── tsconfig.json
├── README.md
└── .gitignore
```

## Local Development

Install dependencies:

```bash
npm install
```

Start the local dev server:

```bash
npm run dev
```

Then open:

```text
http://localhost:4321
```

Build the production site:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deployment to GitHub Pages

1. Update the repository URL in package.json if needed
2. Run the build:

```bash
npm run build
```

3. Deploy:

```bash
npm run deploy
```

If using GitHub Pages with a custom domain, configure the Pages setting in the GitHub repository after deployment.

## Notes

This project uses Astro content collections for structured content like travel notes, thoughts, book reviews, projects, and research entries. Most sections are written as Markdown files under `src/content` and rendered through static routes.

## License

This project is for personal portfolio use.
