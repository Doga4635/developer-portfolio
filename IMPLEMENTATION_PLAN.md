# Implementation plan
1. Inspect kit and existing workspace; report assumptions and blockers. Verify repository READMEs and relevant source files using public GitHub or local clones if available. Do not invent inaccessible details. Record evidence and update project content/diagrams.
2. Scaffold Next.js App Router with TypeScript, Tailwind, ESLint; preserve docs and assets. Use app/page.tsx, app/layout.tsx, app/globals.css, app/projects/[slug]/page.tsx, app/sitemap.ts, app/robots.ts; components/layout, sections, projects, ui; data/profile.ts, projects.ts, skills.ts, experience.ts, education.ts. Use static params for five project pages. Keep private-assets out of version control and public output.
3. Implement design tokens, theme persistence without flash, header/mobile menu, footer and reusable components.
4. Build hero, about, skills, project cards, experience, education, learning and contact. Add responsive project pages, accessible diagrams and galleries. Add CV download only after redaction/review.
5. Check links, keyboard navigation, contrast, reduced motion, responsive layouts and theme persistence. Run lint, typecheck and build; test locally and report actual results. Add README with setup and maintenance instructions.
6. Obtain user review; resolve privacy/permission issues; only then create remote repo and deploy with explicit approval.
## First Codex prompt
Read AGENTS.md and all companion Markdown files in this workspace. Inspect the existing assets and source repository links. Start with phases 1–2 of IMPLEMENTATION_PLAN.md. Preserve the supplied files, do not publish anything, and report your plan, verified facts, unresolved questions and actual command results. Then stop for review before implementing the UI.

## Progress through Phase 3

- Phases 1 and 2 are complete. See REPOSITORY_REVIEW.md for source evidence and open questions.
- Phase 3 design approved. Shared layout, navigation, theme switching, typography, tokens and UI controls are implemented. The development homepage shows the temporary component review. Production excludes its modules and source traces. The five static project routes remain placeholders.
- The development indicator stays enabled. The client startup hook handles the observed extension attribute before hydration in development only.
- Phase 4 awaits separate approval. Keep the CV, private screenshots, SmartLead demo and internship release permissions under review. No deployment or push is authorized.
- Phase 3 verification complete. Lint, strict type checking and the Webpack production build passed. Chrome checks at 375, 768 and 1440 pixels passed in both themes, including reloads, keyboard focus, active navigation, reduced motion and footer controls. The mobile footer was realigned to avoid the development badge. Private URLs returned 404 on both servers. The production page, sitemap, server files and static bundles passed the preview isolation checks.

## Phase 4 implementation and verification

- Phase 4 approved and implemented locally. The real homepage replaces the Phase 3 preview in both environments. Five static project pages share typed content, metadata, navigation and responsive diagrams based on REPOSITORY_REVIEW.md. Four galleries contain nine approved screenshots, including the two QuorumLock demo screens approved for local review.
- The original ShopList files listed in ASSETS.md now reside under ignored `private-assets/shoplist/`. Their former public paths return 404. No ShopList repository link, SmartLead demo or CV link is rendered. The one-page `private-assets/resume-candidate.pdf` was composed from approved text for private review. All 21 original asset checksums match.
- Lint, type checking and production Webpack build passed. Local development and production Chrome checks covered six pages, two themes and 375, 768 and 1440 pixel widths. Navigation, theme persistence, overflow, reduced motion, gallery zoom, Escape and focus return passed. The production scan found no tested preview or restricted file markers. Review screenshots are stored outside the repository.
- GitHub profile, four displayed repositories and Movie Lottery demo returned HTTP 200. LinkedIn returned 999 to automated retrieval and remains unverified. The production domain is pending. Keep indexing disabled.
- Outstanding approvals include the public CV, ShopList release rights, SmartLead demo authorization, private screenshots and final publication review. Phase 5 has not begun. No deployment, commit, remote or push is authorized.
