import React, { useEffect, type RefObject } from 'react';

/**
 * Shared cinematic scroll system for every page, matching the redesigned
 * Home page identity (forest / cream / gold, Fraunces + Manrope).
 * Technique: pinned hero with scroll-scrubbed golden light, headline
 * movement, parallax imagery, drift strips, background colour journey
 * dark -> cream -> daylight, Lenis on desktop wheel only, and
 * prefers-reduced-motion respected. GSAP + ScrollTrigger + Lenis are
 * loaded globally in index.html (same pattern as pages/Home.tsx).
 */

export const CIN_CSS = `
.cin{--forest:#0b1e14;--forest2:#12291b;--moss:#2e5b3e;--leaf:#7fb069;--sage:#b7c9a8;--cream:#f7f0df;--paper:#fffaf0;--gold:#c9a24b;--gold2:#e8c97a;--ink:#17251b;--muted:#5c6b5e;--line:rgba(23,37,27,.14)}
.cin{font-family:Manrope,system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;background:var(--forest);color:var(--cream);overflow-x:hidden;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
.cin *{box-sizing:border-box}
.cin img{display:block;max-width:100%;background:#17301f}
.cin ::selection{background:var(--gold);color:var(--forest)}
.cin .eyebrow{letter-spacing:.32em;text-transform:uppercase;font-size:11px;font-weight:800;color:var(--gold)}
.cin h1,.cin h2{font-family:Fraunces,Georgia,'Times New Roman',serif;font-weight:500;line-height:.98;letter-spacing:-.015em;margin:0}
.cin h2{font-size:clamp(40px,6vw,84px)}
.cin h1 em,.cin h2 em{font-style:italic;color:var(--gold);font-weight:400}
.cin .lead{font-size:clamp(16px,1.5vw,20px);line-height:1.65;opacity:.9;max-width:640px}
.cin section{position:relative}
.cin .cta{display:inline-flex;align-items:center;justify-content:center;min-height:52px;text-align:center;gap:10px;background:var(--gold);color:#1d1605;font-weight:800;padding:15px 26px;border-radius:999px;text-decoration:none;transition:transform .35s,background .35s;box-shadow:0 16px 36px rgba(201,162,75,.35)}
.cin .cta:hover{transform:translateY(-3px);background:var(--gold2)}
.cin .cta.ghost{background:transparent;color:var(--ink);border:1px solid var(--line);box-shadow:none}
.cin .cta.ghost:hover{background:#fff}
/* Hidden only when JS animation is confirmed running (.js-anim added by
   useCinematic) — if GSAP/CDN fails, content is simply visible. */
.cin.js-anim .revealUp{opacity:0;transform:translateY(46px)}
/* ---- pinned cinematic hero ---- */
.cin .cin-hero{min-height:100vh;min-height:100svh;display:flex;flex-direction:column;justify-content:center;padding:120px clamp(20px,6vw,84px) 80px;overflow:hidden;background:radial-gradient(900px 520px at 72% 88%,rgba(201,162,75,.34),transparent 62%),linear-gradient(180deg,#07150d,var(--forest) 55%,#17301f)}
.cin .cin-hero.short{min-height:82vh;min-height:82svh}
.cin .cin-glow{position:absolute;left:50%;bottom:-34vw;width:68vw;height:68vw;max-width:900px;max-height:900px;transform:translateX(-50%);border-radius:50%;background:radial-gradient(circle,rgba(232,201,122,.95),rgba(201,162,75,.42) 34%,rgba(127,176,105,.14) 58%,transparent 72%);filter:blur(6px);pointer-events:none}
.cin .cin-hero h1{font-size:clamp(50px,8.6vw,124px);max-width:12ch;position:relative;z-index:2}
.cin .cin-hero h1 .line{display:block;overflow:hidden}
.cin .cin-hero h1 .line>span{display:inline-block}
.cin .cin-hero .sub{margin-top:30px;position:relative;z-index:2;display:flex;gap:28px;align-items:center;flex-wrap:wrap}
.cin .cin-heroImg{position:absolute;right:clamp(16px,5vw,72px);bottom:8vh;width:min(32vw,440px);height:min(40vw,550px);aspect-ratio:4/5;object-fit:cover;border-radius:220px 220px 24px 24px;z-index:1;box-shadow:0 40px 90px rgba(0,0,0,.5)}
.cin .scrollHint{position:absolute;left:clamp(20px,6vw,84px);bottom:34px;z-index:3;font-size:11px;letter-spacing:.3em;text-transform:uppercase;opacity:.75;display:flex;gap:12px;align-items:center}
.cin .scrollHint i{width:52px;height:1px;background:var(--gold);display:block;animation:cinPulse 2s infinite}
@keyframes cinPulse{50%{transform:scaleX(.45);opacity:.4}}
/* ---- scenes ---- */
.cin .scene{padding:15vh clamp(20px,6vw,84px)}
.cin .scene.cream{background:var(--cream);color:var(--ink)}
.cin .scene.paper{background:var(--paper);color:var(--ink)}
.cin .scene.forest{background:var(--forest2);color:var(--cream)}
.cin .scene.dawn{background:linear-gradient(180deg,#17301f,#314d33 45%,var(--cream));color:var(--cream)}
.cin .scene .lead.muted{color:var(--muted);opacity:1}
.cin .sceneHead{max-width:900px}
.cin .sceneHead h2{margin-top:16px}
.cin .bigStatement{font-family:Fraunces,Georgia,serif;font-size:clamp(30px,4.4vw,60px);line-height:1.18;font-weight:500;max-width:20ch}
.cin .bigStatement em{font-style:italic;color:var(--gold)}
.cin .parallaxGrid{display:grid;grid-template-columns:1.25fr .75fr;gap:22px;margin-top:7vh}
.cin .parallaxGrid figure{overflow:hidden;border-radius:28px;margin:0}
.cin .parallaxGrid img{width:100%;height:100%;object-fit:cover;transform:scale(1.18)}
.cin .parallaxGrid .big{height:70vh}
.cin .parallaxGrid .col{display:grid;gap:22px}
.cin .parallaxGrid .col figure{height:calc(35vh - 11px)}
.cin .driftWrap{overflow:hidden;padding:6vh 0;background:var(--forest);color:var(--cream)}
.cin .drift{display:flex;gap:48px;white-space:nowrap;font-family:Fraunces,Georgia,serif;font-size:clamp(34px,5vw,68px);font-weight:500;width:max-content;will-change:transform}
.cin .drift em{font-style:italic;color:var(--gold)}
.cin .cards3{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:8vh}
.cin .card3{border-radius:28px;overflow:hidden;background:#fff;color:var(--ink);box-shadow:0 24px 60px rgba(23,37,27,.10)}
.cin .card3 .ph{height:300px;overflow:hidden}
.cin .card3 img{width:100%;height:100%;object-fit:cover;transition:transform .8s cubic-bezier(.2,.8,.2,1)}
.cin .card3:hover img{transform:scale(1.07)}
.cin .card3 .tx{padding:28px}
.cin .card3 h3{font-family:Fraunces,Georgia,serif;font-size:29px;font-weight:550;margin:8px 0 10px}
.cin .card3 p{color:var(--muted);line-height:1.65}
.cin .card3 ul{list-style:none;padding:0;margin:18px 0 0;display:grid;gap:12px}
.cin .card3 li{display:flex;gap:10px;align-items:flex-start;color:var(--muted);font-weight:600;line-height:1.5}
.cin .card3 li svg{flex-shrink:0;color:var(--moss);margin-top:2px}
.cin .num{font-size:12px;font-weight:800;letter-spacing:.25em;color:var(--moss)}
.cin .split{display:grid;grid-template-columns:.85fr 1.15fr;gap:6vw;align-items:center}
.cin .split.flip{grid-template-columns:1.15fr .85fr}
.cin .arch{border-radius:260px 260px 28px 28px;overflow:hidden;box-shadow:0 36px 80px rgba(23,37,27,.22)}
.cin .arch img{width:100%;height:620px;object-fit:cover;object-position:top;transform:scale(1.12)}
.cin .roundImg{border-radius:28px;overflow:hidden;box-shadow:0 30px 70px rgba(23,37,27,.18)}
.cin .roundImg img{width:100%;height:560px;object-fit:cover;transform:scale(1.15)}
.cin blockquote.big{font-family:Fraunces,Georgia,serif;font-size:clamp(27px,3.3vw,44px);line-height:1.22;margin:28px 0;font-weight:500}
.cin .pills{display:flex;flex-wrap:wrap;gap:10px;margin:26px 0}
.cin .pills span{border:1px solid var(--line);border-radius:999px;padding:10px 16px;font-weight:700;font-size:13px;background:rgba(255,255,255,.55);color:var(--ink)}
.cin .steps{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-top:7vh}
.cin .step{background:#fff;color:var(--ink);border-radius:24px;padding:30px;min-height:260px;box-shadow:0 18px 44px rgba(23,37,27,.08)}
.cin .step b{font-family:Fraunces,Georgia,serif;font-size:52px;color:#9a741f;font-weight:500}
.cin .step h3{margin:16px 0 10px;font-size:19px}
.cin .step p{color:var(--muted);line-height:1.65;font-size:15px}
.cin .note{margin-top:28px;color:var(--muted);font-size:14px;line-height:1.7;max-width:820px}
.cin .checkList{list-style:none;padding:0;margin:30px 0;display:grid;gap:22px}
.cin .checkList li{display:flex;gap:16px;align-items:flex-start}
.cin .checkList .tick{width:34px;height:34px;flex-shrink:0;border-radius:50%;background:var(--moss);color:#fff;display:grid;place-items:center}
.cin .checkList h3{margin:2px 0 4px;font-size:19px}
.cin .checkList p{margin:0;color:var(--muted);line-height:1.6}
.cin .final{background:radial-gradient(900px 560px at 50% 0%,rgba(232,201,122,.55),transparent 65%),linear-gradient(180deg,var(--cream),#dfe8cf);color:var(--ink);padding:16vh clamp(20px,6vw,84px) 11vh;text-align:center}
.cin .final h2{max-width:15ch;margin:18px auto}
.cin .final .lead{margin:24px auto;color:var(--muted);opacity:1}
.cin .contactRow{display:flex;justify-content:center;gap:14px;flex-wrap:wrap;margin-top:30px}
.cin .waFloat{position:fixed;right:14px;bottom:14px;right:max(14px,env(safe-area-inset-right));bottom:max(14px,env(safe-area-inset-bottom));transform:translateZ(0);-webkit-transform:translateZ(0);z-index:48;display:inline-flex;align-items:center;min-height:48px;background:#0f7a3c;color:#fff;padding:14px 20px;border-radius:999px;font-weight:800;box-shadow:0 16px 40px rgba(0,0,0,.28);text-decoration:none}
.cin .formCard{background:rgba(255,250,240,.92);border:1px solid var(--line);border-radius:30px;padding:clamp(24px,4vw,44px);box-shadow:0 30px 80px rgba(23,37,27,.16);color:var(--ink);text-align:left}
.cin .formCard label{font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--moss)}
.cin .formCard input{-webkit-appearance:none;appearance:none;box-shadow:none;border:1px solid var(--line);border-radius:14px;background:#fff;color:var(--ink);font-size:16px;min-height:52px;padding:13px 16px;width:100%}
.cin .formCard input:focus{border-color:var(--gold);box-shadow:0 0 0 3px rgba(201,162,75,.25);outline:none}
/* keep embedded app content (Courses / ContactForm) in the same identity */
.cin .cin-embed{font-family:Manrope,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:var(--ink)}
.cin .cin-embed h1,.cin .cin-embed h2,.cin .cin-embed h3{font-family:Fraunces,Georgia,serif}
@media(max-width:900px){
 .cin .cin-hero{justify-content:flex-end;padding-bottom:110px}
 .cin .cin-heroImg{width:60vw;right:18px;bottom:auto;top:96px;opacity:.94}
 .cin .cin-hero h1{font-size:clamp(46px,13.5vw,74px);margin-top:44vh}
 .cin .parallaxGrid,.cin .split,.cin .split.flip{grid-template-columns:1fr}
 .cin .parallaxGrid .big{height:50vh}
 .cin .cards3,.cin .steps{grid-template-columns:1fr}
 .cin .arch img{height:480px}
 .cin .roundImg img{height:380px}
 .cin .card3 .ph{height:240px}
 .cin .scene{padding:11vh 20px}
}

/* ---- all-device + accessibility pass ---- */
.cin{overflow-x:hidden;overflow-x:clip}
.cin h1,.cin h2,.cin h3,.cin p,.cin li{overflow-wrap:break-word}
.cin .scene.cream .eyebrow,.cin .scene.paper .eyebrow,.cin .final .eyebrow{color:#7a5f16}
.cin .scene.cream h2 em,.cin .scene.paper h2 em,.cin .final h2 em,.cin .scene.cream .bigStatement em,.cin .scene.paper .bigStatement em{color:#9a741f}
.cin a:focus-visible,.cin button:focus-visible,.cin input:focus-visible,.cin textarea:focus-visible,.cin select:focus-visible{outline:3px solid var(--gold2);outline-offset:3px}
.cin .scene.cream a:focus-visible,.cin .scene.paper a:focus-visible,.cin .final a:focus-visible,.cin .formCard :focus-visible{outline-color:#7a5f16}
.cin .cta:active{transform:translateY(0) scale(.98)}
.cin .cta[disabled],.cin button[disabled]{opacity:.55;cursor:not-allowed;transform:none}
.cin .scene,.cin .final,.cin .cin-hero{padding-left:clamp(20px,6vw,84px);padding-right:clamp(20px,6vw,84px);padding-inline:max(clamp(20px,6vw,84px),calc((100vw - 1440px)/2))}
.cin .driftWrap{padding-inline:0}
@media(min-width:641px) and (max-width:1024px){
 .cin .cards3{grid-template-columns:1fr 1fr}
 .cin .steps{grid-template-columns:1fr 1fr}
 .cin .card3 .ph{height:260px}
 .cin .step{min-height:0}
 .cin .arch img{height:520px}
 .cin .roundImg img{height:440px}
}
@media(max-width:900px){
 .cin .cin-hero{justify-content:flex-start;padding-top:36px;padding-bottom:96px;min-height:100vh;min-height:100svh}
 .cin .cin-hero.short{min-height:92vh;min-height:92svh}
 .cin .cin-heroImg{width:min(46vw,230px);height:min(57.5vw,288px);right:16px;top:30px;opacity:.96}
 .cin .cin-hero .eyebrow{max-width:54%;letter-spacing:.2em;line-height:1.7}
 .cin .cin-hero h1{font-size:clamp(42px,12.6vw,68px);margin-top:min(62vw,300px);max-width:100%}
 .cin .cin-hero .sub{gap:20px;margin-top:24px}
 .cin .cin-hero .sub .cta{width:100%}
 .cin .scrollHint{bottom:26px}
 .cin h2{font-size:clamp(34px,9.6vw,52px)}
 .cin .bigStatement{font-size:clamp(27px,7.4vw,40px)}
 .cin .scene{padding-block:11vh}
 .cin .parallaxGrid .col figure{height:34vh}
 .cin .arch img{height:min(118vw,480px)}
 .cin .roundImg img{height:min(92vw,380px)}
 .cin .final{padding-bottom:15vh}
 .cin .contactRow{flex-direction:column;align-items:stretch}
 .cin .contactRow .cta{width:100%;overflow-wrap:anywhere}
 .cin .waFloat{padding:12px 18px;font-size:15px}
 .cin .drift{font-size:clamp(28px,8vw,44px);gap:32px}
}
@media(max-width:400px){
 .cin .cin-hero h1{font-size:clamp(38px,12.4vw,50px)}
 .cin .eyebrow{font-size:10px;letter-spacing:.18em}
 .cin .card3 .tx{padding:22px}
 .cin .step{padding:24px}
 .cin .formCard{padding:22px 18px;border-radius:24px}
 .cin .pills span{padding:9px 13px;font-size:12px}
}
@media(max-height:500px) and (orientation:landscape){
 .cin .cin-hero{min-height:100vh;min-height:100svh;padding-top:28px;padding-bottom:64px}
 .cin .cin-heroImg{width:min(30vw,300px);height:min(37.5vw,375px);top:20px}
 .cin .cin-hero h1{font-size:clamp(38px,7.5vw,64px);margin-top:0;max-width:62%}
 .cin .cin-hero .eyebrow{max-width:62%}
 .cin .scrollHint{display:none}
 .cin .scene{padding-block:14vh}
}
@media(prefers-reduced-motion:reduce){
 .cin *{animation:none!important;transition:none!important}
 .cin .revealUp{opacity:1;transform:none}
}
`;

