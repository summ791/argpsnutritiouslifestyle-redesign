import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { User, Scale, HeartPulse, Check } from 'lucide-react';
import {
  CinematicStyles, PageHero, DriftStrip, FinalCTA, WhatsAppFloat, useCinematic,
} from '../components/Cinematic';

/**
 * Services — cinematic scroll version. Only the three real services,
 * with all original descriptions, checklists, the four-step journey and
 * the important note preserved exactly.
 * Scenes: pinned dark opening -> three service cards rise over dawn ->
 * each service as an alternating parallax scene -> journey steps ->
 * important note -> daylight CTA.
 */
const SERVICES = [
  {
    icon: User,
    title: 'Personalized Nutrition',
    text: 'Customized meal plans based on your health profile, preferences, and goals.',
    items: ['Initial assessment and analysis', 'Personalized recommendations', 'Follow-up consultations'],
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1400&auto=format&fit=crop',
    alt: 'Colourful balanced nourish bowl with fresh vegetables',
  },
  {
    icon: Scale,
    title: 'Weight Management',
    text: 'Sustainable strategies for achieving and maintaining your ideal weight.',
    items: ['Customized weight loss/gain plans', 'Metabolic assessment', 'Behavioral strategies'],
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1400&auto=format&fit=crop',
    alt: 'Gentle morning movement and stretching',
  },
  {
    icon: HeartPulse,
    title: 'Health Conditions',
    text: 'Specialized nutrition plans for managing health conditions and improving wellness.',
    items: ['Diabetes management', 'Heart health', 'Digestive wellness'],
    image: 'https://images.unsplash.com/photo-1493770348161-369560ae357d?q=80&w=1400&auto=format&fit=crop',
    alt: 'Nourishing breakfast bowl',
  },
];

const STEPS = [
  ['01', 'Initial Consultation', 'We start with a comprehensive assessment of your health history, lifestyle, and goals.'],
  ['02', 'Personalized Plan', 'I begin by understanding your daily routine meal plan and I create a customized nutrition strategy tailored specifically to your needs and your daily routine.'],
  ['03', 'Implementation', 'Based on that, you will receive detailed meal plans, water intake and support to help you put your nutrition plan into action.'],
  ['04', 'Ongoing Support', 'Regular check-ins and adjustments ensure you stay on track and achieve lasting results.'],
];

export const Services: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  useCinematic(rootRef);

  return (
    <div className="cin" ref={rootRef}>
      <CinematicStyles />

      <PageHero
        eyebrow="Services · ARGPS Nutritious Lifestyle"
        lines={[<>Our</>, <><em>Services.</em></>]}
        lead="Tailored nutrition programs designed to meet your unique health goals and lifestyle needs."
        image="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1200&auto=format&fit=crop"
        imageAlt="Balanced meal bowl"
        hint="Scroll — explore guidance"
      />

      {/* The three services as rising cards over the dawn gradient */}
      <section className="scene dawn">
        <p className="eyebrow revealUp">01 · Personalised Guidance</p>
        <h2 className="revealUp" style={{ marginTop: 16, maxWidth: '14ch' }}>
          Three paths, <em>one healthier lifestyle.</em>
        </h2>
        <div className="cards3">
          {SERVICES.map((s, i) => (
            <article className="card3 revealUp" key={s.title}>
              <div className="ph"><img src={s.image} alt={s.alt} loading="lazy" /></div>
              <div className="tx">
                <span className="num">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul>
                  {s.items.map((item) => (
                    <li key={item}><Check size={17} strokeWidth={2.5} />{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <DriftStrip items={['Personalized Nutrition', 'Weight Management', 'Health Conditions']} />

      {/* Each service in depth: alternating parallax scenes */}
      {SERVICES.map((s, i) => {
        const Icon = s.icon;
        const flip = i % 2 === 1;
        return (
          <section className={`scene ${i % 2 ? 'paper' : 'cream'}`} key={s.title}>
            <div className={`split${flip ? ' flip' : ''}`}>
              {flip ? (
                <>
                  <div>
                    <p className="eyebrow revealUp">0{i + 2} · Service</p>
                    <h2 className="revealUp" style={{ marginTop: 16 }}>{s.title}</h2>
                    <p className="lead muted revealUp" style={{ marginTop: 22 }}>{s.text}</p>
                    <ul className="checkList">
                      {s.items.map((item) => (
                        <li key={item} className="revealUp">
                          <span className="tick"><Check size={17} strokeWidth={3} /></span>
                          <div><h3>{item}</h3></div>
                        </li>
                      ))}
                    </ul>
                    <Link className="cta revealUp" to="/contact">Book a consultation →</Link>
                  </div>
                  <div className="roundImg revealUp">
                    <img data-parallax src={s.image} alt={s.alt} loading="lazy" />
                  </div>
                </>
              ) : (
                <>
                  <div className="roundImg revealUp">
                    <img data-parallax src={s.image} alt={s.alt} loading="lazy" />
                  </div>
                  <div>
                    <p className="eyebrow revealUp">0{i + 2} · Service</p>
                    <h2 className="revealUp" style={{ marginTop: 16 }}>{s.title}</h2>
                    <p className="lead muted revealUp" style={{ marginTop: 22 }}>{s.text}</p>
                    <ul className="checkList">
                      {s.items.map((item) => (
                        <li key={item} className="revealUp">
                          <span className="tick"><Icon size={16} strokeWidth={2.5} /></span>
                          <div><h3>{item}</h3></div>
                        </li>
                      ))}
                    </ul>
                    <Link className="cta revealUp" to="/contact">Book a consultation →</Link>
                  </div>
                </>
              )}
            </div>
          </section>
        );
      })}

      {/* How it works */}
      <section className="scene forest">
        <p className="eyebrow revealUp">How It Works</p>
        <h2 className="revealUp" style={{ marginTop: 16 }}>
          Your journey to <em>better health.</em>
        </h2>
        <p className="lead revealUp" style={{ marginTop: 22 }}>
          A simple, structured approach to achieve your nutrition goals.
        </p>
        <div className="steps">
          {STEPS.map(([n, title, text]) => (
            <div className="step revealUp" key={n}>
              <b>{n}</b>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <p className="note revealUp" style={{ color: 'rgba(247,240,223,.75)' }}>
          <strong>Important Note:</strong> The outcomes are not typical; Individual outcomes
          may vary from person to person.
        </p>
      </section>

      <FinalCTA
        eyebrow="Begin"
        title={<>Ready when <em>you are.</em></>}
      />
      <WhatsAppFloat />
    </div>
  );
};
