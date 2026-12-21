import React, { useEffect, useRef } from 'react';

/**
 * Cinematic scroll redesign of the home page.
 * One idea: first light on the plate becomes daylight in daily life.
 * Animation technique (pinned hero, scroll-scrubbed light, parallax,
 * Lenis on desktop wheel only, reduced-motion respected) is inspired by
 * the KSolare build notes; the design, colours, imagery and content are
 * original to ARGPS Nutritious Lifestyle. Existing routes, Header/Footer,
 * Courses, Services, Contact and Supabase auth are preserved untouched.
 * GSAP + ScrollTrigger + Lenis are loaded in index.html.
 */
const PROFILE_URL = 'https://raw.githubusercontent.com/summ791/argpsnutritiouslifestyle/main/rithanya-profile.jpg';

const CSS = `
.ah{--forest:#0b1e14;--forest2:#12291b;--moss:#2e5b3e;--leaf:#7fb069;--sage:#b7c9a8;--cream:#f7f0df;--paper:#fffaf0;--gold:#c9a24b;--gold2:#e8c97a;--ink:#17251b;--muted:#5c6b5e;--line:rgba(23,37,27,.14)}
.ah *{box-sizing:border-box} .ah{margin:0;font-family:Manrope,system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;background:var(--forest);color:var(--cream);overflow-x:hidden;-webkit-font-smoothing:antialiased}
.ah img{display:block;max-width:100%;background:#17301f}.ah a{color:inherit;text-decoration:none}.ah button{font:inherit;cursor:pointer}
.ah ::selection{background:var(--gold);color:var(--forest)}
.ah .eyebrow{letter-spacing:.32em;text-transform:uppercase;font-size:11px;font-weight:800;color:var(--gold)}
.ah h1,.ah h2{font-family:Fraunces,Georgia,'Times New Roman',serif;font-weight:500;line-height:.98;letter-spacing:-.015em}
.ah h2{font-size:clamp(42px,6.4vw,88px)}.ah h2 em,.ah h1 em{font-style:italic;color:var(--gold);font-weight:400}
.ah .lead{font-size:clamp(16px,1.5vw,20px);line-height:1.65;opacity:.88;max-width:620px}
.ah section{position:relative}
/* SCENE 1 */
.ah .hero{min-height:100vh;min-height:100svh;display:flex;flex-direction:column;justify-content:center;padding:130px clamp(20px,6vw,84px) 70px;overflow:hidden;background:radial-gradient(900px 520px at 72% 88%,rgba(201,162,75,.34),transparent 62%),linear-gradient(180deg,#07150d,var(--forest) 55%,#17301f)}
.ah .hero .glow{position:absolute;left:50%;bottom:-34vw;width:68vw;height:68vw;max-width:900px;max-height:900px;transform:translateX(-50%);border-radius:50%;background:radial-gradient(circle,rgba(232,201,122,.95),rgba(201,162,75,.42) 34%,rgba(127,176,105,.14) 58%,transparent 72%);filter:blur(6px);pointer-events:none}
.ah .hero h1{font-size:clamp(52px,9.2vw,138px);max-width:11ch;position:relative;z-index:2}
.ah .hero h1 .line{display:block;overflow:hidden}.ah .hero h1 .line span{display:inline-block}
.ah .hero .sub{margin-top:30px;position:relative;z-index:2;display:flex;gap:28px;align-items:center;flex-wrap:wrap}
.ah .heroImg{position:absolute;right:clamp(16px,5vw,72px);bottom:9vh;width:min(34vw,460px);height:min(42.5vw,575px);aspect-ratio:4/5;object-fit:cover;border-radius:220px 220px 24px 24px;z-index:1;box-shadow:0 40px 90px rgba(0,0,0,.5)}
.ah .scrollHint{position:absolute;left:clamp(20px,6vw,84px);bottom:34px;z-index:3;font-size:11px;letter-spacing:.3em;text-transform:uppercase;opacity:.75;display:flex;gap:12px;align-items:center}
.ah .scrollHint i{width:52px;height:1px;background:var(--gold);display:block;animation:pulse 2s infinite}
@keyframes pulse{50%{transform:scaleX(.45);opacity:.4}}
/* SCENE 2 */
.ah .reveal{background:linear-gradient(180deg,#17301f,#314d33 45%,var(--cream));color:var(--cream);padding:16vh clamp(20px,6vw,84px)}
.ah .reveal h2{max-width:13ch;position:relative;z-index:2}
.ah .revealGrid{display:grid;grid-template-columns:1.25fr .75fr;gap:22px;margin-top:7vh}
.ah .revealGrid figure{overflow:hidden;border-radius:28px;margin:0}.ah .revealGrid img{width:100%;height:100%;object-fit:cover;transform:scale(1.18)}
.ah .revealGrid .big{height:72vh}.ah .revealGrid .col{display:grid;gap:22px}.ah .revealGrid .col figure{height:calc(36vh - 11px)}
/* SCENE 3 */
.ah .journey{background:var(--cream);color:var(--ink);padding:16vh clamp(20px,6vw,84px)}
.ah .journey .top{display:grid;grid-template-columns:1.2fr .8fr;gap:40px;align-items:end}
.ah .journey .lead{color:var(--muted)}
.ah .cards3{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:8vh}
.ah .card3{border-radius:28px;overflow:hidden;background:#fff;box-shadow:0 24px 60px rgba(23,37,27,.10)}
.ah .card3 .ph{height:340px;overflow:hidden}.ah .card3 img{width:100%;height:100%;object-fit:cover;transition:transform .8s cubic-bezier(.2,.8,.2,1)}
.ah .card3:hover img{transform:scale(1.07)}
.ah .card3 .tx{padding:28px}.ah .card3 h3{font-family:Fraunces,Georgia,serif;font-size:30px;font-weight:550;margin:8px 0 10px}.ah .card3 p{color:var(--muted);line-height:1.65}
.ah .num{font-size:12px;font-weight:800;letter-spacing:.25em;color:var(--moss)}
/* PLATE TOOL */
.ah .plate{background:var(--forest2);padding:15vh clamp(20px,6vw,84px);display:grid;grid-template-columns:1fr 1fr;gap:6vw;align-items:center}
.ah .plateVisual{height:min(480px,86vw);aspect-ratio:1;border-radius:50%;margin:auto;width:min(480px,86vw);position:relative;background:#314d33;background:conic-gradient(var(--leaf) 0 var(--a,0%),var(--gold) var(--a,0%) var(--b,0%),#d98e5f var(--b,0%) var(--c,0%),#8aa899 var(--c,0%) var(--d,0%),rgba(247,240,223,.12) var(--d,0%) 100%);transition:--a .6s;display:grid;place-items:center;box-shadow:0 40px 100px rgba(0,0,0,.35),inset 0 0 0 18px rgba(247,240,223,.08)}
.ah .plateVisual:before{content:"";position:absolute;top:17%;right:17%;bottom:17%;left:17%;inset:17%;border-radius:50%;background:var(--paper)}
.ah .plateVisual b{position:relative;font-family:Fraunces,Georgia,serif;font-size:clamp(26px,3vw,40px);color:var(--ink);text-align:center;padding:20px;font-weight:550}
.ah .toggles{display:flex;flex-wrap:wrap;gap:12px;margin:32px 0}
.ah .toggles button{background:transparent;color:var(--cream);border:1px solid rgba(247,240,223,.4);padding:13px 20px;border-radius:999px;font-weight:700;transition:.3s}
.ah .toggles button.on{background:var(--gold);border-color:var(--gold);color:#1d1605}
.ah #plateMsg{line-height:1.7;opacity:.9;min-height:3.4em}
/* SERVICES */
.ah .services{background:var(--paper);color:var(--ink);padding:16vh clamp(20px,6vw,84px)}
.ah .svc{border-top:1px solid var(--line);padding:34px 6px;display:grid;grid-template-columns:70px 1fr 1.1fr 54px;gap:26px;align-items:center;transition:background .4s,padding .4s;cursor:pointer}
.ah .svc:last-of-type{border-bottom:1px solid var(--line)}
.ah .svc:hover,.ah .svc.open{background:#f1e7d0;padding-inline:22px}
.ah .svc h3{font-family:Fraunces,Georgia,serif;font-size:clamp(30px,3.6vw,50px);font-weight:550}
.ah .svc p{color:var(--muted);line-height:1.65}
.ah .svc .plus{width:48px;height:48px;border:1px solid var(--line);border-radius:50%;display:grid;place-items:center;font-size:24px;transition:.4s}
.ah .svc.open .plus{transform:rotate(45deg);background:var(--moss);color:#fff}
.ah .svcDetail{max-height:0;overflow:hidden;transition:max-height .55s cubic-bezier(.2,.8,.2,1);color:var(--muted);line-height:1.7}
.ah .svcDetail div{padding:0 6px 30px 96px;max-width:820px}
/* HUMAN */
.ah .human{background:linear-gradient(180deg,var(--paper),#e9dfc8);color:var(--ink);padding:15vh clamp(20px,6vw,84px);display:grid;grid-template-columns:.85fr 1.15fr;gap:6vw;align-items:center}
.ah .human .portrait{border-radius:260px 260px 28px 28px;overflow:hidden;box-shadow:0 36px 80px rgba(23,37,27,.22)}
.ah .human .portrait img{width:100%;height:640px;object-fit:cover;object-position:top}
.ah .human blockquote{font-family:Fraunces,Georgia,serif;font-size:clamp(28px,3.4vw,46px);line-height:1.2;margin:28px 0}
.ah .pills{display:flex;flex-wrap:wrap;gap:10px;margin:26px 0}.ah .pills span{border:1px solid var(--line);border-radius:999px;padding:10px 16px;font-weight:700;font-size:13px;background:rgba(255,255,255,.55)}
/* EXPERIENCE */
.ah .exp{background:var(--cream);color:var(--ink);padding:15vh clamp(20px,6vw,84px)}
.ah .steps{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-top:7vh}
.ah .step{background:#fff;border-radius:24px;padding:30px;min-height:250px;box-shadow:0 18px 44px rgba(23,37,27,.08)}
.ah .step b{font-family:Fraunces,Georgia,serif;font-size:52px;color:var(--gold);font-weight:500}
.ah .step h3{margin:16px 0 10px;font-size:19px}.ah .step p{color:var(--muted);line-height:1.65;font-size:15px}
.ah .note{margin-top:28px;color:var(--muted);font-size:14px;line-height:1.7;max-width:820px}
/* FINAL */
.ah .final{background:radial-gradient(900px 560px at 50% 0%,rgba(232,201,122,.55),transparent 65%),linear-gradient(180deg,var(--cream),#dfe8cf);color:var(--ink);padding:17vh clamp(20px,6vw,84px) 10vh;text-align:center}
.ah .final h2{max-width:15ch;margin:18px auto}.ah .final .lead{margin:24px auto;color:var(--muted)}
.ah form{max-width:760px;margin:48px auto 0;background:#fffaf0;background:rgba(255,250,240,.92);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1px solid var(--line);border-radius:30px;padding:clamp(22px,4vw,42px);text-align:left;box-shadow:0 30px 80px rgba(23,37,27,.14)}
.ah .frow{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.ah label{font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--moss);display:block;margin:16px 0 8px}
.ah input,.ah textarea{-webkit-appearance:none;appearance:none;box-shadow:none;width:100%;border:1px solid var(--line);border-radius:14px;padding:15px 16px;font:inherit;background:#fff;color:var(--ink)}
.ah textarea{min-height:110px;resize:vertical}.ah form .cta{width:100%;justify-content:center;margin-top:24px;padding:17px}
.ah .contactRow{display:flex;justify-content:center;gap:14px;flex-wrap:wrap;margin-top:28px}
.ah .waFloat{position:fixed;right:18px;bottom:18px;transform:translateZ(0);-webkit-transform:translateZ(0);z-index:48;background:#1faa55;color:#fff;padding:14px 20px;border-radius:999px;font-weight:800;box-shadow:0 16px 40px rgba(0,0,0,.28)}
/* Hidden only when JS animation is confirmed running (.js-anim). */
.ah.js-anim .revealUp{opacity:0;transform:translateY(46px)}
@media(max-width:900px){
 .ah nav.desk,.ah header .cta{display:none}.ah .burger{display:block}
 .ah .hero{justify-content:flex-end;padding-bottom:110px}.ah .heroImg{width:62vw;height:77.5vw;right:18px;bottom:auto;top:104px;opacity:.92}
 .ah .hero h1{font-size:clamp(48px,14vw,76px);margin-top:46vh}
 .ah .revealGrid,.ah .journey .top,.ah .plate,.ah .human{grid-template-columns:1fr}
 .ah .revealGrid .big{height:52vh}.ah .cards3,.ah .steps{grid-template-columns:1fr}
 .ah .svc{grid-template-columns:44px 1fr 44px}.ah .svc p{grid-column:2}.ah .svcDetail div{padding-left:6px}
 .ah .human .portrait img{height:500px}.ah .frow{grid-template-columns:1fr}
 .ah .card3 .ph{height:260px}
}
.ah .cta{display:inline-flex;align-items:center;justify-content:center;min-height:52px;text-align:center;gap:10px;background:var(--gold);color:#1d1605;font-weight:800;padding:15px 26px;border-radius:999px;text-decoration:none;transition:transform .35s,background .35s;box-shadow:0 16px 36px rgba(201,162,75,.35);border:0}
.ah .cta:hover{transform:translateY(-3px);background:var(--gold2)}
.ah .cta:active{transform:scale(.98)}
.ah .cta.ghost{background:transparent;color:var(--ink);border:1px solid var(--line);box-shadow:none}
.ah .cta.ghost:hover{background:#fff}
.ah{overflow-x:hidden;overflow-x:clip}
.ah h1,.ah h2,.ah h3,.ah p,.ah li{overflow-wrap:break-word}
.ah .journey .eyebrow,.ah .services .eyebrow,.ah .human .eyebrow,.ah .exp .eyebrow,.ah .final .eyebrow{color:#7a5f16}
.ah .journey h2 em,.ah .services h2 em,.ah .human h2 em,.ah .exp h2 em,.ah .final h2 em{color:#9a741f}
.ah .step b{color:#9a741f}
.ah a:focus-visible,.ah button:focus-visible,.ah input:focus-visible,.ah textarea:focus-visible,.ah .svc:focus-visible{outline:3px solid var(--gold2);outline-offset:3px}
.ah .journey :focus-visible,.ah .services :focus-visible,.ah .human :focus-visible,.ah .exp :focus-visible,.ah .final :focus-visible{outline-color:#7a5f16}
.ah .waFloat{display:inline-flex;align-items:center;min-height:48px;background:#0f7a3c;right:14px;bottom:14px;right:max(14px,env(safe-area-inset-right));bottom:max(14px,env(safe-area-inset-bottom))}
.ah input,.ah textarea{font-size:16px;min-height:52px}
.ah .toggles button{min-height:48px}
.ah .toggles button[aria-pressed="true"]{background:var(--gold);border-color:var(--gold);color:#1d1605}
.ah section{padding-left:clamp(20px,6vw,84px);padding-right:clamp(20px,6vw,84px);padding-inline:max(clamp(20px,6vw,84px),calc((100vw - 1440px)/2))}
@media(min-width:641px) and (max-width:1024px){
 .ah .cards3{grid-template-columns:1fr 1fr}
 .ah .steps{grid-template-columns:1fr 1fr}
 .ah .step{min-height:0}
 .ah .human .portrait img{height:520px}
}
@media(max-width:900px){
 .ah .hero{justify-content:flex-start;padding-top:36px;padding-bottom:96px}
 .ah .heroImg{width:min(46vw,230px);height:min(57.5vw,288px);right:16px;top:30px;opacity:.96}
 .ah .hero .eyebrow{max-width:54%;letter-spacing:.2em;line-height:1.7}
 .ah .hero h1{font-size:clamp(42px,12.6vw,68px);margin-top:min(62vw,300px);max-width:100%}
 .ah .hero .sub{gap:20px;margin-top:24px}
 .ah .hero .sub .cta,.ah .plate .cta,.ah .human .cta{width:100%}
 .ah h2{font-size:clamp(34px,9.6vw,52px)}
 .ah .reveal,.ah .journey,.ah .plate,.ah .services,.ah .human,.ah .exp{padding-block:11vh}
 .ah .revealGrid .col figure{height:34vh}
 .ah .human .portrait img{height:min(118vw,480px)}
 .ah .svc{grid-template-columns:36px 1fr 44px;gap:14px;padding:26px 2px}
 .ah .svc:hover,.ah .svc.open{padding-inline:10px}
 .ah .svc h3{font-size:clamp(26px,7vw,34px)}
 .ah .final{padding-bottom:15vh}
 .ah .contactRow{flex-direction:column;align-items:stretch}
 .ah .contactRow .cta{width:100%;overflow-wrap:anywhere}
 .ah .waFloat{padding:12px 18px;font-size:15px}
 .ah .plateVisual{width:min(420px,88vw);height:min(420px,88vw)}
}
@media(max-width:400px){
 .ah .hero h1{font-size:clamp(38px,12.4vw,50px)}
 .ah .eyebrow{font-size:10px;letter-spacing:.18em}
 .ah .card3 .tx{padding:22px}
 .ah .step{padding:24px}
 .ah form{padding:22px 18px;border-radius:24px}
 .ah .toggles button{flex:1 1 44%;padding:13px 12px}
}
@media(max-height:500px) and (orientation:landscape){
 .ah .hero{padding-top:28px;padding-bottom:64px}
 .ah .heroImg{width:min(30vw,300px);height:min(37.5vw,375px);top:20px}
 .ah .hero h1{font-size:clamp(38px,7.5vw,64px);margin-top:0;max-width:62%}
 .ah .hero .eyebrow{max-width:62%}
 .ah .scrollHint{display:none}
}
@media(prefers-reduced-motion:reduce){.ah *{animation:none!important;transition:none!important}.ah .revealUp{opacity:1;transform:none}}
`;

