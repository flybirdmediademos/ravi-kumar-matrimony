import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Crown,
  Heart,
  Lock,
  Mail,
  MessageSquareHeart,
  Phone,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { FAQ_ITEMS, HOW_IT_WORKS_STEPS } from '../../data/content';
import type { MatrimonialCategory } from '../../types/matrimony';
import { DesktopFooter } from '../desktop/DesktopFooter';
import { ProfileCard } from '../profiles/ProfileCard';
import { DemoTag } from '../ui/Badge';
import { Logo } from '../ui/Logo';

export const LandingPage: React.FC = () => {
  const {
    allProfiles,
    membershipPlans,
    successStories,
    switchCategory,
    navigate,
    setShowLoginModal,
    setShowEnquiryModal,
    showToast,
  } = useApp();

  const [featuredTab, setFeaturedTab] = useState<MatrimonialCategory>('never-married');
  const [membershipTab, setMembershipTab] = useState<MatrimonialCategory>('never-married');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [contactMsg, setContactMsg] = useState({ name: '', email: '', note: '' });

  // Strictly separated — never mixed in the same list!
  const featuredProfiles = allProfiles
    .filter((p) => p.category === featuredTab && p.approvalStatus === 'approved' && p.isFeatured)
    .slice(0, 3);

  const visiblePlans = membershipPlans.filter((p) => p.category === membershipTab);
  const publishedStories = successStories.filter((s) => s.isPublished);

  const handleEnterSection = (category: MatrimonialCategory) => {
    switchCategory(category, true);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactMsg.name || !contactMsg.email) return;
    showToast('Thank you! Our demo concierge received your enquiry.', 'success');
    setContactMsg({ name: '', email: '', note: '' });
  };

  return (
    <div className="min-h-screen bg-[#FFFAF4] text-[#231F20]">
      {/* Mobile-only compact landing top bar */}
      <div className="flex items-center justify-between border-b border-[#E9DEC9] bg-[#FFFAF4]/95 px-4 py-3 backdrop-blur-md md:hidden">
        <Logo onClick={() => navigate('landing')} />
        <button
          type="button"
          onClick={() => setShowLoginModal(true)}
          className="cursor-pointer rounded-full border border-[#D8CBB8] px-3.5 py-1.5 text-xs font-semibold text-[#800020]"
        >
          Login
        </button>
      </div>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#2A0E15]">
        <img
          src="/images/hero-desktop.jpg"
          alt="Joyful South Indian bride and groom in a heritage courtyard"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-70 md:object-[center_30%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2A0E15]/80 via-[#3A0C18]/65 to-[#230910]/92" />

        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 md:pb-24 md:pt-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E8D4AE]/40 bg-[#FFFAF4]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2E0BE] backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#C9A66B]" />
              Trusted Indian Heritage Matrimony
            </span>

            <h1 className="mt-6 font-serif text-[42px] font-semibold leading-[1.08] tracking-tight text-[#FFFAF4] sm:text-6xl lg:text-[68px]">
              Find Your Perfect Life Partner
            </h1>
            <p className="mt-4 font-serif text-xl italic text-[#F0DFBE] sm:text-2xl">
              Meaningful Connections. Beautiful Beginnings.
            </p>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#EFE3D2]/85 sm:text-[15px]">
              Built around trust, privacy, and family values — featuring two completely independent matrimonial experiences so every journey receives the respect it deserves.
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => navigate('register')}
                className="w-full cursor-pointer rounded-full bg-[#C9A66B] px-8 py-3.5 text-sm font-bold text-[#231F20] shadow-gold-glow transition hover:bg-[#D8BA85] sm:w-auto"
              >
                Register Free
              </button>
              <button
                type="button"
                onClick={() => setShowLoginModal(true)}
                className="w-full cursor-pointer rounded-full border border-[#FFFAF4]/50 bg-[#FFFAF4]/10 px-8 py-3.5 text-sm font-semibold text-[#FFFAF4] backdrop-blur-sm transition hover:bg-[#FFFAF4]/20 sm:w-auto"
              >
                Login / Explore Demo
              </button>
            </div>
          </div>

          {/* TWO PROMINENT INTERACTIVE SELECTION CARDS */}
          <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-5 md:mt-16 md:grid-cols-2">
            {/* Section A: Never Married */}
            <button
              type="button"
              onClick={() => handleEnterSection('never-married')}
              className="group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-[#E8D4AE]/45 bg-[#FFFAF4] p-2 text-left shadow-luxury-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A66B]"
            >
              <div className="relative h-48 w-full overflow-hidden rounded-2xl sm:h-52">
                <img
                  src="/images/hero-never-married.jpg"
                  alt="Never Married — traditional Indian silk saree and brass lamp"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2A0E15]/80 via-[#2A0E15]/15 to-transparent" />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-[#800020] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-widest text-[#FFFAF4]">
                  Section A
                </span>
                <div className="absolute bottom-3.5 left-4 right-4">
                  <p className="font-serif text-3xl font-semibold text-[#FFFAF4]">Never Married</p>
                  <p className="text-xs font-medium tracking-wide text-[#F2E0BE]">Begin Your Forever</p>
                </div>
              </div>
              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <p className="text-sm leading-relaxed text-[#5C5352]">
                  Exclusively for unmarried men and women seeking their first marriage — with dedicated listings, family-aligned matchmaking, and separate memberships.
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-[#EFE6D8] pt-3.5">
                  <span className="text-xs font-semibold text-[#800020]">
                    Separate profiles & search
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#800020] px-4 py-1.5 text-xs font-semibold text-[#FFFAF4] transition group-hover:bg-[#5C0017]">
                    Enter <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </button>

            {/* Section B: Second Marriage */}
            <button
              type="button"
              onClick={() => handleEnterSection('second-marriage')}
              className="group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-[#E8D4AE]/45 bg-[#FFFAF4] p-2 text-left shadow-luxury-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A66B]"
            >
              <div className="relative h-48 w-full overflow-hidden rounded-2xl sm:h-52">
                <img
                  src="/images/hero-second-marriage.jpg"
                  alt="Second Marriage — dignified mature Indian couple smiling on a veranda"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2A0E15]/80 via-[#2A0E15]/15 to-transparent" />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-[#5C0017] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-widest text-[#F2E0BE]">
                  Section B
                </span>
                <div className="absolute bottom-3.5 left-4 right-4">
                  <p className="font-serif text-3xl font-semibold text-[#FFFAF4]">Second Marriage</p>
                  <p className="text-xs font-medium tracking-wide text-[#F2E0BE]">
                    A Beautiful New Beginning
                  </p>
                </div>
              </div>
              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <p className="text-sm leading-relaxed text-[#5C5352]">
                  “Every new beginning deserves a beautiful story.” A warm, respectful space exclusively for Divorced, Widow, Widower, and Separated members.
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-[#EFE6D8] pt-3.5">
                  <span className="text-xs font-semibold text-[#7D5E29]">
                    Dignified, compassionate & private
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5C0017] px-4 py-1.5 text-xs font-semibold text-[#FFFAF4] transition group-hover:bg-[#800020]">
                    Enter <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-b border-[#E9DEC9] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4 lg:px-8">
          {[
            { icon: Lock, title: 'Strict Isolation', desc: 'Two separate sections never mixed' },
            { icon: ShieldCheck, title: 'Privacy Controls', desc: 'You control photo & contact access' },
            { icon: UserCheck, title: 'Verified Workflow', desc: 'Admin review & document roadmap' },
            { icon: MessageSquareHeart, title: 'Family Values', desc: 'Respectful, consent-first messaging' },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F7ECEF] text-[#800020]">
                <item.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-sans text-sm font-bold text-[#231F20]">{item.title}</h3>
                <p className="mt-0.5 text-xs text-[#655C5B]">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PROFILES (Strictly toggled by section — never mixed!) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9B783D]">
              Curated Preview
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-[#231F20] sm:text-5xl">
              Featured Matrimonial Profiles
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#655C5B]">
              Browse each section independently. These clearly labelled fictional demo profiles showcase how Mangalya presents authentic details with dignity.
            </p>
          </div>
          <div className="inline-flex rounded-full border border-[#E9DEC9] bg-[#F5EEE4] p-1">
            {(
              [
                { id: 'never-married', label: 'Never Married' },
                { id: 'second-marriage', label: 'Second Marriage' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFeaturedTab(tab.id)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition ${
                  featuredTab === tab.id
                    ? 'bg-[#800020] text-[#FFFAF4] shadow-sm'
                    : 'text-[#5C5352] hover:text-[#800020]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProfiles.map((profile) => (
            <ProfileCard key={profile.id} profile={profile} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => handleEnterSection(featuredTab)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#800020] px-7 py-3 text-sm font-semibold text-[#800020] transition hover:bg-[#800020] hover:text-[#FFFAF4]"
          >
            Explore All {featuredTab === 'never-married' ? 'Never Married' : 'Second Marriage'} Profiles
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="border-y border-[#E9DEC9] bg-[#F7F0E6]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9B783D]">
              A Thoughtful Process
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-[#231F20] sm:text-5xl">
              How Mangalya Works
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-3xl border border-[#E9DEC9] bg-[#FFFAF4] p-6 shadow-sm"
              >
                <span className="font-serif text-4xl font-semibold text-[#C9A66B]">
                  {step.number}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#231F20]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C5352]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRIVACY & SAFETY */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 overflow-hidden rounded-[2rem] border border-[#E9DEC9] bg-[#800020] p-8 text-[#FFFAF4] shadow-luxury-lg lg:grid-cols-12 lg:p-14">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8D4AE]/40 bg-[#FFFAF4]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#E8D4AE]">
              <Lock className="h-3.5 w-3.5" /> Privacy & Trust Architecture
            </span>
            <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
              Designed for Dignity, Discretion & Real Family Trust
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#F5E8CE]/90 sm:text-[15px]">
              Unlike dating apps, Mangalya puts privacy and family comfort first. Our Supabase-compatible database enforces category separation, Row Level Security, and private photo storage policies from the ground up.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-5">
            {[
              { title: 'Photo Visibility Locks', text: 'Share with section members, accepted matches, or shortlisted only.' },
              { title: 'Masked Contact Details', text: 'Phone and email stay hidden until approved contact requests.' },
              { title: 'Legal Age Verification', text: 'Built-in 21+ Male and 18+ Female marriage age checks.' },
              { title: 'Confidential Reporting', text: 'One-tap report, block, and dedicated moderator review queue.' },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E8D4AE]/25 bg-[#FFFAF4]/10 p-4 backdrop-blur-sm"
              >
                <h3 className="font-sans text-sm font-bold text-[#FFFAF4]">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#F2E0BE]/85">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUCCESS STORIES (Clearly labelled sample content) */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-14 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9B783D]">
              Celebrated Unions
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-[#231F20] sm:text-5xl">
              Stories of Togetherness
            </h2>
          </div>
          <DemoTag label="Sample Stories • Fictional Content" />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {publishedStories.map((story) => (
            <article
              key={story.id}
              className="overflow-hidden rounded-3xl border border-[#E9DEC9] bg-white shadow-sm transition hover:shadow-luxury"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={story.image}
                  alt={story.coupleNames}
                  className="h-full w-full object-cover"
                />
                <div className="absolute left-4 top-4 flex gap-2">
                  <span className="rounded-full bg-[#800020] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-[#FFFAF4]">
                    {story.category === 'never-married' ? 'Never Married' : 'Second Marriage'}
                  </span>
                  {story.isSample && <DemoTag subtle label="Sample Story" />}
                </div>
              </div>
              <div className="p-6 sm:p-7">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-serif text-3xl font-semibold text-[#231F20]">
                    {story.coupleNames}
                  </h3>
                  <span className="text-xs font-medium text-[#7A6F6D]">
                    {story.location} • {story.weddingYear}
                  </span>
                </div>
                <p className="mt-3 font-serif text-xl italic text-[#800020]">
                  “{story.quote}”
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#5C5352]">{story.story}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* MEMBERSHIP OVERVIEW (Zero pricing, Pricing Coming Soon & Enquire Now) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9B783D]">
            Independent Memberships
          </p>
          <h2 className="mt-2 font-serif text-4xl font-semibold text-[#231F20] sm:text-5xl">
            Tailored Plans For Each Section
          </h2>
          <p className="mt-3 text-sm text-[#655C5B]">
            Six distinct plans — three for Never Married and three for Second Marriage. Membership benefits remain specific to your chosen section. Pricing will be announced shortly.
          </p>
          <div className="mt-6 inline-flex rounded-full border border-[#E9DEC9] bg-[#F5EEE4] p-1">
            {(
              [
                { id: 'never-married', label: 'Never Married Plans' },
                { id: 'second-marriage', label: 'Second Marriage Plans' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMembershipTab(tab.id)}
                className={`cursor-pointer rounded-full px-5 py-2 text-xs font-semibold transition ${
                  membershipTab === tab.id
                    ? 'bg-[#800020] text-[#FFFAF4] shadow-sm'
                    : 'text-[#5C5352] hover:text-[#800020]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {visiblePlans.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex flex-col rounded-3xl border p-7 transition ${
                plan.tier === 'gold'
                  ? 'border-[#C9A66B] bg-[#FFFAF4] shadow-luxury-lg'
                  : plan.tier === 'premium'
                  ? 'border-[#800020]/30 bg-gradient-to-b from-[#3A0C18] to-[#26070F] text-[#FFFAF4]'
                  : 'border-[#E9DEC9] bg-white shadow-sm'
              }`}
            >
              {plan.recommended && (
                <span className="absolute -top-3 left-6 rounded-full bg-[#C9A66B] px-3 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-[#231F20]">
                  Most Preferred
                </span>
              )}
              <div className="flex items-center justify-between">
                <Crown
                  className={`h-6 w-6 ${
                    plan.tier === 'premium'
                      ? 'text-[#E8D4AE]'
                      : plan.tier === 'gold'
                      ? 'text-[#C9A66B]'
                      : 'text-[#8C8381]'
                  }`}
                />
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                    plan.tier === 'premium'
                      ? 'bg-[#FFFAF4]/15 text-[#E8D4AE]'
                      : 'bg-[#F5EEE4] text-[#655C5B]'
                  }`}
                >
                  {membershipTab === 'never-married' ? 'Never Married' : 'Second Marriage'}
                </span>
              </div>
              <h3 className="mt-4 font-serif text-3xl font-semibold">{plan.name}</h3>
              <p
                className={`mt-2 text-xs leading-relaxed ${
                  plan.tier === 'premium' ? 'text-[#F2E0BE]/85' : 'text-[#655C5B]'
                }`}
              >
                {plan.tagline}
              </p>

              <div
                className={`my-5 rounded-2xl border px-4 py-3 text-center ${
                  plan.tier === 'premium'
                    ? 'border-[#E8D4AE]/30 bg-[#FFFAF4]/10'
                    : 'border-[#E9DEC9] bg-[#FBF6EC]'
                }`}
              >
                <p
                  className={`text-sm font-bold tracking-wide ${
                    plan.tier === 'premium' ? 'text-[#E8D4AE]' : 'text-[#800020]'
                  }`}
                >
                  Pricing Coming Soon
                </p>
                <p
                  className={`mt-0.5 text-[11px] ${
                    plan.tier === 'premium' ? 'text-[#F2E0BE]/70' : 'text-[#7A6F6D]'
                  }`}
                >
                  Payments inactive until launch
                </p>
              </div>

              <ul className="mb-6 space-y-2.5 text-sm">
                {plan.benefits
                  .filter((b) => b.included)
                  .slice(0, 4)
                  .map((b) => (
                    <li key={b.label} className="flex items-start gap-2">
                      <Heart
                        className={`mt-1 h-3.5 w-3.5 shrink-0 ${
                          plan.tier === 'premium' ? 'text-[#E8D4AE]' : 'text-[#800020]'
                        }`}
                      />
                      <span className={plan.tier === 'premium' ? 'text-[#F5EFE6]' : 'text-[#4E4645]'}>
                        {b.label}
                      </span>
                    </li>
                  ))}
              </ul>

              <button
                type="button"
                onClick={() => setShowEnquiryModal(plan)}
                className={`mt-auto w-full cursor-pointer rounded-full py-3 text-sm font-semibold transition ${
                  plan.tier === 'premium'
                    ? 'bg-[#C9A66B] text-[#231F20] hover:bg-[#D8BA85]'
                    : 'bg-[#800020] text-[#FFFAF4] hover:bg-[#5C0017]'
                }`}
              >
                Enquire Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-[#E9DEC9] bg-[#F7F0E6]">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9B783D]">
              Questions & Clarity
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-[#231F20] sm:text-5xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-[#E9DEC9] bg-[#FFFAF4]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-semibold text-[#231F20] sm:text-[15px]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#800020] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#EFE6D8] px-5 py-4 text-sm leading-relaxed text-[#5C5352]">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT & SUPPORT */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="grid grid-cols-1 gap-8 rounded-[2rem] border border-[#E9DEC9] bg-white p-8 shadow-sm lg:grid-cols-12 lg:p-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9B783D]">
              Personal Support
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-[#231F20]">
              Contact & Family Concierge
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C5352]">
              Have questions about registering for yourself or a family member, privacy options, or our upcoming membership launch? Reach out to our team anytime.
            </p>
            <div className="mt-6 space-y-3 text-sm text-[#4E4645]">
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#800020]" /> +91 44 0000 0000 (Sample Desk)
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#800020]" /> concierge@mangalya.demo
              </p>
            </div>
          </div>

          <form onSubmit={handleContactSubmit} className="space-y-4 lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                placeholder="Your Full Name"
                value={contactMsg.name}
                onChange={(e) => setContactMsg((s) => ({ ...s, name: e.target.value }))}
                className="w-full rounded-xl border border-[#D8CBB8] bg-[#FFFAF4] px-4 py-3 text-sm focus:border-[#800020] focus:outline-none"
              />
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="Email Address"
                value={contactMsg.email}
                onChange={(e) => setContactMsg((s) => ({ ...s, email: e.target.value }))}
                className="w-full rounded-xl border border-[#D8CBB8] bg-[#FFFAF4] px-4 py-3 text-sm focus:border-[#800020] focus:outline-none"
              />
            </div>
            <textarea
              id="contact-note"
              name="note"
              rows={3}
              placeholder="How may our family concierge assist you?"
              value={contactMsg.note}
              onChange={(e) => setContactMsg((s) => ({ ...s, note: e.target.value }))}
              className="w-full rounded-xl border border-[#D8CBB8] bg-[#FFFAF4] px-4 py-3 text-sm focus:border-[#800020] focus:outline-none"
            />
            <button
              type="submit"
              className="cursor-pointer rounded-full bg-[#800020] px-7 py-3 text-sm font-semibold text-[#FFFAF4] transition hover:bg-[#5C0017]"
            >
              Send Enquiry (Demo)
            </button>
          </form>
        </div>
      </section>

      <DesktopFooter />
    </div>
  );
};
