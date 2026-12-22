import React, { useState } from 'react';
import { ArrowRight, ShieldCheck, Smartphone, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../ui/Modal';

export const LoginModal: React.FC = () => {
  const { showLoginModal, setShowLoginModal, loginAsDemo, navigate, showToast } = useApp();
  const [mobile, setMobile] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');

  if (!showLoginModal) return null;

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpSent) {
      if (mobile.replace(/\D/g, '').length < 10) {
        showToast('Enter a valid 10-digit mobile number for the OTP preview.', 'warning');
        return;
      }
      setOtpSent(true);
      showToast('Demo OTP sent — enter 123456 to continue.', 'info');
      return;
    }
    if (otp.trim() === '123456') {
      loginAsDemo('never-married');
      setOtpSent(false);
      setOtp('');
      setMobile('');
    } else {
      showToast('Use demo OTP 123456 to sign in.', 'warning');
    }
  };

  return (
    <Modal
      open={showLoginModal}
      onClose={() => setShowLoginModal(false)}
      title="Welcome Back to Mangalya"
      subtitle="Choose an instant demo dashboard or preview the mobile OTP sign-in flow."
    >
      {/* Instant Demo Logins */}
      <div className="space-y-2.5 rounded-2xl border border-[#C9A66B]/60 bg-[#FBF6EC] p-4">
        <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#7D5E29]">
          <Sparkles className="h-3.5 w-3.5" /> Instant Demo Login (No OTP Required)
        </p>
        <button
          type="button"
          onClick={() => loginAsDemo('never-married')}
          className="flex w-full cursor-pointer items-center justify-between rounded-xl bg-[#800020] px-4 py-3 text-left text-xs font-semibold text-[#FFFAF4] transition hover:bg-[#5C0017]"
        >
          <div>
            <p className="text-sm font-bold">Never Married Demo Dashboard</p>
            <p className="text-[11px] font-normal text-[#F2E0BE]">Signed in as Siddharth (MG-NM-1099)</p>
          </div>
          <ArrowRight className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => loginAsDemo('second-marriage')}
          className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-[#800020]/30 bg-white px-4 py-3 text-left text-xs font-semibold text-[#800020] transition hover:bg-[#F7ECEF]"
        >
          <div>
            <p className="text-sm font-bold">Second Marriage Demo Dashboard</p>
            <p className="text-[11px] font-normal text-[#655C5B]">Signed in as Sandeep (MG-SM-2099)</p>
          </div>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Simulated Mobile OTP */}
      <form onSubmit={handleOtpSubmit} className="mt-5 space-y-3 border-t border-[#EFE6D8] pt-5">
        <p className="flex items-center gap-1.5 text-xs font-bold text-[#231F20]">
          <Smartphone className="h-4 w-4 text-[#800020]" /> Simulated Mobile OTP Login
        </p>
        <input
          type="tel"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          placeholder="Enter 10-digit mobile number"
          className="w-full rounded-xl border border-[#D8CBB8] bg-white px-4 py-2.5 text-sm focus:border-[#800020] focus:outline-none"
        />
        {otpSent && (
          <input
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter demo OTP (123456)"
            maxLength={6}
            className="w-full rounded-xl border border-[#C9A66B] bg-[#FFFAF4] px-4 py-2.5 text-sm tracking-widest focus:border-[#800020] focus:outline-none"
          />
        )}
        <button
          type="submit"
          className="w-full cursor-pointer rounded-full border border-[#800020] py-2.5 text-sm font-semibold text-[#800020] transition hover:bg-[#800020] hover:text-white"
        >
          {otpSent ? 'Verify Demo OTP' : 'Send Demo OTP'}
        </button>
      </form>

      <div className="mt-4 flex items-center justify-between text-xs text-[#655C5B]">
        <button
          type="button"
          onClick={() => {
            setShowLoginModal(false);
            navigate('register');
          }}
          className="cursor-pointer font-semibold text-[#800020] hover:underline"
        >
          New here? Register Free
        </button>
        <span className="inline-flex items-center gap-1 text-[11px]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#1C5C43]" /> Live Auth via Supabase
        </span>
      </div>
    </Modal>
  );
};