const MARKUP = `<!-- SCENE 1 · Cinematic opening: first light rises through the headline -->
<section class="hero" id="top">
 <div class="glow" id="glow"></div>
 <img class="heroImg" id="heroImg" src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1200&auto=format&fit=crop" alt="Colourful balanced nourish bowl with fresh vegetables">
 <p class="eyebrow">ARGPS Nutritious Lifestyle · Chennai · 100% Online</p>
 <h1 id="heroTitle"><span class="line"><span>Your Health.</span></span><span class="line"><span>Your <em>Lifestyle.</em></span></span><span class="line"><span>Your Transformation.</span></span></h1>
 <div class="sub"><p class="lead">Achieve your health goals with personalized nutrition guidance and practical tips for a balanced lifestyle.</p>
 <a class="cta" href="#contact">Start your journey ↓</a></div>
 <div class="scrollHint" aria-hidden="true"><i></i> Scroll — the light rises</div>
</section>

<!-- SCENE 2 · Nutrition reveal: dark opens into warm natural colour -->
<section class="reveal" id="nutrition">
 <p class="eyebrow revealUp">01 · The Nutrition Reveal</p>
 <h2 class="revealUp">Every healthy choice begins with <em>understanding nutrition.</em></h2>
 <div class="revealGrid">
  <figure class="big"><img data-parallax src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=1800&auto=format&fit=crop" alt="Fresh vegetables and fruits in natural light" loading="lazy"></figure>
  <div class="col">
   <figure><img data-parallax src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1200&auto=format&fit=crop" alt="Shared table of wholesome food" loading="lazy"></figure>
   <figure><img data-parallax src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1200&auto=format&fit=crop" alt="Balanced meal bowl" loading="lazy"></figure>
  </div>
 </div>
</section>

<!-- SCENE 3 · Wellness journey -->
<section class="journey" id="journey">
 <div class="top"><div><p class="eyebrow revealUp">02 · The Wellness Journey</p>
 <h2 class="revealUp">Small changes. Better habits. <em>A healthier lifestyle.</em></h2></div>
 <p class="lead revealUp">Nutrition is not a short course. It is the way an ordinary day is built — what is on the plate, how the morning begins, and what quietly repeats tomorrow.</p></div>
 <div class="cards3">
  <article class="card3 revealUp"><div class="ph"><img src="https://images.unsplash.com/photo-1493770348161-369560ae357d?q=80&w=1200&auto=format&fit=crop" alt="Nourishing breakfast bowl" loading="lazy"></div><div class="tx"><span class="num">MORNING</span><h3>Begin nourished</h3><p>A balanced first meal sets the tone for energy, focus and the choices that follow.</p></div></article>
  <article class="card3 revealUp"><div class="ph"><img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1200&auto=format&fit=crop" alt="Gentle morning movement and stretching" loading="lazy"></div><div class="tx"><span class="num">MOVEMENT</span><h3>Move, gently &amp; often</h3><p>Food and movement work together. Sustainable routines beat extreme ones.</p></div></article>
  <article class="card3 revealUp"><div class="ph"><img src="https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?q=80&w=1200&auto=format&fit=crop" alt="Colourful home-cooked healthy meal" loading="lazy"></div><div class="tx"><span class="num">EVERY DAY</span><h3>Repeat what works</h3><p>Practical tips turn a plan into a pattern your real life can actually hold.</p></div></article>
 </div>
</section>

<!-- Interactive tool: build a balanced plate -->
<section class="plate">
 <div class="plateVisual" id="plateVisual"><b id="plateCenter">Your<br>plate</b></div>
 <div><p class="eyebrow revealUp">Try it · Build a balanced plate</p>
 <h2 class="revealUp" style="margin:16px 0">What is on <em>your plate?</em></h2>
 <p class="lead revealUp">Tap each food group you usually include. A balanced plate is a starting point for a conversation — your needs, preferences and goals decide the rest.</p>
 <div class="toggles" id="toggles">
  <button type="button" aria-pressed="false" data-k="veg">🥦 Vegetables &amp; fruit</button><button type="button" aria-pressed="false" data-k="pro">🥚 Protein</button>
  <button type="button" aria-pressed="false" data-k="grain">🌾 Whole grains</button><button type="button" aria-pressed="false" data-k="fat">🥜 Healthy fats</button>
 </div>
 <p id="plateMsg" aria-live="polite">Nothing selected yet — tap a food group to begin.</p>
 <a class="cta" href="#contact" style="margin-top:18px">Discuss my plate →</a></div>
</section>

<!-- SCENE 4 · Services (only services on the existing website) -->
<section class="services" id="services">
 <p class="eyebrow revealUp">03 · Personalised Guidance</p>
 <h2 class="revealUp" style="margin:16px 0 8vh">Deep dive <em>into wellness.</em></h2>
 <div id="svcList">
  <div class="svc revealUp" tabindex="0" role="button" aria-expanded="false"><span class="num">01</span><h3>Personalized Nutrition</h3><p>Customized meal plans based on your health profile, preferences, and goals.</p><span class="plus">+</span></div>
  <div class="svcDetail"><div>Initial assessment and analysis · Personalized recommendations · Follow-up consultations. Tailored nutrition strategies designed specifically for your body and lifestyle needs.</div></div>
  <div class="svc revealUp" tabindex="0" role="button" aria-expanded="false"><span class="num">02</span><h3>Weight Management</h3><p>Sustainable strategies for achieving and maintaining your ideal weight.</p><span class="plus">+</span></div>
  <div class="svcDetail"><div>Customized weight loss/gain plans · Metabolic assessment · Behavioral strategies — built on sustainable habits, not extreme diets or quick fixes.</div></div>
  <div class="svc revealUp" tabindex="0" role="button" aria-expanded="false"><span class="num">03</span><h3>Health Conditions</h3><p>Specialized nutrition plans for managing health conditions and improving wellness.</p><span class="plus">+</span></div>
  <div class="svcDetail"><div>Diabetes management · Heart health · Digestive wellness, guided by research-backed nutrition advice to help you make informed choices about your diet.</div></div>
 </div>
</section>

<!-- SCENE 5 · Human connection -->
<section class="human" id="about">
 <div class="portrait revealUp"><img src="${PROFILE_URL}" alt="Rithanya Gopinathan, Wellness Consultant" loading="lazy"></div>
 <div><p class="eyebrow revealUp">04 · The Human Connection</p>
 <h2 class="revealUp" style="margin-top:16px">Meet Rithanya <em>Gopinathan.</em></h2>
 <blockquote class="revealUp">“I believe in nourishing both body and mind through balanced nutrition that is sustainable, enjoyable, and tailored to your individual needs.”</blockquote>
 <p class="lead revealUp" style="color:var(--muted)">I'm Rithanya Gopinathan, a Wellness Consultant dedicated to help you achieve a healthier, more balanced lifestyle through personalized nutrition. With a holistic approach to wellness, we'll work together to create a nutrition plan that fits your unique needs, preferences, and goals — all delivered conveniently online.</p>
 <div class="pills revealUp"><span>✓ No extreme diets or quick fixes</span><span>✓ Science-backed nutrition advice</span><span>✓ Sustainable lifestyle changes</span><span>✓ 100% Online — from anywhere</span></div>
 <a class="cta revealUp" href="#contact">Book a consultation</a></div>
</section>

<!-- SCENE 6 · Customer experience (no fabricated testimonials/results) -->
<section class="exp" id="experience">
 <p class="eyebrow revealUp">05 · Customer Experience</p>
 <h2 class="revealUp" style="margin-top:16px">A calmer way <em>to begin.</em></h2>
 <div class="steps">
  <div class="step revealUp"><b>1</b><h3>Initial Consultation</h3><p>We start with a comprehensive assessment of your health history, lifestyle, and goals.</p></div>
  <div class="step revealUp"><b>2</b><h3>Personalized Plan</h3><p>I begin by understanding your daily routine and create a customized nutrition strategy tailored specifically to your needs and your daily routine.</p></div>
  <div class="step revealUp"><b>3</b><h3>Implementation</h3><p>You will receive detailed meal plans, water intake guidance and support to help you put your nutrition plan into action.</p></div>
  <div class="step revealUp"><b>4</b><h3>Ongoing Support</h3><p>Regular check-ins and adjustments ensure you stay on track.</p></div>
 </div>
 <p class="note revealUp"><strong>Important note:</strong> The outcomes are not typical; individual outcomes may vary from person to person. Genuine customer stories will be shared here only with their permission — nothing on this page is a guaranteed result.</p>
</section>

<!-- SCENE 7 · Final daylight -->
<section class="final" id="contact">
 <p class="eyebrow revealUp">06 · Begin</p>
 <h2 class="revealUp">Your journey towards a healthier lifestyle <em>starts here.</em></h2>
 <p class="lead revealUp">Have questions or ready to book a consultation? Reach out and we'll get back to you as soon as possible.</p>
 <form id="enquiry">
  <div class="frow"><div><label for="fname">Name</label><input id="fname" required autocomplete="name" placeholder="Your name"></div>
  <div><label for="fphone">Phone number</label><input id="fphone" type="tel" autocomplete="tel" placeholder="+91 …"></div></div>
  <label for="femail">Email</label><input id="femail" type="email" autocomplete="email" placeholder="you@example.com">
  <label for="fmsg">Message</label><textarea id="fmsg" placeholder="I would like to book a consultation…"></textarea>
  <button class="cta" type="submit">Send on WhatsApp →</button>
  <p class="note" style="text-align:center">This opens WhatsApp with your message ready to send. Nothing is submitted to a server.</p>
 </form>
 <div class="contactRow">
  <a class="cta ghost" href="https://wa.me/918056510590" target="_blank" rel="noopener" aria-label="Chat with ARGPS Nutritious Lifestyle on WhatsApp">WhatsApp +91 80565 10590</a>
  <a class="cta ghost" href="mailto:argpsnutritiouslifestyle25@gmail.com">argpsnutritiouslifestyle25@gmail.com</a>
 </div>
</section>

<a class="waFloat" href="https://wa.me/918056510590?text=Hello%20ARGPS%20Nutritious%20Lifestyle%2C%20I%20would%20like%20to%20book%20a%20consultation." target="_blank" rel="noopener" aria-label="Chat with ARGPS Nutritious Lifestyle on WhatsApp">WhatsApp us</a>`;