type GsapWindow = Window & { gsap?: any; ScrollTrigger?: any; Lenis?: any };

/** Attach the cinematic scroll behaviour to a page root element. */
/** deps: re-run when page structure swaps (e.g. Onboarding loading -> form) */
export function useCinematic(rootRef: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const cleanups: Array<() => void> = [];
    const w = window as GsapWindow;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ctx: { revert: () => void } | undefined;

    const revealAll = () => {
      root.classList.remove('js-anim');
      root.querySelectorAll('.revealUp').forEach((el) => {
        (el as HTMLElement).style.opacity = '1';
        (el as HTMLElement).style.transform = 'none';
      });
    };
    if (!reduced && w.gsap && w.ScrollTrigger) {
     try {
      root.classList.add('js-anim');
      const gsap = w.gsap;
      gsap.registerPlugin(w.ScrollTrigger);
      // Mobile URL bars resize the viewport while scrolling; ignoring those
      // resizes stops pinned scenes jumping in Chrome/Firefox/Safari mobile.
      w.ScrollTrigger.config({ ignoreMobileResize: true });

      if (w.Lenis && window.matchMedia('(pointer:fine)').matches) {
        const lenis = new w.Lenis({ duration: 1.15, smoothWheel: true });
        lenis.on('scroll', w.ScrollTrigger.update);
        const raf = (t: number) => lenis.raf(t * 1000);
        gsap.ticker.add(raf);
        gsap.ticker.lagSmoothing(0);
        cleanups.push(() => { gsap.ticker.remove(raf); lenis.destroy(); });
      }

      ctx = gsap.context(() => {
        // Hero entrance: headline lines rise out of their masks
        gsap.from('.cin-hero h1 .line > span', {
          yPercent: 115, duration: 1.25, stagger: 0.14, ease: 'power4.out', delay: 0.15,
        });
        gsap.from('.cin-hero .sub, .cin-hero .eyebrow', {
          opacity: 0, y: 26, duration: 1, stagger: 0.15, delay: 0.7, ease: 'power3.out',
        });
        gsap.from('.cin-heroImg', {
          clipPath: 'inset(100% 0 0 0)', duration: 1.5, ease: 'power4.out', delay: 0.35,
        });
        // Pinned hero: light rises, headline recedes, image drifts up
        if (root.querySelector('.cin-hero')) {
          const noPin = !!root.querySelector('.cin-hero.no-pin');
          const small = window.matchMedia('(max-width: 900px)').matches;
          const tl = gsap.timeline({
            scrollTrigger: noPin
              ? { trigger: '.cin-hero', start: 'top top', end: 'bottom top', scrub: 1 }
              : { trigger: '.cin-hero', start: 'top top', end: small ? '+=65%' : '+=110%', scrub: 1, pin: true, anticipatePin: 1 },
          });
          tl.to('.cin-glow', { yPercent: -46, scale: 1.25, ease: 'none' }, 0)
            .to('.cin-hero h1', { yPercent: -16, opacity: 0.12, ease: 'none' }, 0)
            .to('.cin-heroImg', { yPercent: -12, scale: 1.06, ease: 'none' }, 0)
            .to('.cin-hero .sub, .cin-hero .scrollHint', { opacity: 0, ease: 'none' }, 0);
        }
        // Parallax imagery
        const par = window.matchMedia('(max-width: 900px)').matches ? 4 : 7;
        gsap.utils.toArray('[data-parallax]').forEach((img: Element) => {
          gsap.fromTo(img, { yPercent: -par }, {
            yPercent: par, ease: 'none',
            scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: 1 },
          });
        });
        // Horizontal drift strips scrubbed by scroll
        gsap.utils.toArray('.drift').forEach((el: Element) => {
          gsap.fromTo(el, { xPercent: 2 }, {
            xPercent: -38, ease: 'none',
            scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: 1 },
          });
        });
        // Big statements scale/settle as they cross the screen
        gsap.utils.toArray('.bigStatement').forEach((el: Element) => {
          gsap.fromTo(el, { scale: 0.94, opacity: 0.35 }, {
            scale: 1, opacity: 1, ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 92%', end: 'top 38%', scrub: 1 },
          });
        });
        // Movement reveals (rise + slight rotate settle, staggered by position)
        gsap.utils.toArray('.revealUp').forEach((el: Element, i: number) => {
          gsap.fromTo(el, { opacity: 0, y: 56, rotate: i % 2 ? 0.6 : -0.6 }, {
            opacity: 1, y: 0, rotate: 0, duration: 1.05, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: window.matchMedia('(pointer: coarse)').matches ? 'top 72%' : 'top 88%' },
          });
        });
      }, root);

      const refresh = () => w.ScrollTrigger.refresh();
      window.addEventListener('load', refresh);
      window.addEventListener('orientationchange', refresh);
      if (document.fonts?.ready) document.fonts.ready.then(refresh).catch(() => undefined);
      cleanups.push(() => {
        window.removeEventListener('load', refresh);
        window.removeEventListener('orientationchange', refresh);
      });
      // Watchdog: anything on screen still invisible after 4s (CDN hiccup,
      // trigger misfire on an odd browser) is forced visible.
      const watchdog = window.setTimeout(() => {
        root.querySelectorAll('.revealUp').forEach((el) => {
          const r = (el as HTMLElement).getBoundingClientRect();
          if (r.top < window.innerHeight && getComputedStyle(el).opacity === '0') {
            (el as HTMLElement).style.opacity = '1';
            (el as HTMLElement).style.transform = 'none';
          }
        });
      }, 4000);
      cleanups.push(() => window.clearTimeout(watchdog));
     } catch {
      revealAll();
     }
    } else {
      revealAll();
    }
    return () => { ctx?.revert(); cleanups.forEach((fn) => fn()); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rootRef, ...deps]);
}

