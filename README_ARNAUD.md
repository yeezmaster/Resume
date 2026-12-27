# Arnaud Ngenzi — 3D Portfolio

This is a personalized adaptation of the `sen-3d-resume` project you supplied.

## What's been personalized

- Replaced the template identity and introduction with **SUGIRA NGENZI Arnaud** and a student-innovator profile.
- Kept the immersive, scroll-driven 3D portfolio structure and timeline.
- Replaced the template character's visible portrait with a procedural abstract sculpture while retaining the original camera rig and scroll focus anchors.
- Added the education, Equity Bank teller experience, Equity Leaders Program, independent product concepts, and prospective Yonsei academic pathway.
- Added project pages for Digital Lollipop, Protected Money Boxes, EasyATG / SECA, and independent study.
- Added a direct link to the official [Yonsei University website](https://www.yonsei.ac.kr/en_sc/index.do).

## Accuracy notes

- The Yonsei section is described as a **prospective pathway / scholarship-recommended candidacy**, not confirmed admission or enrolment.
- Digital Lollipop is described as an early concept, not a validated medical device.
- Protected Money Boxes is described as a product concept, not a launched financial service.
- EasyATG / SECA is described as early exploration, not a commercially launched product.
- Contact details have not been invented. Add verified email and professional links before publishing.

## Run locally

Requirements: Node.js 20+.

```bash
cd web
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Main files to edit

| Content | File |
|---|---|
| Hero title and introduction | `web/src/App.tsx` |
| Education and experience timeline | `web/src/ui/Resume.tsx` |
| Project index | `web/src/data/works.ts` |
| Project detail pages | `web/src/content/works/` |
| Scroll-camera focus anchors | `web/src/data/focusPoints.ts` |
| Abstract 3D sculpture | `web/src/scene/Scene.tsx` |

## Original project and licensing

This adaptation retains the original project's source structure, dependencies, assets, and license/notice files. Review `LICENSE` and `NOTICE` in the project root before redistributing.
