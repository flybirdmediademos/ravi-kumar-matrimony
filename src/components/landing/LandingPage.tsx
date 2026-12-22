import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { FAQ_ITEMS, HOW_IT_WORKS_STEPS } from '../../data/content';
import type { MatrimonialCategory } from '../../types/matrimony';
import { DesktopFooter } from '../desktop/DesktopFooter';
import { ProfileCard } from '../profiles/ProfileCard';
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
    userSession,
  } = useApp();

  const [featuredTab, setFeaturedTab] = useState<MatrimonialCategory>(
    userSession?.category ?? 'never-married'
  );
  const [membershipTab, setMembershipTab] = useState<MatrimonialCategory>(
    userSession?.category ?? 'never-married'
  );
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [contactMsg, setContactMsg] = useState({ name: '', email: '', note: '' });

  const activeFeaturedTab: MatrimonialCategory = userSession ? userSession.category : featuredTab;
  const activeMembershipTab: MatrimonialCategory = userSession ? userSession.category : membershipTab;

  // Strictly separated — never mixed in the same grid! Prioritize profiles with photographs.
  const featuredProfiles = [...allProfiles]
    .filter(
      (p) =>
        p.category === activeFeaturedTab &&
        p.approvalStatus === 'approved' &&
        p.isFeatured &&
        (!userSession || p.gender !== userSession.gender)
    )
    .sort((a, b) => (b.photos.length > 0 ? 1 : 0) - (a.photos.length > 0 ? 1 : 0))
    .slice(0, 3);

  const visiblePlans = membershipPlans.filter((p) => p.category === activeMembershipTab);
  const publishedStories = successStories.filter(
    (s) => s.isPublished && (!userSession || s.category === userSession.category)
  );

  const handleEnterSection = (category: MatrimonialCategory) => {
    switchCategory(category, true);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactMsg.name || !contactMsg.email) return;
    showToast('Thank you. Your enquiry has been received by our support team.', 'success');
    setContactMsg({ name: '', email: '', note: '' });
  };

  return (
    <div className="min-h-screen bg-[#FAF7F3] text-[#242021]">
      {/* Mobile-only minimal top bar */}
      <div className="flex items-center justify-between border-b border-[#E5DCD0] bg-white px-4 py-3 md:hidden">
        <Logo onClick={() => navigate(userSession ? 'section-home' : 'landing')} />
        {userSession ? (
          <button
            type="button"
            onClick={() => navigate('section-home')}
            className="cursor-pointer rounded-md bg-[#800020] px-3.5 py-1.5 text-xs font-semibold text-white"
          >
            Open App
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setShowLoginModal(true)}
            className="cursor-pointer rounded-md border border-[#D4C9BC] px-3.5 py-1.5 text-xs font-semibold text-[#800020]"
          >
            Login
          </button>
        )}
      </div>

      {/* EDITORIAL SPLIT HERO — Clean photograph, zero dark fog over faces */}
      <section className="border-b border-[#E5DCD0] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-10 sm:px-6 md:py-14 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
          {/* Left: Clear headline + Two primary matrimonial choices */}
          <div className="lg:col-span-6">
            <h1 className="font-serif text-[38px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#1F1B1C] sm:text-5xl lg:text-[52px]">
              Find Your Perfect Life Partner
            </h1>
            <p className="mt-3 text-base font-medium text-[#800020] sm:text-lg">
              Meaningful Connections. Beautiful Beginnings.
            </p>
            <p className="mt-3 max-w-lg text-[14.5px] leading-relaxed text-[#574F4E]">
              A private, family-trusted Indian matrimonial service with two completely separate spaces — so every profile, search, match, and membership stays focused on your journey.
            </p>

            {/* Primary CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {userSession ? (
                <>
                  <button
                    type="button"
                    onClick={() => navigate('dashboard')}
                    className="cursor-pointer rounded-md bg-[#800020] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#5E0018]"
                  >
                    Go to Dashboard
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('search')}
                    className="cursor-pointer rounded-md border border-[#CFC3B5] bg-white px-7 py-3 text-sm font-semibold text-[#242021] transition hover:border-[#800020] hover:text-[#800020]"
                  >
                    Browse Matches
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => navigate('register')}
                    className="cursor-pointer rounded-md bg-[#800020] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#5E0018]"
                  >
                    Register Free
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowLoginModal(true)}
                    className="cursor-pointer rounded-md border border-[#CFC3B5] bg-white px-7 py-3 text-sm font-semibold text-[#242021] transition hover:border-[#800020] hover:text-[#800020]"
                  >
                    Login
                  </button>
                </>
              )}
            </div>

            {/* Matrimonial Selection Cards — guests see both; logged-in users ONLY see their own section */}
            <div className={`mt-8 grid grid-cols-1 gap-3.5 ${userSession ? 'max-w-sm' : 'sm:grid-cols-2'}`}>
              {(!userSession || userSession.category === 'never-married') && (
                <button
                  type="button"
                  onClick={() => handleEnterSection('never-married')}
                  className="group flex cursor-pointer flex-col overflow-hidden rounded-lg border border-[#E0D6CA] bg-[#FAF7F3] text-left transition hover:border-[#800020]"
                >
                  <div className="relative h-28 w-full overflow-hidden bg-[#EFEAE3]">
                    <img
                      src="/images/hero-never-married.jpg"
                      alt="Never Married matrimony"
                      className="h-full w-full object-cover object-[center_18%] transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif text-[19px] font-semibold text-[#1F1B1C]">
                        Never Married
                      </span>
                      <ArrowRight className="h-4 w-4 text-[#800020] transition-transform group-hover:translate-x-0.5" />
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-[#800020]">Begin Your Forever</p>
                    <p className="mt-1.5 text-[11.5px] leading-snug text-[#615856]">
                      For unmarried men and women seeking their first marriage.
                    </p>
                  </div>
                </button>
              )}

              {(!userSession || userSession.category === 'second-marriage') && (
                <button
                  type="button"
                  onClick={() => handleEnterSection('second-marriage')}
                  className="group flex cursor-pointer flex-col overflow-hidden rounded-lg border border-[#E0D6CA] bg-[#FAF7F3] text-left transition hover:border-[#800020]"
                >
                  <div className="relative h-28 w-full overflow-hidden bg-[#EFEAE3]">
                    <img
                      src="/images/hero-second-marriage.jpg"
                      alt="Second Marriage matrimony"
                      className="h-full w-full object-cover object-[center_16%] transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif text-[19px] font-semibold text-[#1F1B1C]">
                        Second Marriage
                      </span>
                      <ArrowRight className="h-4 w-4 text-[#800020] transition-transform group-hover:translate-x-0.5" />
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-[#7A5B2A]">
                      A Beautiful New Beginning
                    </p>
                    <p className="mt-1.5 text-[11.5px] leading-snug text-[#615856]">
                      Respectful space for divorced, widowed &amp; separated members.
                    </p>
                  </div>
                </button>
              )}
            </div>
          </div>

          {/* Right: Crisp, unobstructed wedding photograph */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-[#E5DCD0] bg-[#EFEAE3]">
              <img
                src="/images/hero-desktop.jpg"
                alt="South Indian bride and groom in traditional wedding attire"
                className="aspect-[4/3] w-full object-cover object-[center_18%] lg:aspect-[5/4]"
              />
            </div>
            <p className="mt-2.5 text-right text-[11.5px] text-[#7A716E]">
              Built for trust, family values, and complete privacy.
            </p>
          </div>
        </div>
      </section>

      {/* SIMPLE HORIZONTAL TRUST LINE (No puffy icon cards) */}
      <section className="border-b border-[#E5DCD0] bg-[#FAF7F3]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-[#E5DCD0] px-4 py-6 sm:px-6 md:grid-cols-4 md:divide-x lg:px-8">
          {[
            { title: 'Separate Sections', desc: 'Never Married & Second Marriage never mix' },
            { title: 'Photo Privacy', desc: 'You decide who can view your photos' },
            { title: 'Profile Verification', desc: 'ID, mobile & education review process' },
            { title: 'Consent-First Chat', desc: 'Messaging opens only after acceptance' },
          ].map((item) => (
            <div key={item.title} className="px-3 py-2 md:px-6 first:md:pl-0 last:md:pr-0">
              <p className="text-[13px] font-semibold text-[#242021]">{item.title}</p>
              <p className="mt-0.5 text-xs text-[#665D5C]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PROFILES */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-18 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E5DCD0] pb-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-[#1F1B1C]">
              Featured {userSession ? (activeFeaturedTab === 'never-married' ? 'Never Married ' : 'Second Marriage ') : ''}Profiles
            </h2>
            <p className="mt-1 text-sm text-[#665D5C]">
              {userSession
                ? `Matches selected exclusively for your ${activeFeaturedTab === 'never-married' ? 'Never Married' : 'Second Marriage'} account.`
                : 'Explore Never Married and Second Marriage profiles separately.'}
            </p>
          </div>

          {!userSession && (
            <div className="flex items-center gap-6" role="tablist">
              {(
                [
                  { id: 'never-married', label: 'Never Married' },
                  { id: 'second-marriage', label: 'Second Marriage' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={featuredTab === tab.id}
                  onClick={() => setFeaturedTab(tab.id)}
                  className={`-mb-[17px] cursor-pointer border-b-2 pb-3 text-sm font-semibold transition ${
                    featuredTab === tab.id
                      ? 'border-[#800020] text-[#800020]'
                      : 'border-transparent text-[#6B6260] hover:text-[#242021]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProfiles.map((profile) => (
            <ProfileCard key={profile.id} profile={profile} />
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <button
            type="button"
            onClick={() => handleEnterSection(activeFeaturedTab)}
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#800020] hover:underline"
          >
            Browse all {activeFeaturedTab === 'never-married' ? 'Never Married' : 'Second Marriage'} profiles
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* HOW IT WORKS — Clean open editorial columns with top rule */}
      <section className="border-y border-[#E5DCD0] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-18 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-[#1F1B1C]">How It Works</h2>
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <div key={step.number} className="border-t border-[#C9A66B] pt-4">
                <p className="font-sans text-xs font-bold tracking-wider text-[#800020] tabular-nums">
                  {step.number}
                </p>
                <h3 className="mt-2 font-serif text-lg font-semibold text-[#1F1B1C]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5C5452]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRIVACY & SAFETY — Flat two-column layout, zero glassmorphic box */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-18 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-3xl font-semibold text-[#1F1B1C]">
              Privacy, Safety &amp; Family Trust
            </h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-[#574F4E]">
              Matrimony is personal. Unlike casual dating apps, your details, photographs, and phone number remain protected until you choose to share them.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#1B5E42]">
              <ShieldCheck className="h-4 w-4" />
              Strict separation between Never Married &amp; Second Marriage
            </div>
          </div>

          <div className="divide-y divide-[#E5DCD0] border-y border-[#E5DCD0] lg:col-span-7">
            {[
              { title: 'Controlled photo visibility', text: 'Keep photos open to section members, accepted matches only, or shortlisted profiles.' },
              { title: 'Protected phone & email', text: 'Contact numbers remain masked until you approve a contact detail request.' },
              { title: 'Legal marriage age checks', text: 'Registration enforces applicable legal age rules (21+ male, 18+ female).' },
              { title: 'Confidential report & block', text: 'Block unwanted profiles instantly or flag concerns directly to our moderation team.' },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-4 py-4">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#800020]" />
                <div>
                  <h3 className="text-sm font-semibold text-[#1F1B1C]">{item.title}</h3>
                  <p className="mt-0.5 text-[13px] text-[#615856]">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUCCESS STORIES — Clean magazine layout */}
      <section className="border-t border-[#E5DCD0] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-18 lg:px-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-serif text-3xl font-semibold text-[#1F1B1C]">
              Stories of Togetherness
            </h2>
            <span className="text-xs text-[#7A716E]">Sample stories for illustration</span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            {publishedStories.map((story) => (
              <article key={story.id} className="flex flex-col">
                <div className="overflow-hidden rounded-lg border border-[#E5DCD0] bg-[#EFEAE3]">
                  <img
                    src={story.image}
                    alt={story.coupleNames}
                    className="photo-natural aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div className="mt-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-2xl font-semibold text-[#1F1B1C]">
                      {story.coupleNames}
                    </h3>
                    <span className="text-xs text-[#756C6A]">
                      {story.category === 'never-married' ? 'Never Married' : 'Second Marriage'} • {story.weddingYear}
                    </span>
                  </div>
                  <p className="mt-2 font-serif text-[16px] italic text-[#800020]">
                    “{story.quote}”
                  </p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#574F4E]">
                    {story.story}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MEMBERSHIP OVERVIEW — Clean flat bordered table/cards, zero black gradient, zero prices */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-18 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E5DCD0] pb-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-[#1F1B1C]">
              {userSession ? `${activeMembershipTab === 'never-married' ? 'Never Married' : 'Second Marriage'} Membership Plans` : 'Membership Plans'}
            </h2>
            <p className="mt-1 text-sm text-[#665D5C]">
              {userSession
                ? `Plans tailored specifically for your ${activeMembershipTab === 'never-married' ? 'Never Married' : 'Second Marriage'} section.`
                : 'Three separate plans for each section. Membership benefits stay within your chosen section.'}
            </p>
          </div>
          {!userSession && (
            <div className="flex items-center gap-6" role="tablist">
              {(
                [
                  { id: 'never-married', label: 'Never Married' },
                  { id: 'second-marriage', label: 'Second Marriage' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={membershipTab === tab.id}
                  onClick={() => setMembershipTab(tab.id)}
                  className={`-mb-[17px] cursor-pointer border-b-2 pb-3 text-sm font-semibold transition ${
                    membershipTab === tab.id
                      ? 'border-[#800020] text-[#800020]'
                      : 'border-transparent text-[#6B6260] hover:text-[#242021]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {visiblePlans.map((plan) => (
            <div
              key={plan.id}
              className={`flex flex-col rounded-lg border bg-white p-6 ${
                plan.recommended ? 'border-[#800020] border-t-4' : 'border-[#E5DCD0]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-serif text-2xl font-semibold text-[#1F1B1C]">{plan.name}</h3>
                {plan.recommended && (
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-[#800020]">
                    Popular
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#615856]">{plan.tagline}</p>

              <div className="my-5 border-y border-[#EFEAE2] py-3">
                <p className="text-sm font-semibold text-[#800020]">Pricing Coming Soon</p>
                <p className="mt-0.5 text-xs text-[#756C6A]">
                  {activeMembershipTab === 'never-married' ? 'Never Married' : 'Second Marriage'} section only
                </p>
              </div>

              <ul className="mb-6 space-y-2.5 text-[13.5px] text-[#3F3837]">
                {plan.benefits
                  .filter((b) => b.included)
                  .slice(0, 4)
                  .map((b) => (
                    <li key={b.label} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#800020]" />
                      <span>{b.label}</span>
                    </li>
                  ))}
              </ul>

              <button
                type="button"
                onClick={() => setShowEnquiryModal(plan)}
                className={`mt-auto w-full cursor-pointer rounded-md py-2.5 text-sm font-semibold transition ${
                  plan.recommended
                    ? 'bg-[#800020] text-white hover:bg-[#5E0018]'
                    : 'border border-[#800020] bg-white text-[#800020] hover:bg-[#F8EFF1]'
                }`}
              >
                Enquire Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ — Clean hairline accordion */}
      <section className="border-t border-[#E5DCD0] bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 md:py-18 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-[#1F1B1C]">
            Frequently Asked Questions
          </h2>
          <div className="mt-6 divide-y divide-[#E5DCD0] border-y border-[#E5DCD0]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left"
                  >
                    <span className="text-[14.5px] font-semibold text-[#242021]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#800020] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-4 pr-8 text-[13.5px] leading-relaxed text-[#5C5452]">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT & SUPPORT — Straightforward open layout */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-18 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-3xl font-semibold text-[#1F1B1C]">
              Contact &amp; Support
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5C5452]">
              Speak with our family support desk for help with profile registration, privacy settings, or upcoming membership plans.
            </p>
            <div className="mt-5 space-y-2.5 text-sm text-[#4A4241]">
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#800020]" /> +91 44 0000 0000
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#800020]" /> support@mangalya.demo
              </p>
            </div>
          </div>

          <form onSubmit={handleContactSubmit} className="space-y-3.5 lg:col-span-7">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                placeholder="Full Name"
                value={contactMsg.name}
                onChange={(e) => setContactMsg((s) => ({ ...s, name: e.target.value }))}
                className="w-full rounded-md border border-[#D4C9BC] bg-white px-4 py-2.5 text-sm focus:border-[#800020] focus:outline-none"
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
                className="w-full rounded-md border border-[#D4C9BC] bg-white px-4 py-2.5 text-sm focus:border-[#800020] focus:outline-none"
              />
            </div>
            <textarea
              id="contact-note"
              name="note"
              rows={3}
              placeholder="How can we help?"
              value={contactMsg.note}
              onChange={(e) => setContactMsg((s) => ({ ...s, note: e.target.value }))}
              className="w-full rounded-md border border-[#D4C9BC] bg-white px-4 py-2.5 text-sm focus:border-[#800020] focus:outline-none"
            />
            <button
              type="submit"
              className="cursor-pointer rounded-md bg-[#800020] px-7 py-2.5 text-sm font-semibold text-white transition hover:bg-[#5E0018]"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      <DesktopFooter />
    </div>
  );
};
