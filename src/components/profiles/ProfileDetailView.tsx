import React, { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Briefcase,
  Check,
  CheckCircle2,
  Flag,
  GraduationCap,
  Heart,
  Home,
  Lock,
  MapPin,
  MessageCircle,
  PhoneCall,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Sun,
  UserCheck,
  Users,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CategoryBadge, DemoTag, VerifiedBadge } from '../ui/Badge';
import { Modal } from '../ui/Modal';
import { ProfilePhoto } from '../ui/ProfilePhoto';

export const ProfileDetailView: React.FC = () => {
  const {
    allProfiles,
    selectedProfileId,
    activeCategory,
    shortlistIds,
    toggleShortlist,
    sendInterest,
    respondToInterest,
    getInterestWith,
    requestContact,
    contactRequests,
    blockProfile,
    reportProfile,
    navigate,
    isMobile,
  } = useApp();

  const [reportOpen, setReportOpen] = useState(false);
  const [blockOpen, setBlockOpen] = useState(false);
  const [reportReason, setReportReason] = useState('Misleading profile information');
  const [reportDetails, setReportDetails] = useState('');

  const profile = allProfiles.find((p) => p.id === selectedProfileId && p.category === activeCategory);

  if (!profile) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h2 className="font-serif text-3xl text-[#231F20]">Profile unavailable in this section</h2>
        <p className="mt-2 text-sm text-[#655C5B]">
          Never Married and Second Marriage profiles are kept strictly separate.
        </p>
        <button
          type="button"
          onClick={() => navigate('search')}
          className="mt-6 cursor-pointer rounded-full bg-[#800020] px-6 py-2.5 text-sm font-semibold text-[#FFFAF4]"
        >
          Back to Matches
        </button>
      </div>
    );
  }

  const isShortlisted = shortlistIds.includes(profile.id);
  const interest = getInterestWith(profile.id);
  const isIncomingPending =
    interest && interest.status === 'pending' && interest.fromProfileId === profile.id;
  const hasContactRequest = contactRequests.some((r) => r.targetProfileId === profile.id);

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    reportProfile(profile.id, reportReason, reportDetails);
    setReportOpen(false);
    setReportDetails('');
  };

  const infoRow = (label: string, value?: string) => (
    <div className="flex flex-col border-b border-[#F2E9DB] py-2.5 last:border-b-0 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-xs font-medium uppercase tracking-wider text-[#7A6F6D]">{label}</span>
      <span className="mt-0.5 text-sm font-semibold text-[#231F20] sm:mt-0 sm:text-right">
        {value || 'Not specified'}
      </span>
    </div>
  );

  return (
    <div className={`min-h-screen bg-[#FFFAF4] ${isMobile ? 'pb-28' : 'pb-20'}`}>
      {/* Top sticky bar */}
      <div className="sticky top-0 z-20 border-b border-[#E9DEC9] bg-[#FFFAF4]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={() => navigate('search')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full px-2 py-1 text-sm font-semibold text-[#231F20] transition hover:text-[#800020]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to profiles</span>
          </button>
          <div className="flex items-center gap-2">
            <CategoryBadge category={profile.category} />
            {profile.isDemo && <DemoTag label="Demo" />}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* LEFT COLUMN: Photo gallery + Action Panel */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-[#E9DEC9] bg-white shadow-luxury lg:sticky lg:top-24">
              <div className="relative aspect-[4/5] w-full bg-[#F5EEE4]">
                <ProfilePhoto profile={profile} className="h-full w-full" />
                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                  {profile.verification.isVerifiedProfile && <VerifiedBadge />}
                  <span className="rounded-full bg-[#231F20]/65 px-2.5 py-0.5 text-[11px] font-semibold text-[#FFFAF4] backdrop-blur-sm">
                    {profile.profileCode}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => toggleShortlist(profile.id)}
                  className={`absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border backdrop-blur-sm transition ${
                    isShortlisted
                      ? 'border-[#C9A66B] bg-[#800020] text-[#FFFAF4]'
                      : 'border-white/50 bg-white/90 text-[#231F20]'
                  }`}
                  aria-label="Toggle shortlist"
                >
                  <Bookmark className={`h-4 w-4 ${isShortlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h1 className="font-serif text-3xl font-semibold text-[#231F20]">
                      {profile.firstName}
                    </h1>
                    <p className="mt-1 text-sm text-[#655C5B]">
                      {profile.age} yrs • {profile.heightLabel} ({profile.heightCm} cm) • {profile.maritalStatus}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#C9A66B]/45 bg-[#FBF6EC] px-3 py-1.5 text-center">
                    <div className="inline-flex items-center gap-1 text-sm font-bold text-[#800020]">
                      <Sparkles className="h-3.5 w-3.5 text-[#C9A66B]" />
                      {profile.matchScore}%
                    </div>
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-[#7D5E29]">
                      Match
                    </div>
                  </div>
                </div>

                <div className="mt-4 space-y-2 text-sm text-[#4E4645]">
                  <p className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4 text-[#9B783D]" /> {profile.education}
                  </p>
                  <p className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-[#9B783D]" /> {profile.occupation}
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#9B783D]" /> {profile.city}, {profile.state}, {profile.country}
                  </p>
                </div>

                {/* Desktop actions */}
                <div className="mt-5 hidden space-y-2.5 md:block">
                  {isIncomingPending ? (
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => respondToInterest(interest!.id, 'accepted')}
                        className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1C5C43] py-3 text-sm font-semibold text-[#FFFAF4] transition hover:bg-[#164A35]"
                      >
                        <Check className="h-4 w-4" /> Accept Interest
                      </button>
                      <button
                        type="button"
                        onClick={() => respondToInterest(interest!.id, 'declined')}
                        className="cursor-pointer rounded-full border border-[#D8CBB8] px-5 py-3 text-sm font-semibold text-[#655C5B] hover:border-[#800020]"
                      >
                        Decline
                      </button>
                    </div>
                  ) : interest?.status === 'accepted' ? (
                    <button
                      type="button"
                      onClick={() => navigate('messages', { chatWith: profile.id })}
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1C5C43] py-3 text-sm font-semibold text-[#FFFAF4] transition hover:bg-[#164A35]"
                    >
                      <MessageCircle className="h-4 w-4" /> Open Private Chat
                    </button>
                  ) : interest ? (
                    <div className="rounded-full bg-[#F7ECEF] py-3 text-center text-sm font-semibold text-[#800020]">
                      Interest Sent — Awaiting Response
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => sendInterest(profile.id)}
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#800020] py-3 text-sm font-semibold text-[#FFFAF4] transition hover:bg-[#5C0017]"
                    >
                      <Heart className="h-4 w-4" /> Send Interest
                    </button>
                  )}

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => toggleShortlist(profile.id)}
                      className="flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#D8CBB8] py-2.5 text-xs font-semibold text-[#231F20] transition hover:border-[#800020]"
                    >
                      <Bookmark className={`h-3.5 w-3.5 ${isShortlisted ? 'fill-[#800020] text-[#800020]' : ''}`} />
                      {isShortlisted ? 'Shortlisted' : 'Shortlist'}
                    </button>
                    <button
                      type="button"
                      onClick={() => requestContact(profile.id)}
                      className="flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#C9A66B] bg-[#FBF6EC] py-2.5 text-xs font-semibold text-[#7D5E29] transition hover:bg-[#F3E9D6]"
                    >
                      <PhoneCall className="h-3.5 w-3.5" />
                      {hasContactRequest ? 'Contact Requested' : 'Request Contact'}
                    </button>
                  </div>
                </div>

                {/* Report & Block */}
                <div className="mt-5 flex items-center justify-between border-t border-[#F2E9DB] pt-4 text-xs font-medium text-[#7A6F6D]">
                  <button
                    type="button"
                    onClick={() => setReportOpen(true)}
                    className="inline-flex cursor-pointer items-center gap-1.5 hover:text-[#800020]"
                  >
                    <Flag className="h-3.5 w-3.5" /> Report Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => setBlockOpen(true)}
                    className="inline-flex cursor-pointer items-center gap-1.5 hover:text-[#800020]"
                  >
                    <ShieldAlert className="h-3.5 w-3.5" /> Block Member
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Detailed sections */}
          <div className="space-y-6 lg:col-span-7">
            {/* About Me */}
            <section className="rounded-3xl border border-[#E9DEC9] bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl font-semibold text-[#231F20]">About {profile.firstName}</h2>
                <span className="text-xs text-[#7A6F6D]">Managed by {profile.createdFor}</span>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-[#4E4645]">{profile.aboutMe}</p>
            </section>

            {/* Second Marriage Specific Details */}
            {profile.category === 'second-marriage' && (
              <section className="rounded-3xl border border-[#C9A66B]/60 bg-[#FBF6EC] p-6 shadow-sm">
                <div className="flex items-center gap-2 text-[#800020]">
                  <UserCheck className="h-5 w-5" />
                  <h2 className="font-serif text-2xl font-semibold">
                    Second Marriage Background & Preferences
                  </h2>
                </div>
                <p className="mt-1 text-xs text-[#7D5E29]">
                  Shared thoughtfully and privately to foster clarity, warmth, and mutual understanding.
                </p>
                <div className="mt-4 divide-y divide-[#E9DEC9]">
                  {infoRow('Previous Marital Status', profile.previousMaritalStatus ?? profile.maritalStatus)}
                  {infoRow(
                    'Children',
                    profile.hasChildren
                      ? `Yes (${profile.childrenCount ?? 1}) — ${profile.childrenLivingWith ?? 'Shared with care'}`
                      : 'No children'
                  )}
                  {infoRow(
                    'Accepts Divorced / Widowed',
                    [
                      profile.partnerAcceptance?.acceptDivorced && 'Divorced',
                      profile.partnerAcceptance?.acceptWidowed && 'Widow / Widower',
                      profile.partnerAcceptance?.acceptSeparated && 'Separated',
                    ]
                      .filter(Boolean)
                      .join(', ') || 'Open to discuss'
                  )}
                  {infoRow('Open to Partner with Children', profile.partnerAcceptance?.acceptWithChildren)}
                  {infoRow('Relocation Preference', profile.partnerAcceptance?.relocationWilling)}
                </div>
                {profile.partnerAcceptance?.notes && (
                  <p className="mt-3 rounded-2xl bg-white/80 p-3.5 text-sm italic text-[#5C5352]">
                    “{profile.partnerAcceptance.notes}”
                  </p>
                )}
              </section>
            )}

            {/* Verification Status */}
            <section className="rounded-3xl border border-[#E9DEC9] bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-[#1C5C43]" />
                  <h2 className="font-serif text-2xl font-semibold text-[#231F20]">Verification Status</h2>
                </div>
                <DemoTag label="Demo Verification" />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  { label: 'Mobile Verified', ok: profile.verification.mobileVerified },
                  { label: 'Email Verified', ok: profile.verification.emailVerified },
                  { label: 'Govt ID Check', ok: profile.verification.idVerified },
                  { label: 'Education Check', ok: profile.verification.educationVerified },
                  { label: 'Employment Check', ok: profile.verification.employmentVerified },
                  { label: 'Photo Moderated', ok: profile.photoModerationStatus === 'approved' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className={`flex items-center gap-2 rounded-2xl border px-3 py-2.5 text-xs font-semibold ${
                      item.ok
                        ? 'border-[#1C5C43]/25 bg-[#F2F9F5] text-[#1C5C43]'
                        : 'border-[#E9DEC9] bg-[#FBF8F3] text-[#8E8482]'
                    }`}
                  >
                    <CheckCircle2 className={`h-4 w-4 shrink-0 ${item.ok ? 'text-[#1C5C43]' : 'text-[#C8BCB0]'}`} />
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Basic Information */}
            <section className="rounded-3xl border border-[#E9DEC9] bg-white p-6 shadow-sm">
              <h2 className="font-serif text-2xl font-semibold text-[#231F20]">Basic Information</h2>
              <div className="mt-3">
                {infoRow('Profile Created For', profile.createdFor)}
                {infoRow('Age & Height', `${profile.age} years, ${profile.heightLabel} (${profile.heightCm} cm)`)}
                {infoRow('Marital Status', profile.maritalStatus)}
                {infoRow('Religion & Community', `${profile.religion} • ${profile.community}`)}
                {infoRow('Mother Tongue', profile.motherTongue)}
                {infoRow('Location', `${profile.city}, ${profile.state}, ${profile.country}`)}
                {infoRow('Contact Details', `${profile.maskedPhone} (Protected — Request to view)`)}
              </div>
            </section>

            {/* Education & Career */}
            <section className="rounded-3xl border border-[#E9DEC9] bg-white p-6 shadow-sm">
              <h2 className="font-serif text-2xl font-semibold text-[#231F20]">Education & Career</h2>
              <div className="mt-3">
                {infoRow('Highest Education', profile.education)}
                {infoRow('Profession', profile.occupation)}
                {infoRow('Sector', profile.occupationCategory)}
                {infoRow('Organisation', profile.employer)}
                {infoRow(
                  'Annual Income',
                  profile.privacy.showIncome ? profile.annualIncome : 'Hidden by member privacy preference'
                )}
              </div>
            </section>

            {/* Family Details */}
            <section className="rounded-3xl border border-[#E9DEC9] bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <Home className="h-5 w-5 text-[#9B783D]" />
                <h2 className="font-serif text-2xl font-semibold text-[#231F20]">Family Details</h2>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4E4645]">{profile.aboutFamily}</p>
              <div className="mt-3">
                {infoRow('Family Type', profile.familyType)}
                {infoRow('Family Values', profile.familyValues)}
                {infoRow('Family Background', profile.familyBackground)}
                {infoRow('Father’s Occupation', profile.fatherOccupation)}
                {infoRow('Mother’s Occupation', profile.motherOccupation)}
                {infoRow('Siblings', profile.siblings)}
              </div>
            </section>

            {/* Lifestyle */}
            <section className="rounded-3xl border border-[#E9DEC9] bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-[#9B783D]" />
                <h2 className="font-serif text-2xl font-semibold text-[#231F20]">Lifestyle & Interests</h2>
              </div>
              <div className="mt-3">
                {infoRow('Dietary Preference', profile.lifestyle.diet)}
                {infoRow('Smoking / Drinking', `${profile.lifestyle.smoking} / ${profile.lifestyle.drinking}`)}
                {infoRow('Languages Known', profile.lifestyle.languagesKnown.join(', '))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {profile.lifestyle.hobbies.map((hobby) => (
                  <span
                    key={hobby}
                    className="rounded-full border border-[#E9DEC9] bg-[#FBF6EC] px-3 py-1 text-xs font-medium text-[#5C5352]"
                  >
                    {hobby}
                  </span>
                ))}
              </div>
            </section>

            {/* Horoscope Information */}
            <section className="rounded-3xl border border-[#E9DEC9] bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sun className="h-5 w-5 text-[#9B783D]" />
                  <h2 className="font-serif text-2xl font-semibold text-[#231F20]">Horoscope Information</h2>
                </div>
                {profile.privacy.horoscopeVisibility !== 'registered' && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#F5EEE4] px-2.5 py-0.5 text-[11px] font-medium text-[#655C5B]">
                    <Lock className="h-3 w-3" /> Restricted
                  </span>
                )}
              </div>
              {profile.privacy.horoscopeVisibility === 'hidden' ? (
                <p className="mt-3 text-sm text-[#655C5B]">
                  {profile.firstName} prefers to share horoscope details privately upon mutual interest.
                </p>
              ) : (
                <div className="mt-3">
                  {infoRow('Rashi', profile.horoscope.rashi)}
                  {infoRow('Nakshatra', profile.horoscope.nakshatra)}
                  {infoRow('Gothram', profile.horoscope.gothram)}
                  {infoRow('Manglik', profile.horoscope.manglik)}
                  {infoRow('Place of Birth', profile.horoscope.birthPlace)}
                </div>
              )}
            </section>

            {/* Partner Preferences */}
            <section className="rounded-3xl border border-[#E9DEC9] bg-white p-6 shadow-sm">
              <h2 className="font-serif text-2xl font-semibold text-[#231F20]">Partner Preferences</h2>
              <p className="mt-2 text-sm text-[#5C5352]">{profile.partnerPreferences.summary}</p>
              <div className="mt-3">
                {infoRow('Preferred Age', `${profile.partnerPreferences.minAge} – ${profile.partnerPreferences.maxAge} years`)}
                {infoRow('Preferred Religion', profile.partnerPreferences.religions.join(', '))}
                {infoRow('Mother Tongues', profile.partnerPreferences.motherTongues.join(', '))}
                {infoRow('Preferred Locations', profile.partnerPreferences.locations.join(', '))}
                {infoRow('Education', profile.partnerPreferences.educationLevels.join(', '))}
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Mobile sticky bottom action bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E9DEC9] bg-[#FFFAF4]/95 px-4 py-3 pb-safe backdrop-blur-md md:hidden">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => requestContact(profile.id)}
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#C9A66B] bg-[#FBF6EC] text-[#7D5E29]"
            aria-label="Request Contact"
          >
            <PhoneCall className="h-4 w-4" />
          </button>
          {isIncomingPending ? (
            <button
              type="button"
              onClick={() => respondToInterest(interest!.id, 'accepted')}
              className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1C5C43] py-3 text-sm font-semibold text-[#FFFAF4]"
            >
              <Check className="h-4 w-4" /> Accept Interest
            </button>
          ) : interest?.status === 'accepted' ? (
            <button
              type="button"
              onClick={() => navigate('messages', { chatWith: profile.id })}
              className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1C5C43] py-3 text-sm font-semibold text-[#FFFAF4]"
            >
              <MessageCircle className="h-4 w-4" /> Message
            </button>
          ) : (
            <button
              type="button"
              onClick={() => sendInterest(profile.id)}
              className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#800020] py-3 text-sm font-semibold text-[#FFFAF4]"
            >
              <Heart className="h-4 w-4" /> {interest ? 'Interest Sent' : 'Send Interest'}
            </button>
          )}
        </div>
      </div>

      {/* Report Modal */}
      <Modal
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        title={`Report ${profile.firstName}`}
        subtitle="Reports are reviewed confidentially by our moderation team."
      >
        <form onSubmit={handleReportSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#655C5B]">Reason</label>
            <select
              value={reportReason}
              onChange={(e) => setReportReason(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#D8CBB8] bg-white px-3.5 py-2.5 text-sm focus:border-[#800020] focus:outline-none"
            >
              <option>Misleading profile information</option>
              <option>Inappropriate photograph or message</option>
              <option>Suspected fake or duplicate profile</option>
              <option>Marital status discrepancy</option>
              <option>Other safety concern</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#655C5B]">Additional Details</label>
            <textarea
              rows={3}
              value={reportDetails}
              onChange={(e) => setReportDetails(e.target.value)}
              placeholder="Share any context that helps our team review this respectfully..."
              className="mt-1.5 w-full rounded-xl border border-[#D8CBB8] bg-white px-3.5 py-2.5 text-sm focus:border-[#800020] focus:outline-none"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setReportOpen(false)}
              className="cursor-pointer rounded-full border border-[#D8CBB8] px-5 py-2 text-sm font-semibold text-[#5C5352]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="cursor-pointer rounded-full bg-[#800020] px-5 py-2 text-sm font-semibold text-[#FFFAF4]"
            >
              Submit Report
            </button>
          </div>
        </form>
      </Modal>

      {/* Block Modal */}
      <Modal
        open={blockOpen}
        onClose={() => setBlockOpen(false)}
        title={`Block ${profile.firstName}?`}
        subtitle="They will no longer appear in your searches, matches, or messages."
      >
        <p className="text-sm text-[#5C5352]">
          You can manage or unblock members anytime from your Privacy Settings.
        </p>
        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setBlockOpen(false)}
            className="cursor-pointer rounded-full border border-[#D8CBB8] px-5 py-2 text-sm font-semibold text-[#5C5352]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              blockProfile(profile.id);
              setBlockOpen(false);
            }}
            className="cursor-pointer rounded-full bg-[#5C0017] px-5 py-2 text-sm font-semibold text-[#FFFAF4]"
          >
            Confirm Block
          </button>
        </div>
      </Modal>
    </div>
  );
};
