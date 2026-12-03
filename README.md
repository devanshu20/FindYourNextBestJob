# Northstar — Dream Job Fieldwork

A complete, self-paced career course built as a portable static web app. It turns career uncertainty into fieldwork: ten guided modules, real-world action steps, private written responses, a weighted decision scorecard, an opportunity pipeline, reusable templates, and a first-90-day landing plan.

## What is included

- Ten substantial lessons across **Discover**, **Demonstrate**, and **Land**
- Lesson-specific action checklists, field notes, exit criteria, and completion checks
- Autosaved progress and a personalized next-lesson dashboard
- Weighted career decision studio with nonnegotiable gates and sensitivity guidance
- Opportunity pipeline with stages, next actions, follow-up dates, fit scores, filters, and sorting
- Sixteen copyable/downloadable scripts and worksheets
- Research notes with direct source links
- Printable lessons, a complete plain-text workbook export, and restorable JSON backups
- Responsive mobile navigation, keyboard-operable dialogs, visible focus states, and reduced-motion support
- Installable PWA with offline-capable assets and network-first page updates
- Relative assets and hash-based deep links for repository subpaths and static hosts

## Privacy and persistence

There is no backend, account, analytics, or third-party data collection. Learner data is stored in the current browser's `localStorage` only. It does not sync across devices and can be lost when browser data is cleared. Learners should use **Data & settings → Download backup** for a restorable copy.

Exports may contain sensitive career or financial information. Store them carefully.

## Run locally

Requirements: Node.js 20 or later and npm.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm ci
npm run build
```

Deploy the generated `dist/` directory. `dist/index.html` is the entry point. No server rewrites are required because navigation uses hash routes such as `#/lesson/field-research`.

To preview the production build locally:

```bash
npm run preview
```

## Deploy to GitHub Pages

The repository includes `.github/workflows/deploy.yml`.

1. Create a GitHub repository and push this project to its `main` branch.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Push to `main`, or open **Actions → Deploy Northstar to GitHub Pages → Run workflow**.
5. When the workflow finishes, the deployment step returns the public Pages URL.

The Vite base is `./`, so the app works at both `username.github.io/repository/` and a root custom domain. Do not change it to a hard-coded repository name.

## Deploy to another static host

Use these settings:

- **Build command:** `npm ci && npm run build`
- **Publish/output directory:** `dist`
- **Node version:** `20`

For a plain static file host, upload the contents of `dist/` directly. HTTPS is recommended and is required for reliable service-worker/PWA behavior outside localhost.

For a custom domain, follow the host's DNS instructions. No application code change is needed. If social sharing images are added later, use an absolute public URL in the page metadata.

## Edit the course

- Lesson content, fieldwork prompts, scripts, and research sources: `src/data/course.ts`
- Data shapes: `src/types/course.ts`
- Browser persistence and tool state: `src/state/CourseContext.tsx`
- Visual tokens and global styles: `src/index.css`
- Course navigation: `src/components/CourseSidebar.tsx`
- Decision and pipeline tools: `src/components/DecisionStudio.tsx` and `src/components/PipelineBoard.tsx`
- PWA and deployment base: `vite.config.ts`

When changing the persisted data shape, update the storage key or add a migration in `CourseContext.tsx` to avoid incompatible saved state.

## Verification

```bash
npm run build
npm run lint
```

Before publishing custom changes, test the dashboard, every lesson link, fieldwork completion, scorecard edits, opportunity creation/editing/deletion, template downloads, backup export/import, and mobile navigation. Also test at 375px and a desktop viewport.

## Independence and scope

Northstar is an independent, evidence-informed educational experience. It is not affiliated with or endorsed by “I Will Teach You To Be Rich.” It provides career education, not therapy, legal, financial, or immigration advice. It does not guarantee employment, compensation, or a fixed placement timeline.

Third-party font and icon credits are recorded in `CREDITS.md`.
