import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CinematicStyles, PageHero, FinalCTA, WhatsAppFloat, useCinematic,
} from '../components/Cinematic';
import { useNavigate } from 'react-router-dom';
import type { User } from '@supabase/supabase-js';
import {
  getCurrentUser,
  ensureAppUserProfile,
  isProfileComplete,
  updateAuthProfile,
  upsertAppUserProfile,
  type AppUserProfile,
} from '../services/auth';

export const Onboarding: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<AppUserProfile | null>(null);
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  useCinematic(rootRef, [loading]);

  const canSubmit = useMemo(() => {
    return fullName.trim().length > 0 && Number(age) > 0;
  }, [fullName, age]);

  useEffect(() => {
    let isMounted = true;
    const load = async () => {
      const { data, error } = await getCurrentUser();
      if (!isMounted) return;

      if (error || !data.user) {
        navigate('/courses');
        return;
      }

      setUser(data.user);
      const { profile: storedProfile, error: profileError } = await ensureAppUserProfile(data.user);
      if (!isMounted) return;

      if (profileError) {
        setErrorMessage(profileError.message);
        setLoading(false);
        return;
      }

      setProfile(storedProfile);
      if (isProfileComplete(storedProfile)) {
        navigate('/courses');
        return;
      }

      if (storedProfile) {
        if (storedProfile.full_name) {
          setFullName(storedProfile.full_name);
        }
        if (typeof storedProfile.age === 'number') {
          setAge(String(storedProfile.age));
        }
      }
      setLoading(false);
    };

    void load();
    return () => { isMounted = false; };
  }, [navigate]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');
    if (!user) {
      setErrorMessage('Unable to identify user session.');
      return;
    }

    if (!canSubmit) {
      setErrorMessage('Please enter your full name and age.');
      return;
    }

    setSaving(true);

    const { error: authError } = await updateAuthProfile({
      fullName: fullName.trim(),
    });
    if (authError) {
      setErrorMessage(authError.message);
      setSaving(false);
      return;
    }

    const now = new Date().toISOString();
    const profilePayload = {
      id: user.id,
      email: user.email ?? null,
      full_name: fullName.trim(),
      age: Number(age),
      password_setup: profile?.password_setup ?? true,
      created_at: profile?.created_at ?? now,
    };

    const { error: dbError } = await upsertAppUserProfile(profilePayload);
    if (dbError) {
      setErrorMessage(dbError.message);
      setSaving(false);
      return;
    }

    setSuccessMessage('Onboarding completed successfully. Redirecting to courses...');
    setTimeout(() => navigate('/courses'), 900);
  };

  if (loading) {
    return (
      <div className="cin" ref={rootRef}>
        <CinematicStyles />
        <section className="cin-hero short">
          <div className="cin-glow" />
          <p className="eyebrow">Welcome to ARGPS</p>
          <h1><span className="line"><span>One <em>moment…</em></span></span></h1>
          <div className="sub"><p className="lead">Loading your onboarding experience...</p></div>
        </section>
      </div>
    );
  }

  return (
    <div className="cin" ref={rootRef}>
      <CinematicStyles />
      <PageHero
        short
        eyebrow="Welcome to ARGPS"
        lines={[<>Complete your</>, <><em>profile.</em></>]}
        lead="Finish onboarding to access courses and save your learning progress."
        image="https://images.unsplash.com/photo-1493770348161-369560ae357d?q=80&w=1200&auto=format&fit=crop"
        imageAlt="Nourishing breakfast bowl"
        hint="Scroll — complete your profile"
      />
      <section className="scene dawn">
      <div className="formCard revealUp" style={{ maxWidth: 760, marginInline: 'auto' }}>
        <div className="mb-6 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-600">Welcome to ARGPS</p>
          <h2 className="mt-3" style={{ fontSize: 'clamp(30px,4vw,44px)' }}>Complete your profile</h2>
          <p className="mt-3 text-sm leading-6 text-gray-600">
            Finish onboarding to access courses and save your learning progress.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="full-name" className="block text-sm font-semibold text-gray-700 mb-2">
              Full Name
            </label>
            <input
              id="full-name"
              type="text"
              value={fullName}
              onChange={event => setFullName(event.target.value)}
              required
              placeholder="Your full name"
              autoComplete="name"
              className="min-h-[52px] w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-base outline-none transition-colors focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
            />
          </div>

          <div>
            <label htmlFor="age" className="block text-sm font-semibold text-gray-700 mb-2">
              Age
            </label>
            <input
              id="age"
              type="number"
              min="1"
              value={age}
              onChange={event => setAge(event.target.value)}
              required
              placeholder="Your age"
              inputMode="numeric"
              autoComplete="off"
              className="min-h-[52px] w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-base outline-none transition-colors focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
            />
          </div>

          {errorMessage && (
            <div role="alert" className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{errorMessage}</div>
          )}
          {successMessage && (
            <div role="status" className="rounded-2xl bg-green-50 px-4 py-3 text-sm text-green-700">{successMessage}</div>
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={saving || !canSubmit}
              className="cta w-full justify-center disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {saving ? 'Saving profile...' : 'Complete Onboarding'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/courses')}
              className="cta ghost w-full justify-center sm:w-auto"
            >
              Back to Courses
            </button>
          </div>
        </form>
      </div>
      </section>
      <FinalCTA
        eyebrow="Need Help?"
        title={<>Questions? <em>Reach out.</em></>}
        lead="Consultations are by appointment only, 100% online from Chennai."
      />
      <WhatsAppFloat />
    </div>
  );
};
