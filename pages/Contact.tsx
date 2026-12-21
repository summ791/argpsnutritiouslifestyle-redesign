import React, { useRef } from 'react';
import { ContactForm } from '../components/ContactForm';
import {
  CinematicStyles, PageHero, DriftStrip, FinalCTA, WhatsAppFloat, useCinematic,
} from '../components/Cinematic';

/**
 * Contact — cinematic scroll version. The existing ContactForm
 * (EmailJS, validation, success modal) is preserved untouched and
 * restyled into the forest/cream/gold identity by scoped overrides.
 * Scenes: pinned dark opening -> dawn form scene -> daylight CTA.
 */
const CONTACT_CSS = `
.cin-contact .cin-embed [class~="bg-[#0d9488]"]{background:linear-gradient(160deg,#12291b,#2e5b3e)!important}
.cin-contact .cin-embed button[type="submit"]{background:#c9a24b!important;color:#1d1605!important}
.cin-contact .cin-embed button[type="submit"]:hover{background:#e8c97a!important}
.cin-contact .cin-embed input,.cin-contact .cin-embed textarea{border-radius:14px}
.cin-contact .cin-embed input:focus,.cin-contact .cin-embed textarea:focus{border-color:#c9a24b!important;box-shadow:0 0 0 3px rgba(201,162,75,.25)!important}
.cin-contact .cin-embed input,.cin-contact .cin-embed textarea{font-size:16px;min-height:52px}
.cin-contact .cin-embed button[type="submit"]{min-height:54px}
@media(max-width:640px){.cin-contact .cin-embed [class~="p-6"]{padding:20px!important}}

`;

export const Contact: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  useCinematic(rootRef);

  return (
    <div className="cin cin-contact" ref={rootRef}>
      <CinematicStyles />
      <style>{CONTACT_CSS}</style>

      <PageHero
        eyebrow="Contact · ARGPS Nutritious Lifestyle"
        lines={[<>Get in</>, <><em>Touch.</em></>]}
        lead="Ready to start your wellness journey? Reach out and we'll get back to you as soon as possible."
        image="https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1200&auto=format&fit=crop"
        imageAlt="Shared table of wholesome food"
        hint="Scroll — send a message"
      />

      <section className="scene dawn">
        <p className="eyebrow revealUp">01 · Book a Consultation</p>
        <h2 className="revealUp" style={{ marginTop: 16, maxWidth: '14ch' }}>
          Tell us where <em>you are starting.</em>
        </h2>
        <div className="cin-embed revealUp" style={{ marginTop: '7vh', maxWidth: 1180, marginInline: 'auto' }}>
          <ContactForm />
        </div>
        <p className="note revealUp" style={{ color: 'rgba(23,37,27,.75)', marginInline: 'auto', textAlign: 'center' }}>
          Note: Consultations are by appointment only. Please contact us by filling the
          contact form to schedule.
        </p>
      </section>

      <DriftStrip items={['Chennai', '100% Online', 'By Appointment', 'WhatsApp +91 80565 10590']} />

      <FinalCTA
        eyebrow="02 · Or Reach Out Directly"
        title={<>Your healthier lifestyle <em>starts here.</em></>}
      />
      <WhatsAppFloat />
    </div>
  );
};
