import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Logo } from '../ui/Logo';

const SLIDES = [
  {
    image: '/images/hero-desktop.jpg',
    title: 'Find Your Perfect Life Partner',
    subtitle: 'Meaningful connections built around trust, privacy, and family values.',
    pos: 'object-[center_18%]',
  },
  {
    image: '/images/hero-never-married.jpg',
    title: 'Two Dedicated Spaces',
    subtitle: 'Never Married and Second Marriage stay completely separate — never mixed.',
    pos: 'object-[center_18%]',
  },
  {
    image: '/images/hero-second-marriage.jpg',
    title: 'Every New Beginning Matters',
    subtitle: 'Controlled photo visibility, verified profiles, and respectful conversations.',
    pos: 'object-[center_16%]',
  },
];

export const MobileWelcome: React.FC = () => {
  const { completeMobileWelcome, setShowLoginModal } = useApp();
  const [step, setStep] = useState(0);
  const current = SLIDES[step];

  return (
    <div className="flex min-h-[100dvh] flex-col bg-white text-[#242021]">
      {/* Top natural unobstructed photograph */}
      <div className="relative h-[58dvh] w-full overflow-hidden bg-[#EFEAE3]">
        <img
          src={current.image}
          alt={current.title}
          className={`h-full w-full object-cover ${current.pos} transition-all duration-500`}
        />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/45 to-transparent px-4 pb-6 pt-safe pt-3">
          <Logo variant="light" />
          <button
            type="button"
            onClick={completeMobileWelcome}
            className="cursor-pointer rounded-md bg-white/90 px-3 py-1 text-xs font-semibold text-[#242021]"
          >
            Skip
          </button>
        </div>
      </div>

      {/* Crisp clean bottom onboarding panel */}
      <div className="flex flex-1 flex-col px-6 pb-safe pb-6 pt-6">
        <div className="flex items-center gap-1.5">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setStep(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-1.5 cursor-pointer rounded-full transition-all ${
                step === idx ? 'w-7 bg-[#800020]' : 'w-1.5 bg-[#D8CFC3]'
              }`}
            />
          ))}
        </div>

        <h1 className="mt-4 font-serif text-[30px] font-semibold leading-[1.16] text-[#1F1B1C]">
          {current.title}
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[#5C5452]">{current.subtitle}</p>

        <div className="mt-auto space-y-2.5 pt-6">
          <button
            type="button"
            onClick={() => (step < SLIDES.length - 1 ? setStep((s) => s + 1) : completeMobileWelcome())}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#800020] py-3.5 text-sm font-semibold text-white transition active:scale-[0.99]"
          >
            {step < SLIDES.length - 1 ? 'Continue' : 'Get Started'}
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              completeMobileWelcome();
              setShowLoginModal(true);
            }}
            className="w-full cursor-pointer rounded-lg border border-[#D4C9BC] bg-white py-3 text-sm font-semibold text-[#242021]"
          >
            Already a member? Sign In
          </button>
        </div>
      </div>
    </div>
  );
};