export const CinematicStyles: React.FC = () => <style>{CIN_CSS}</style>;

export const PageHero: React.FC<{
  eyebrow: string;
  lines: React.ReactNode[];
  lead: string;
  image: string;
  imageAlt: string;
  hint?: string;
  short?: boolean;
  noPin?: boolean;
  cta?: { label: string; href: string };
}> = ({ eyebrow, lines, lead, image, imageAlt, hint = 'Scroll — the light rises', short, noPin, cta }) => (
  <section className={`cin-hero${short ? ' short' : ''}${noPin ? ' no-pin' : ''}`}>
    <div className="cin-glow" />
    <img className="cin-heroImg" src={image} alt={imageAlt} />
    <p className="eyebrow">{eyebrow}</p>
    <h1>
      {lines.map((line, i) => (
        <span className="line" key={i}><span>{line}</span></span>
      ))}
    </h1>
    <div className="sub">
      <p className="lead">{lead}</p>
      {cta && <a className="cta" href={cta.href}>{cta.label}</a>}
    </div>
    <div className="scrollHint" aria-hidden="true"><i /> {hint}</div>
  </section>
);

export const DriftStrip: React.FC<{ items: string[] }> = ({ items }) => (
  <div className="driftWrap" aria-hidden="true">
    <div className="drift">
      {[...items, ...items].map((item, i) => (
        <span key={i}>{i % 2 ? <em>{item}</em> : item} ·</span>
      ))}
    </div>
  </div>
);

