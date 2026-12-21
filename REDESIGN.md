# ARGPS Nutritious Lifestyle — Cinematic Redesign

One idea: **first light on the plate becomes daylight in daily life.**
Inspired only by the KSolare build's technique (storyboarded scroll, pinned hero,
scroll-scrubbed light, desktop/phone designed separately, Lenis on wheel only,
reduced-motion respected). No solar imagery, colours, content or identity copied.

## Storyboard (7 scenes)
1. Cinematic opening — dark forest, golden glow rises through the headline as you scroll (pinned, GSAP ScrollTrigger scrub).
2. Nutrition reveal — headline opens into full-bleed produce imagery, background warms dark → cream, parallax images.
3. Wellness journey — morning / movement / every day cards.
4. Interactive tool — "Build a balanced plate" (tap food groups, plate fills).
5. Services — only the three services on the existing site: Nutrition Science, Personalized Plans, Sustainable Habits (interactive accordions).
6. Human connection — Rithanya Gopinathan, Wellness Consultant, philosophy, 100% online.
7. Customer experience — 4-step appointment process. No fabricated testimonials, statistics or results; disclaimer preserved.
8. Final daylight — consultation form that opens WhatsApp with the message pre-filled (no backend invented), WhatsApp + email contact, footer.

## Verified content carried from argpsnutritiouslifestyle.in
- Rithanya Gopinathan, Wellness Consultant; profile photo from existing site
- Personalized nutrition guidance; holistic, online delivery
- No extreme diets / science-backed / sustainable changes
- Email argpsnutritiouslifestyle25@gmail.com · WhatsApp +91 80565 10590 · Chennai, Tamil Nadu, India
- Consultations by appointment only; outcomes-not-typical disclaimer

## Tech
Single self-contained `index.html` (Fraunces + Manrope, GSAP + ScrollTrigger + Lenis via CDN,
Unsplash imagery, responsive mobile layout with full-screen menu, `prefers-reduced-motion` support).
No build step: it can be dropped into the duplicated repository as-is, or split into
components once the repo structure is inspected after GitHub is connected.

## Before launch
- Replace Unsplash imagery with owned/licensed photography if preferred.
- Add genuine testimonials only with customer permission.
- Confirm domain/DNS and redirects from old pages (e.g. /contact) in hosting settings.
