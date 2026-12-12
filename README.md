# Aditi Chandak — Portfolio

Personal portfolio for Aditi Chandak, focused on software engineering, full-stack development, and AI systems.

**Live site:** [aditi-chandak-portfolio.vercel.app](https://aditi-chandak-portfolio.vercel.app/)

## What’s inside

- A responsive, dark editorial design with accessible navigation and reduced-motion support.
- Case studies for Schedura AI, Hatter Lab, and TrackNet, with links to their live demos and GitHub repositories.
- An interactive, client-side Hatter Lab pipeline explorer. It illustrates the pipeline stages and does not query the project backend.
- About, education, internship, leadership, and technology sections.
- Contact links and a downloadable CV.

The project diagrams and interface previews are conceptual illustrations, not screenshots of the deployed products.

## Projects

- **Schedura AI:** Multi-agent scheduling copilot with policy retrieval, source citations, human approvals, deterministic evaluation, and concurrency controls. The evaluation suite reports 36/36 deterministic scenarios.
- **Hatter Lab:** ETL and BM25-based information retrieval over 3,000+ records. Index caching reduced reported API latency from 500ms to 200ms.
- **TrackNet:** YOLOv5-based detection, tracking, and video analytics. The project reports 80–90% detection accuracy and a 20% reduction in false positives.

## Run locally

This is a static HTML, CSS, and JavaScript site; no package installation or build step is required.

```sh
node preview-server.cjs
```

Open [http://localhost:4173](http://localhost:4173).

## Deploy to Vercel

The site is configured as a static Vercel deployment. After installing Node.js and signing in to Vercel:

```sh
npx vercel link --project aditi-chandak-portfolio
npx vercel deploy --prod
```

The CV is included as a public download on the site.