export const FinalCTA: React.FC<{
  eyebrow?: string;
  title: React.ReactNode;
  lead?: string;
}> = ({
  eyebrow = 'Begin',
  title,
  lead = 'Have questions or ready to book a consultation? Reach out and we\u2019ll get back to you as soon as possible.',
}) => (
  <section className="final">
    <p className="eyebrow revealUp">{eyebrow}</p>
    <h2 className="revealUp">{title}</h2>
    <p className="lead revealUp">{lead}</p>
    <div className="contactRow revealUp">
      <a className="cta" href="https://wa.me/918056510590?text=Hello%20ARGPS%20Nutritious%20Lifestyle%2C%20I%20would%20like%20to%20book%20a%20consultation." target="_blank" rel="noopener noreferrer">
        WhatsApp +91 80565 10590
      </a>
      <a className="cta ghost" href="mailto:argpsnutritiouslifestyle25@gmail.com">
        argpsnutritiouslifestyle25@gmail.com
      </a>
    </div>
    <p className="note revealUp" style={{ marginInline: 'auto', textAlign: 'center' }}>
      Chennai, Tamil Nadu · 100% online consultations · By appointment only
    </p>
  </section>
);

export const WhatsAppFloat: React.FC = () => (
  <a
    className="waFloat"
    href="https://wa.me/918056510590?text=Hello%20ARGPS%20Nutritious%20Lifestyle%2C%20I%20would%20like%20to%20book%20a%20consultation."
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat with ARGPS Nutritious Lifestyle on WhatsApp"
  >
    WhatsApp us
  </a>
);