export const Home: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const cleanups: Array<() => void> = [];
    const on = (el: Element, ev: string, fn: EventListener) => {
      el.addEventListener(ev, fn);
      cleanups.push(() => el.removeEventListener(ev, fn));
    };

    // Service accordions
    root.querySelectorAll('.svc').forEach((s) => {
      const d = s.nextElementSibling as HTMLElement | null;
      const toggle = () => {
        const open = s.classList.toggle('open'); s.setAttribute('aria-expanded', String(open));
        if (d) d.style.maxHeight = open ? d.scrollHeight + 'px' : '0';
      };
      on(s, 'click', toggle);
      on(s, 'keydown', ((e: KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
      }) as EventListener);
    });

    // Balanced plate tool
    const picked = new Set<string>();
    const plate = root.querySelector('#plateVisual') as HTMLElement | null;
    const msg = root.querySelector('#plateMsg');
    const center = root.querySelector('#plateCenter');
    const notes: Record<string, string> = {
      veg: 'Vegetables & fruit bring colour, fibre and variety.',
      pro: 'Protein supports fullness and everyday strength.',
      grain: 'Whole grains give steady, lasting energy.',
      fat: 'Healthy fats help a meal satisfy and nourish.',
    };
    root.querySelectorAll('#toggles button').forEach((b) => {
      on(b, 'click', () => {
        const k = (b as HTMLElement).dataset.k || '';
        if (picked.has(k)) picked.delete(k); else picked.add(k);
        b.classList.toggle('on'); b.setAttribute('aria-pressed', String(picked.has(k)));
        const order = ['veg', 'pro', 'grain', 'fat'];
        const shares = [40, 25, 25, 10];
        let acc = 0; const stops: number[] = [];
        order.forEach((key, i) => { if (picked.has(key)) acc += shares[i]; stops.push(acc); });
        if (plate) {
          plate.style.setProperty('--a', stops[0] + '%');
          plate.style.setProperty('--b', stops[1] + '%');
          plate.style.setProperty('--c', stops[2] + '%');
          plate.style.setProperty('--d', stops[3] + '%');
        }
        if (center) center.innerHTML = picked.size === 4 ? 'A balanced<br>plate \u2713' : picked.size ? picked.size + ' of 4<br>groups' : 'Your<br>plate';
        if (msg) msg.textContent = !picked.size
          ? 'Nothing selected yet \u2014 tap a food group to begin.'
          : picked.size === 4
            ? 'All four groups are present \u2014 that is the shape of a balanced plate. Your personal portions depend on your body, routine and goals.'
            : [...picked].map((x) => notes[x]).join(' ') + ' What could you add next?';
      });
    });

    // Enquiry form -> WhatsApp (no backend invented; /contact page preserved)
    const form = root.querySelector('#enquiry');
    if (form) on(form, 'submit', ((e: Event) => {
      e.preventDefault();
      const v = (id: string) => (root.querySelector(id) as HTMLInputElement | HTMLTextAreaElement | null)?.value || '';
      const t = 'Hello ARGPS Nutritious Lifestyle, I would like to book a consultation.\nName: ' + v('#fname') +
        '\nPhone: ' + v('#fphone') + '\nEmail: ' + v('#femail') + '\nMessage: ' + v('#fmsg');
      window.open('https://wa.me/918056510590?text=' + encodeURIComponent(t), '_blank');
    }) as EventListener);

    // Cinematic scroll
    const w = window as unknown as { gsap?: any; ScrollTrigger?: any; Lenis?: any };
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ctx: { revert: () => void } | undefined;
    let lenis: { raf: (t: number) => void; on: (e: string, fn: () => void) => void; scrollTo: (el: Element, o: object) => void; destroy: () => void } | undefined;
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
      // Stop pinned scenes jumping when mobile URL bars show/hide.
      w.ScrollTrigger.config({ ignoreMobileResize: true });
      if (w.Lenis && window.matchMedia('(pointer:fine)').matches) {
        lenis = new w.Lenis({ duration: 1.15, smoothWheel: true });
        lenis!.on('scroll', w.ScrollTrigger.update);
        const raf = (t: number) => lenis!.raf(t * 1000);
        gsap.ticker.add(raf);
        gsap.ticker.lagSmoothing(0);
        cleanups.push(() => { gsap.ticker.remove(raf); lenis!.destroy(); });
        root.querySelectorAll('a[href^="#"]').forEach((a) => on(a, 'click', ((e: Event) => {
          const el = root.querySelector(a.getAttribute('href') || '');
          if (el) { e.preventDefault(); lenis!.scrollTo(el, { offset: -70 }); }
        }) as EventListener));
      }
      ctx = gsap.context(() => {
        gsap.from('.hero h1 .line span', { yPercent: 115, duration: 1.25, stagger: 0.14, ease: 'power4.out', delay: 0.15 });
        gsap.from('.hero .sub,.hero .eyebrow', { opacity: 0, y: 26, duration: 1, stagger: 0.15, delay: 0.7, ease: 'power3.out' });
        gsap.from('#heroImg', { clipPath: 'inset(100% 0 0 0)', duration: 1.5, ease: 'power4.out', delay: 0.35 });
        const tl = gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: window.matchMedia('(max-width: 900px)').matches ? '+=65%' : '+=110%', scrub: 1, pin: true, anticipatePin: 1 } });
        tl.to('#glow', { yPercent: -46, scale: 1.25, ease: 'none' }, 0)
          .to('#heroTitle', { yPercent: -16, opacity: 0.12, ease: 'none' }, 0)
          .to('#heroImg', { yPercent: -12, scale: 1.06, ease: 'none' }, 0)
          .to('.hero .sub,.scrollHint', { opacity: 0, ease: 'none' }, 0);
        const par = window.matchMedia('(max-width: 900px)').matches ? 4 : 7;
        gsap.utils.toArray('[data-parallax]').forEach((img: Element) => {
          gsap.fromTo(img, { yPercent: -par }, { yPercent: par, ease: 'none',
            scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: 1 } });
        });
        gsap.utils.toArray('.revealUp').forEach((el: Element) => {
          gsap.to(el, { opacity: 1, y: 0, duration: 1.05, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: window.matchMedia('(pointer: coarse)').matches ? 'top 72%' : 'top 86%' } });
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
      // Watchdog: force anything on screen but still invisible to show.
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
  }, []);

  return (
    <div className="ah" ref={rootRef}>
      <style>{CSS}</style>
      <div dangerouslySetInnerHTML={{ __html: MARKUP }} />
    </div>
  );
};
