# Portfolio UX guidelines

Follows the approach of ProsperoTV's guide (ProsperoTV PR #127): say nothing unless it matters, one term per concept, sentence case, no pointless counts. Its TV rules (28 px text, safe areas, D-pad focus, button hints, toasts) don't apply here.

Links marked * were read as search excerpts, not in full. *(own)* marks our own rule.

## Content

1. The first screen gives name, role, fields and links to work and contact. [NN/g, scrolling and attention](https://www.nngroup.com/articles/scrolling-and-attention/)*
2. Headings make sense when read alone. [NN/g, layer-cake scanning](https://www.nngroup.com/articles/layer-cake-pattern-scanning/)*
3. Experience first, then projects: he is a manager now. Projects say what was wrong, what changed and the measured result. [NN/g, portfolios](https://www.nngroup.com/articles/ux-design-portfolios/)* (written for UX roles)
4. Job title, employer and dates stand out in every role. [Ladders eye tracking](https://www.bu.edu/com/files/2018/10/TheLadders-EyeTracking-StudyC2.pdf)* (résumés, vendor study)
5. Link text names its destination, never "Learn more". [NN/g](https://www.nngroup.com/articles/learn-more-links/)*
6. Plain English. [GOV.UK](https://www.gov.uk/guidance/content-design/writing-for-gov-uk)*
7. Numbers only where they can be checked. No skill bars. *(own)*
8. Show the email address; no contact form. *(own)*

## Layout, theme and access

9. Follow the system theme through `color-scheme` and `light-dark()`; design both fully. [web.dev](https://web.dev/articles/light-dark)*
10. Text contrast 4.5:1, large text and controls 3:1, in both themes. [WCAG 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum)*
11. No sideways page scroll at 320 px. [WCAG 1.4.10](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)*
12. Targets at least 24 px; 44 px for navigation and buttons *(own)*. [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)*
13. Skip link first; focus always visible and never under the header. [WCAG C43](https://www.w3.org/WAI/WCAG22/Techniques/css/C43)*
14. No text waits for a scroll animation. Motion stops under reduced motion. [NN/g](https://www.nngroup.com/articles/scroll-animations/)*
15. LCP 2.5 s, INP 200 ms, CLS 0.1 or better. [web.dev](https://web.dev/articles/vitals)*
16. The page is pre-rendered at build time, so its text and link previews work without JavaScript. [Google](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)*
