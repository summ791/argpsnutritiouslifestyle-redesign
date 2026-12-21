import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import {
  CinematicStyles, PageHero, DriftStrip, FinalCTA, WhatsAppFloat, useCinematic,
} from '../components/Cinematic';

const PROFILE_URL = 'https://raw.githubusercontent.com/summ791/argpsnutritiouslifestyle/main/rithanya-profile.jpg';

/**
 * About — cinematic scroll version. All original copy preserved;
 * scenes: pinned dark opening -> mission statement scrub -> dawn
 * parallax reveal -> portrait / about me -> approach -> daylight CTA.
 */
export const About: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  useCinematic(rootRef);

  return (
    <div className="cin" ref={rootRef}>
      <CinematicStyles />

      <PageHero
        eyebrow="About · ARGPS Nutritious Lifestyle"
        lines={[<>About <em>ARGPS</em></>, 'Nutritious', 'Lifestyle.']}
        lead="Personalized nutrition guidance and practical wellness strategies — from Chennai, delivered 100% online."
        image={PROFILE_URL}
        imageAlt="Rithanya Gopinathan, Wellness Consultant"
        hint="Scroll — meet the mission"
      />

      {/* Mission: statement scales into focus as you scroll */}
      <section className="scene forest">
        <p className="eyebrow revealUp">01 · Our Mission</p>
        <p className="bigStatement" style={{ marginTop: 28 }}>
          At ARGPS Nutritious Lifestyle, we are dedicated to help you achieve{' '}
          <em>optimal health</em> through personalized nutrition guidance and practical
          wellness strategies.
        </p>
        <p className="lead revealUp" style={{ marginTop: 34 }}>
          Our approach combines scientific research with traditional wisdom to create
          sustainable, balanced eating habits that nourish both body and mind.
        </p>
      </section>

      {/* Dawn reveal: imagery opens from dark into warm natural colour */}
      <section className="scene dawn">
        <p className="eyebrow revealUp">02 · Nourish Body &amp; Mind</p>
        <h2 className="revealUp" style={{ marginTop: 16, maxWidth: '13ch' }}>
          Balanced eating, <em>built for real life.</em>
        </h2>
        <div className="parallaxGrid">
          <figure className="big">
            <img data-parallax src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=1800&auto=format&fit=crop" alt="Fresh vegetables and fruits in natural light" loading="lazy" />
          </figure>
          <div className="col">
            <figure>
              <img data-parallax src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1200&auto=format&fit=crop" alt="Shared table of wholesome food" loading="lazy" />
            </figure>
            <figure>
              <img data-parallax src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1200&auto=format&fit=crop" alt="Balanced meal bowl" loading="lazy" />
            </figure>
          </div>
        </div>
      </section>

      <DriftStrip items={['Personalized', 'Sustainable', 'Balanced', 'Enjoyable', 'Science-backed']} />

      {/* About me: portrait parallax beside the story */}
      <section className="scene cream">
        <div className="split">
          <div className="arch revealUp">
            <img data-parallax src={PROFILE_URL} alt="Rithanya Gopinathan" loading="lazy" />
          </div>
          <div>
            <p className="eyebrow revealUp">03 · About Me</p>
            <h2 className="revealUp" style={{ marginTop: 16 }}>
              Rithanya <em>Gopinathan.</em>
            </h2>
            <blockquote className="big revealUp">
              “I’m Rithanya Gopinathan, a Wellness Consultant dedicated to help you achieve
              a healthier, more balanced lifestyle through personalized nutrition.”
            </blockquote>
            <p className="lead muted revealUp">
              With a holistic approach to wellness, we’ll work together to create a nutrition
              plan that fits your unique needs, preferences, and goals — all delivered
              conveniently online.
            </p>
            <div className="pills revealUp">
              <span>Rithanya Gopinathan</span>
              <span>Wellness Consultant</span>
              <span>Chennai, Tamil Nadu</span>
              <span>100% Online</span>
            </div>
          </div>
        </div>
      </section>

      {/* My approach */}
      <section className="scene paper">
        <div className="split flip">
          <div>
            <p className="eyebrow revealUp">04 · My Approach</p>
            <h2 className="revealUp" style={{ marginTop: 16 }}>
              Guidance that <em>fits your life.</em>
            </h2>
            <ul className="checkList">
              {[
                ['Personalized nutrition plans', 'tailored to your needs'],
                ['Sustainable lifestyle changes', 'for long-term health'],
              ].map(([title, detail]) => (
                <li key={title} className="revealUp">
                  <span className="tick"><Check size={17} strokeWidth={3} /></span>
                  <div>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link className="cta revealUp" to="/services">Explore services →</Link>
          </div>
          <div className="roundImg revealUp">
            <img data-parallax src="https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?q=80&w=1400&auto=format&fit=crop" alt="Colourful home-cooked healthy meal" loading="lazy" />
          </div>
        </div>
      </section>

      <FinalCTA
        eyebrow="05 · Begin"
        title={<>Your journey towards a healthier lifestyle <em>starts here.</em></>}
      />
      <WhatsAppFloat />
    </div>
  );
};
