import React, { useState } from 'react';
import { ArrowRight, HeartHandshake, Lock, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Logo } from '../ui/Logo';

const SLIDES = [
  {
    image: '/images/hero-desktop.jpg',
    eyebrow: 'Welcome to Mangalya',
    title: 'Find Your Perfect Life Partner',
    subtitle: 'Meaningful Connections. Beautiful Beginnings. Crafted with trust, privacy, and Indian family values.',
    icon: ShieldCheck,
  },
  {
    image: '/images/hero-never-married.jpg',
    eyebrow: 'Two Separate Worlds',
    title: 'Never Married & Second Marriage',
    subtitle: 'Completely independent profiles, search filters, recommendations, and memberships — never mixed.',
    icon: Lock,
  },
  {
    image: '/images/hero-second-marriage.jpg',
    eyebrow: 'Respect & Dignity',
    title: 'Every New Beginning Deserves Grace',
    subtitle: 'Verified workflows, granular photo privacy, and calm consent-first conversations for every family.',
    icon: HeartHandshake,
  },
];

export const MobileWelcome: React.FC = () => {
  const { completeMobileWelcome, loginAsDemo } = useApp();
  const [step, setStep] = useState(0);
  const current = SLIDES[step];
  const Icon = current.icon;

  return (
    <div className="relative flex min-h-[100dvh] flex-col overflow-hidden bg-[#230910] text-[#FFFAF4]">
      <img
        src={current.image}
        alt={current.title}
        className="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#230910]/65 via-[#230910]/30 to-[#230910]/96" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between px-5 pt-safe pt-5">
        <Logo variant="light" />
        <button
          type="button"
          onClick={completeMobileWelcome}
          className="cursor-pointer rounded-full bg-[#FFFAF4]/15 px-3.5 py-1.5 text-xs font-semibold text-[#FFFAF4] backdrop-blur-sm"
        >
          Skip
        </button>
      </div>

      {/* Bottom content */}
      <div className="relative z-10 mt-auto px-6 pb-safe pb-8">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8D4AE]/40 bg-[#FFFAF4]/12 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#E8D4AE] backdrop-blur-sm">
          <Icon className="h-3.5 w-3.5" />
          {current.eyebrow}
        </span>
        <h1 className="mt-4 font-serif text-[38px] font-semibold leading-[1.08] text-[#FFFAF4]">
          {current.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#EFE3D2]/90">{current.subtitle}</p>

        {/* Indicators */}
        <div className="mt-6 flex items-center gap-2">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setStep(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-1.5 cursor-pointer rounded-full transition-all ${
                step === idx ? 'w-8 bg-[#C9A66B]' : 'w-2 bg-[#FFFAF4]/35'
              }`}
            />
          ))}
        </div>

        <div className="mt-6 space-y-2.5">
          {step < SLIDES.length - 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s + 1)}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#C9A66B] py-3.5 text-sm font-bold text-[#231F20]"
            >
              Continue <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={completeMobileWelcome}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#C9A66B] py-3.5 text-sm font-bold text-[#231F20]"
            >
              Get Started <ArrowRight className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              completeMobileWelcome();
              loginAsDemo('never-married');
            }}
            className="w-full cursor-pointer rounded-full border border-[#FFFAF4]/35 bg-[#FFFAF4]/10 py-3 text-xs font-semibold text-[#FFFAF4] backdrop-blur-sm"
          >
            Explore Demo App Instantly
          </button>
        </div>
      </div>
    </div>
  );
};
