# Rudra Institute of Technology (RIT) — Official Institutional Website

A production-ready, multi-page institutional website for **Rudra Institute of Technology (RIT), Mawana Khurd, Meerut, Uttar Pradesh – 250401**, built with React, TypeScript, Tailwind CSS v4, Three.js (interactive 3D architectural campus hero with static fallback), and Motion.

## Local Installation & Preview

```bash
npm install
npm run dev
```

Run unit tests for course filtering, 2026-27 seat totals, and form validation:

```bash
npx --yes tsx --test src/utils/catalog.test.ts
```

Build for production:

```bash
npm run build
```

## Netlify Deployment

Configured via `netlify.toml`:
- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **SPA Redirect**: `/* -> /index.html (200)`
- **Netlify Forms**: `rit-admission-enquiry` and `rit-contact` (registered via hidden static declarations in `index.html`).

## Official Information & Items Requiring Confirmation

All content is sourced from `https://www.ritmrt.in/` and the supplied **FEE STRUCTURE - 2026-27** document. Items not published or unconfirmed in official pages are explicitly marked *"Information will be updated soon"*:
- **Executive Director Name**: Title and official desk message exist on `ritmrt.in`, without a current personal name listed.
- **M.Sc. Botany 2026-27 Intake & Fee**: Listed on `department.html` and `courses.html`, not enumerated in the 2-page 2026-27 fee sheet.
- **Pharmacy & Paramedical 2026-27 Fees (Sister Colleges)**: Offered via Rudra College of Pharmacy / Rudra College of Nursing & Paramedical Science / Rudra Institute of Medical Science; current 2026-27 fees are not in the supplied 2-page sheet.
- **Patents, Sponsored Grants, & Publication Registry**: Dedicated sections exist on `ritmrt.in`, with detailed filing numbers and recent publication lists pending official release.
- **Placement Statistics & Salary Packages**: Omitted intentionally as verified placement percentages and CTC figures are not published on `ritmrt.in`.
