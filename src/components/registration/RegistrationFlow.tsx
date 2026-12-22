import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lock,
  ShieldCheck,
  Smartphone,
  Upload,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { FILTER_OPTIONS } from '../../data/content';
import { calculateAgeFromDob, cmToFeetLabel, isLegalMarriageAge } from '../../services/storage';
import type {
  MatrimonialProfile,
  ProfileCreatedFor,
  RegistrationFormState,
  SecondMarriageStatus,
} from '../../types/matrimony';
import { DemoTag } from '../ui/Badge';

const STEPS = [
  'Section',
  'Basic & OTP',
  'Personal',
  'Family',
  'Preferences',
  'Photos & Privacy',
  'Review',
];

export const RegistrationFlow: React.FC = () => {
  const { activeCategory, registerDemoProfile, navigate, showToast } = useApp();
  const [step, setStep] = useState(0);
  const [otpInput, setOtpInput] = useState('');
  const [otpSent, setOtpSent] = useState(false);

  const [form, setForm] = useState<RegistrationFormState>({
    category: activeCategory,
    createdFor: 'Self',
    fullName: '',
    gender: 'Female',
    dateOfBirth: '1997-06-15',
    mobile: '',
    email: '',
    otpVerified: false,
    religion: 'Hindu',
    community: 'Brahmin - Iyer',
    motherTongue: 'Tamil',
    maritalStatus: activeCategory === 'never-married' ? 'Never Married' : 'Divorced',
    heightCm: 165,
    country: 'India',
    state: 'Tamil Nadu',
    city: 'Chennai',
    education: 'M.S. / Masters',
    occupation: 'Software Engineer',
    annualIncome: '₹20–30 Lakhs p.a.',
    previousMaritalStatus: 'Divorced',
    hasChildren: false,
    childrenCount: 0,
    childrenLivingWith: 'Living with me',
    acceptWithChildren: 'Open to Discuss',
    partnerAcceptanceNotes: '',
    familyType: 'Nuclear',
    familyBackground: 'Upper Middle Class',
    familyValues: 'Moderate',
    aboutFamily: '',
    prefAgeMin: activeCategory === 'never-married' ? 25 : 32,
    prefAgeMax: activeCategory === 'never-married' ? 32 : 45,
    prefReligion: 'Hindu',
    prefMotherTongue: 'Tamil',
    prefLocation: 'Chennai, Bengaluru',
    prefEducation: 'Bachelors / Masters',
    prefAbout: '',
    uploadedPhotoPreviews: [],
    photoVisibility: 'registered',
    contactVisibility: 'accepted',
    horoscopeVisibility: 'registered',
    consentAccepted: false,
  });

  const age = calculateAgeFromDob(form.dateOfBirth);
  const legalAgeOk = isLegalMarriageAge(form.dateOfBirth, form.gender);

  const completionPercent = useMemo(() => {
    let score = 15;
    if (form.fullName.trim()) score += 10;
    if (form.mobile.trim() && form.email.trim()) score += 10;
    if (form.otpVerified) score += 10;
    if (form.city.trim() && form.education.trim()) score += 15;
    if (form.aboutFamily.trim()) score += 10;
    if (form.prefAbout.trim()) score += 10;
    if (form.uploadedPhotoPreviews.length > 0) score += 10;
    if (form.consentAccepted) score += 10;
    return Math.min(100, score);
  }, [form]);

  const inputCls =
    'mt-1.5 w-full rounded-xl border border-[#D8CBB8] bg-[#FFFAF4] px-3.5 py-2.5 text-sm text-[#231F20] focus:border-[#800020] focus:outline-none';
  const labelCls = 'block text-xs font-bold uppercase tracking-wider text-[#655C5B]';

  const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []).slice(0, 3);
    const urls = files.map((file) => URL.createObjectURL(file));
    setForm((prev) => ({ ...prev, uploadedPhotoPreviews: [...prev.uploadedPhotoPreviews, ...urls].slice(0, 4) }));
  };

  const handleSendOtp = () => {
    if (form.mobile.replace(/\D/g, '').length < 10) {
      showToast('Please enter a valid 10-digit mobile number first.', 'warning');
      return;
    }
    setOtpSent(true);
    showToast('Simulated OTP sent! Enter 123456 to verify.', 'info');
  };

  const handleVerifyOtp = () => {
    if (otpInput.trim() === '123456') {
      setForm((prev) => ({ ...prev, otpVerified: true }));
      showToast('Mobile number verified (Demo)!', 'success');
    } else {
      showToast('Enter demo code 123456 to complete OTP preview.', 'warning');
    }
  };

  const canProceed = () => {
    if (step === 1) {
      if (!form.fullName.trim() || !form.email.trim()) {
        showToast('Please fill in your full name and email address.', 'warning');
        return false;
      }
      if (!legalAgeOk) {
        showToast(
          `Minimum legal marriage age in India is ${form.gender === 'Male' ? '21' : '18'} years.`,
          'warning'
        );
        return false;
      }
    }
    return true;
  };

  const handleSubmit = () => {
    if (!form.consentAccepted) {
      showToast('Please accept the privacy & truthfulness consent before submitting.', 'warning');
      return;
    }
    const firstName = form.fullName.trim().split(' ')[0] || 'Member';
    const newProfile: MatrimonialProfile = {
      id: `demo-reg-${Date.now()}`,
      profileCode: form.category === 'never-married' ? `MG-NM-${Math.floor(1100 + Math.random() * 800)}` : `MG-SM-${Math.floor(2100 + Math.random() * 800)}`,
      category: form.category,
      createdFor: form.createdFor,
      firstName,
      fullName: form.fullName.trim(),
      gender: form.gender,
      dateOfBirth: form.dateOfBirth,
      age,
      heightCm: form.heightCm,
      heightLabel: cmToFeetLabel(form.heightCm),
      religion: form.religion,
      community: form.community,
      motherTongue: form.motherTongue,
      maritalStatus: form.category === 'never-married' ? 'Never Married' : form.maritalStatus,
      country: form.country,
      state: form.state,
      city: form.city,
      education: form.education,
      educationLevel: 'Masters',
      occupation: form.occupation,
      occupationCategory: 'Software & Technology',
      annualIncome: form.annualIncome,
      incomeBand: '20-35L',
      aboutMe: `Newly registered ${form.category === 'never-married' ? 'Never Married' : 'Second Marriage'} profile looking for a meaningful, family-oriented connection.`,
      familyType: form.familyType,
      familyBackground: form.familyBackground,
      familyValues: form.familyValues,
      aboutFamily: form.aboutFamily || 'Warm, family-oriented background.',
      fatherOccupation: 'Shared on connection',
      motherOccupation: 'Shared on connection',
      siblings: 'Shared on connection',
      lifestyle: {
        diet: 'Vegetarian',
        smoking: 'No',
        drinking: 'No',
        hobbies: ['Family Time', 'Travel'],
        languagesKnown: [form.motherTongue, 'English'],
      },
      horoscope: {
        rashi: 'To be shared privately',
        nakshatra: 'To be shared privately',
      },
      partnerPreferences: {
        minAge: form.prefAgeMin,
        maxAge: form.prefAgeMax,
        minHeightCm: 155,
        maxHeightCm: 190,
        religions: [form.prefReligion],
        communities: ['Open to respectful families'],
        motherTongues: [form.prefMotherTongue],
        locations: [form.prefLocation],
        educationLevels: ['Masters', 'Bachelors'],
        occupations: ['Any'],
        summary: form.prefAbout || 'Looking for mutual respect, kindness, and family warmth.',
      },
      ...(form.category === 'second-marriage'
        ? {
            previousMaritalStatus: form.previousMaritalStatus,
            hasChildren: form.hasChildren,
            childrenCount: form.childrenCount,
            childrenLivingWith: form.hasChildren ? form.childrenLivingWith : undefined,
            partnerAcceptance: {
              acceptDivorced: true,
              acceptWidowed: true,
              acceptSeparated: false,
              acceptWithChildren: form.acceptWithChildren ?? 'Open to Discuss',
              relocationWilling: 'Open to Discuss',
              notes: form.partnerAcceptanceNotes,
            },
          }
        : {}),
      photos: form.uploadedPhotoPreviews,
      photoModerationStatus: 'pending',
      maskedPhone: `+91 ${form.mobile.slice(0, 5) || '98000'} •••••`,
      maskedEmail: `${form.email.slice(0, 2)}••••@example.in`,
      approvalStatus: 'pending',
      verification: {
        mobileVerified: form.otpVerified,
        emailVerified: true,
        idVerified: false,
        educationVerified: false,
        employmentVerified: false,
        isVerifiedProfile: false,
      },
      privacy: {
        photoVisibility: form.photoVisibility,
        contactVisibility: form.contactVisibility,
        horoscopeVisibility: form.horoscopeVisibility,
        showIncome: true,
        showLastActive: true,
        profilePaused: false,
      },
      isFeatured: false,
      isDemo: true,
      completionPercent,
      matchScore: 85,
      joinedAt: new Date().toISOString().slice(0, 10),
      lastActive: 'Active now',
    };

    registerDemoProfile(newProfile);
  };

  return (
    <div className="min-h-screen bg-[#FFFAF4] px-4 py-8 pb-24 sm:px-6 lg:py-12">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate('landing')}
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#5C5352] hover:text-[#800020]"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          <DemoTag label="Demo Registration Flow" />
        </div>

        {/* Header + Completion Bar */}
        <div className="rounded-3xl border border-[#E9DEC9] bg-white p-6 shadow-luxury sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9B783D]">
                Step {step + 1} of {STEPS.length} — {STEPS[step]}
              </p>
              <h1 className="mt-1 font-serif text-3xl font-semibold text-[#231F20] sm:text-4xl">
                Create Your Matrimonial Profile
              </h1>
            </div>
            <div className="min-w-[140px] rounded-2xl border border-[#E9DEC9] bg-[#FBF6EC] p-3 text-center">
              <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#7D5E29]">Completion</p>
              <p className="font-serif text-2xl font-semibold text-[#800020]">{completionPercent}%</p>
            </div>
          </div>

          {/* Step pills */}
          <div className="mt-5 flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {STEPS.map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => idx <= step && setStep(idx)}
                className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                  idx === step
                    ? 'bg-[#800020] text-[#FFFAF4]'
                    : idx < step
                    ? 'cursor-pointer bg-[#F7ECEF] text-[#800020]'
                    : 'bg-[#F5EEE4] text-[#9E9390]'
                }`}
              >
                {idx + 1}. {label}
              </button>
            ))}
          </div>

          {/* STEP CONTENT */}
          <div className="mt-7">
            {step === 0 && (
              <div className="space-y-4">
                <p className="text-sm text-[#5C5352]">
                  Choose your dedicated matrimonial section. Profiles, search results, recommendations, and memberships are strictly separated between these two sections.
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {(
                    [
                      {
                        id: 'never-married',
                        title: 'Never Married',
                        sub: 'Begin Your Forever',
                        desc: 'Exclusively for unmarried men and women looking for their first marriage.',
                      },
                      {
                        id: 'second-marriage',
                        title: 'Second Marriage',
                        sub: 'A Beautiful New Beginning',
                        desc: 'A respectful, welcoming space for Divorced, Widow, Widower, and Separated members.',
                      },
                    ] as const
                  ).map((opt) => {
                    const selected = form.category === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            category: opt.id,
                            maritalStatus: opt.id === 'never-married' ? 'Never Married' : 'Divorced',
                          }))
                        }
                        className={`cursor-pointer rounded-3xl border-2 p-5 text-left transition ${
                          selected
                            ? 'border-[#800020] bg-[#F7ECEF]/60 shadow-sm'
                            : 'border-[#E9DEC9] bg-[#FFFAF4] hover:border-[#C9A66B]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-serif text-2xl font-semibold text-[#231F20]">{opt.title}</span>
                          {selected && <CheckCircle2 className="h-5 w-5 text-[#800020]" />}
                        </div>
                        <p className="mt-0.5 text-xs font-semibold text-[#800020]">{opt.sub}</p>
                        <p className="mt-2 text-xs leading-relaxed text-[#5C5352]">{opt.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelCls}>Profile Created For</label>
                    <select
                      value={form.createdFor}
                      onChange={(e) => setForm((p) => ({ ...p, createdFor: e.target.value as ProfileCreatedFor }))}
                      className={inputCls}
                    >
                      {['Self', 'Son', 'Daughter', 'Brother', 'Sister', 'Relative'].map((x) => (
                        <option key={x} value={x}>{x}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>Gender</label>
                    <select
                      value={form.gender}
                      onChange={(e) => setForm((p) => ({ ...p, gender: e.target.value as 'Male' | 'Female' }))}
                      className={inputCls}
                    >
                      <option value="Female">Female (Legal age 18+)</option>
                      <option value="Male">Male (Legal age 21+)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelCls}>Full Name</label>
                    <input
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                      placeholder="e.g. Lakshmi Narayanan"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Date of Birth ({age} yrs)</label>
                    <input
                      type="date"
                      value={form.dateOfBirth}
                      onChange={(e) => setForm((p) => ({ ...p, dateOfBirth: e.target.value }))}
                      className={inputCls}
                    />
                    {!legalAgeOk && (
                      <p className="mt-1 text-xs font-semibold text-[#800020]">
                        Must be at least {form.gender === 'Male' ? 21 : 18} years old to register.
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelCls}>Email Address</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      placeholder="name@example.in"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Mobile Number</label>
                    <div className="flex gap-2">
                      <input
                        type="tel"
                        value={form.mobile}
                        onChange={(e) => setForm((p) => ({ ...p, mobile: e.target.value, otpVerified: false }))}
                        placeholder="10-digit number"
                        className={inputCls}
                      />
                      <button
                        type="button"
                        onClick={handleSendOtp}
                        className="mt-1.5 shrink-0 cursor-pointer rounded-xl bg-[#800020] px-3.5 text-xs font-semibold text-white"
                      >
                        {otpSent ? 'Resend' : 'Send OTP'}
                      </button>
                    </div>
                  </div>
                </div>

                {/* OTP Verification Box */}
                {otpSent && !form.otpVerified && (
                  <div className="rounded-2xl border border-[#C9A66B] bg-[#FBF6EC] p-4">
                    <p className="flex items-center gap-1.5 text-xs font-bold text-[#7D5E29]">
                      <Smartphone className="h-4 w-4" /> Mobile OTP Verification (Simulated — enter 123456)
                    </p>
                    <div className="mt-2.5 flex gap-2">
                      <input
                        type="text"
                        maxLength={6}
                        value={otpInput}
                        onChange={(e) => setOtpInput(e.target.value)}
                        placeholder="123456"
                        className="flex-1 rounded-xl border border-[#D8CBB8] bg-white px-3.5 py-2 text-sm tracking-widest"
                      />
                      <button
                        type="button"
                        onClick={handleVerifyOtp}
                        className="cursor-pointer rounded-xl bg-[#1C5C43] px-5 py-2 text-xs font-semibold text-white"
                      >
                        Verify
                      </button>
                    </div>
                  </div>
                )}
                {form.otpVerified && (
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C5C43]">
                    <ShieldCheck className="h-4 w-4" /> Mobile verified (Demo OTP)
                  </p>
                )}
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className={labelCls}>Religion</label>
                    <select value={form.religion} onChange={(e) => setForm((p) => ({ ...p, religion: e.target.value }))} className={inputCls}>
                      {FILTER_OPTIONS.religions.map((r) => <option key={r}>{r}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>Community</label>
                    <select value={form.community} onChange={(e) => setForm((p) => ({ ...p, community: e.target.value }))} className={inputCls}>
                      {FILTER_OPTIONS.communities.map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>Mother Tongue</label>
                    <select value={form.motherTongue} onChange={(e) => setForm((p) => ({ ...p, motherTongue: e.target.value }))} className={inputCls}>
                      {FILTER_OPTIONS.motherTongues.map((m) => <option key={m}>{m}</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className={labelCls}>Marital Status</label>
                    {form.category === 'never-married' ? (
                      <input type="text" readOnly value="Never Married" className={`${inputCls} bg-[#F5EEE4]`} />
                    ) : (
                      <select
                        value={form.maritalStatus}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            maritalStatus: e.target.value as SecondMarriageStatus,
                            previousMaritalStatus: e.target.value as SecondMarriageStatus,
                          }))
                        }
                        className={inputCls}
                      >
                        <option value="Divorced">Divorced</option>
                        <option value="Widow">Widow</option>
                        <option value="Widower">Widower</option>
                        <option value="Separated">Separated</option>
                      </select>
                    )}
                  </div>
                  <div>
                    <label className={labelCls}>Height ({cmToFeetLabel(form.heightCm)})</label>
                    <input
                      type="number"
                      min={135}
                      max={215}
                      value={form.heightCm}
                      onChange={(e) => setForm((p) => ({ ...p, heightCm: Number(e.target.value) || 165 }))}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>City</label>
                    <input type="text" value={form.city} onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))} className={inputCls} />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className={labelCls}>Education</label>
                    <input type="text" value={form.education} onChange={(e) => setForm((p) => ({ ...p, education: e.target.value }))} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Occupation</label>
                    <input type="text" value={form.occupation} onChange={(e) => setForm((p) => ({ ...p, occupation: e.target.value }))} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Annual Income</label>
                    <input type="text" value={form.annualIncome} onChange={(e) => setForm((p) => ({ ...p, annualIncome: e.target.value }))} className={inputCls} />
                  </div>
                </div>

                {/* Second Marriage Optional Fields */}
                {form.category === 'second-marriage' && (
                  <div className="space-y-3 rounded-2xl border border-[#C9A66B]/60 bg-[#FBF6EC] p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#800020]">
                      Second Marriage Optional Information (Private & Respectful)
                    </p>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <label className="flex cursor-pointer items-center gap-2 pt-4 text-sm font-medium">
                        <input
                          type="checkbox"
                          checked={Boolean(form.hasChildren)}
                          onChange={(e) => setForm((p) => ({ ...p, hasChildren: e.target.checked }))}
                          className="accent-[#800020]"
                        />
                        Have Children
                      </label>
                      {form.hasChildren && (
                        <>
                          <div>
                            <label className={labelCls}>Living Arrangement</label>
                            <select
                              value={form.childrenLivingWith}
                              onChange={(e) =>
                                setForm((p) => ({
                                  ...p,
                                  childrenLivingWith: e.target.value as RegistrationFormState['childrenLivingWith'],
                                }))
                              }
                              className={inputCls}
                            >
                              <option>Living with me</option>
                              <option>Living with other parent</option>
                              <option>Shared custody</option>
                              <option>Independent / Grown up</option>
                            </select>
                          </div>
                        </>
                      )}
                      <div>
                        <label className={labelCls}>Open to Partner with Children</label>
                        <select
                          value={form.acceptWithChildren}
                          onChange={(e) =>
                            setForm((p) => ({
                              ...p,
                              acceptWithChildren: e.target.value as RegistrationFormState['acceptWithChildren'],
                            }))
                          }
                          className={inputCls}
                        >
                          <option>Yes</option>
                          <option>Open to Discuss</option>
                          <option>Prefer No</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className={labelCls}>Family Type</label>
                    <select value={form.familyType} onChange={(e) => setForm((p) => ({ ...p, familyType: e.target.value as RegistrationFormState['familyType'] }))} className={inputCls}>
                      <option>Nuclear</option>
                      <option>Joint</option>
                      <option>Extended</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>Family Values</label>
                    <select value={form.familyValues} onChange={(e) => setForm((p) => ({ ...p, familyValues: e.target.value as RegistrationFormState['familyValues'] }))} className={inputCls}>
                      <option>Traditional</option>
                      <option>Moderate</option>
                      <option>Liberal</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>Family Background</label>
                    <input type="text" value={form.familyBackground} onChange={(e) => setForm((p) => ({ ...p, familyBackground: e.target.value }))} className={inputCls} />
                  </div>
                </div>
                <div>
                  <label className={labelCls}>About Family</label>
                  <textarea
                    rows={4}
                    value={form.aboutFamily}
                    onChange={(e) => setForm((p) => ({ ...p, aboutFamily: e.target.value }))}
                    placeholder="Share a warm overview of your family, values, and traditions..."
                    className={inputCls}
                  />
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <div>
                    <label className={labelCls}>Min Age</label>
                    <input type="number" value={form.prefAgeMin} onChange={(e) => setForm((p) => ({ ...p, prefAgeMin: Number(e.target.value) }))} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Max Age</label>
                    <input type="number" value={form.prefAgeMax} onChange={(e) => setForm((p) => ({ ...p, prefAgeMax: Number(e.target.value) }))} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Religion</label>
                    <input type="text" value={form.prefReligion} onChange={(e) => setForm((p) => ({ ...p, prefReligion: e.target.value }))} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Mother Tongue</label>
                    <input type="text" value={form.prefMotherTongue} onChange={(e) => setForm((p) => ({ ...p, prefMotherTongue: e.target.value }))} className={inputCls} />
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelCls}>Preferred Locations</label>
                    <input type="text" value={form.prefLocation} onChange={(e) => setForm((p) => ({ ...p, prefLocation: e.target.value }))} className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Preferred Education</label>
                    <input type="text" value={form.prefEducation} onChange={(e) => setForm((p) => ({ ...p, prefEducation: e.target.value }))} className={inputCls} />
                  </div>
                </div>
                <div>
                  <label className={labelCls}>Partner Expectations</label>
                  <textarea
                    rows={3}
                    value={form.prefAbout}
                    onChange={(e) => setForm((p) => ({ ...p, prefAbout: e.target.value }))}
                    placeholder="Qualities, values, and companionship you hope to share..."
                    className={inputCls}
                  />
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-6">
                <div>
                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-[#C9A66B] bg-[#FBF6EC] p-8 text-center transition hover:bg-[#F5EBD8]">
                    <Upload className="h-8 w-8 text-[#800020]" />
                    <p className="mt-2 text-sm font-semibold text-[#231F20]">Upload Natural Profile Photographs</p>
                    <p className="mt-1 text-xs text-[#655C5B]">
                      Local browser preview only. Live uploads use private Supabase Storage with moderation.
                    </p>
                    <input type="file" accept="image/*" multiple onChange={handlePhotoSelect} className="hidden" />
                  </label>
                  {form.uploadedPhotoPreviews.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-3">
                      {form.uploadedPhotoPreviews.map((url, idx) => (
                        <img key={idx} src={url} alt={`Upload ${idx + 1}`} className="h-24 w-20 rounded-2xl border border-[#E9DEC9] object-cover" />
                      ))}
                    </div>
                  )}
                </div>

                <div className="rounded-2xl border border-[#E9DEC9] bg-[#FFFAF4] p-4">
                  <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#800020]">
                    <Lock className="h-3.5 w-3.5" /> Granular Privacy Controls
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div>
                      <label className={labelCls}>Photo Visibility</label>
                      <select value={form.photoVisibility} onChange={(e) => setForm((p) => ({ ...p, photoVisibility: e.target.value as RegistrationFormState['photoVisibility'] }))} className={inputCls}>
                        <option value="registered">Section Members</option>
                        <option value="accepted">Accepted Matches Only</option>
                        <option value="shortlisted">Shortlisted Only</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelCls}>Contact Visibility</label>
                      <select value={form.contactVisibility} onChange={(e) => setForm((p) => ({ ...p, contactVisibility: e.target.value as RegistrationFormState['contactVisibility'] }))} className={inputCls}>
                        <option value="accepted">Accepted Matches</option>
                        <option value="request_only">Manual Request Only</option>
                        <option value="hidden">Hidden</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelCls}>Horoscope</label>
                      <select value={form.horoscopeVisibility} onChange={(e) => setForm((p) => ({ ...p, horoscopeVisibility: e.target.value as RegistrationFormState['horoscopeVisibility'] }))} className={inputCls}>
                        <option value="registered">Section Members</option>
                        <option value="accepted">Accepted Only</option>
                        <option value="hidden">Private</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 6 && (
              <div className="space-y-4">
                <div className="rounded-2xl border border-[#E9DEC9] bg-[#FBF6EC] p-5 text-sm">
                  <div className="grid grid-cols-2 gap-y-2.5 text-xs sm:text-sm">
                    <span className="text-[#7A6F6D]">Section:</span>
                    <strong className="text-[#800020]">{form.category === 'never-married' ? 'Never Married' : 'Second Marriage'}</strong>
                    <span className="text-[#7A6F6D]">Name:</span>
                    <strong>{form.fullName || 'Not entered'}</strong>
                    <span className="text-[#7A6F6D]">Age / Gender:</span>
                    <strong>{age} yrs • {form.gender}</strong>
                    <span className="text-[#7A6F6D]">Marital Status:</span>
                    <strong>{form.maritalStatus}</strong>
                    <span className="text-[#7A6F6D]">Location:</span>
                    <strong>{form.city}, {form.state}</strong>
                    <span className="text-[#7A6F6D]">Education / Work:</span>
                    <strong>{form.education} • {form.occupation}</strong>
                    <span className="text-[#7A6F6D]">Privacy Defaults:</span>
                    <strong>Photos: {form.photoVisibility} • Contact: {form.contactVisibility}</strong>
                  </div>
                </div>

                <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[#E9DEC9] bg-white p-4 text-xs leading-relaxed text-[#4E4645]">
                  <input
                    type="checkbox"
                    checked={form.consentAccepted}
                    onChange={(e) => setForm((p) => ({ ...p, consentAccepted: e.target.checked }))}
                    className="mt-0.5 h-4 w-4 accent-[#800020]"
                  />
                  <span>
                    I confirm this information is truthful, meet the applicable legal marriage age requirement, and agree to the platform’s privacy and respectful conduct guidelines. (Demo preview — profile is stored locally in your browser session.)
                  </span>
                </label>
              </div>
            )}
          </div>

          {/* Navigation Buttons */}
          <div className="mt-8 flex items-center justify-between border-t border-[#EFE6D8] pt-5">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D8CBB8] px-5 py-2.5 text-xs font-semibold text-[#5C5352] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Previous
            </button>

            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={() => canProceed() && setStep((s) => s + 1)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#800020] px-6 py-2.5 text-sm font-semibold text-[#FFFAF4] transition hover:bg-[#5C0017]"
              >
                Next Step <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1C5C43] px-7 py-2.5 text-sm font-semibold text-white transition hover:bg-[#164A35]"
              >
                <CheckCircle2 className="h-4 w-4" /> Submit Demo Profile
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
