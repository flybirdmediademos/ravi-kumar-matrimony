import React, { useState } from 'react';
import { Crown } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../ui/Modal';

export const EnquiryModal: React.FC = () => {
  const { showEnquiryModal, setShowEnquiryModal, submitEnquiry } = useApp();
  const [form, setForm] = useState({ fullName: '', mobile: '', email: '', notes: '' });

  if (!showEnquiryModal) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitEnquiry(showEnquiryModal, form);
    setForm({ fullName: '', mobile: '', email: '', notes: '' });
  };

  return (
    <Modal
      open={Boolean(showEnquiryModal)}
      onClose={() => setShowEnquiryModal(null)}
      title={`Enquire — ${showEnquiryModal.name}`}
      subtitle={`${showEnquiryModal.category === 'never-married' ? 'Never Married' : 'Second Marriage'} Section • Pricing Coming Soon`}
    >
      <div className="mb-4 flex items-center gap-3 rounded-2xl border border-[#C9A66B]/50 bg-[#FBF6EC] p-3.5 text-xs text-[#5C5352]">
        <Crown className="h-5 w-5 shrink-0 text-[#9B783D]" />
        <span>
          Official pricing has not been published yet. Leave your details and our team will share finalised benefits and pricing once available.
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-[#655C5B]">Full Name</label>
          <input
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm((s) => ({ ...s, fullName: e.target.value }))}
            className="mt-1 w-full rounded-xl border border-[#D8CBB8] bg-white px-3.5 py-2.5 text-sm focus:border-[#800020] focus:outline-none"
          />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#655C5B]">Mobile Number</label>
            <input
              type="tel"
              required
              value={form.mobile}
              onChange={(e) => setForm((s) => ({ ...s, mobile: e.target.value }))}
              placeholder="+91"
              className="mt-1 w-full rounded-xl border border-[#D8CBB8] bg-white px-3.5 py-2.5 text-sm focus:border-[#800020] focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#655C5B]">Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-[#D8CBB8] bg-white px-3.5 py-2.5 text-sm focus:border-[#800020] focus:outline-none"
            />
          </div>
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-[#655C5B]">Notes (Optional)</label>
          <textarea
            rows={2}
            value={form.notes}
            onChange={(e) => setForm((s) => ({ ...s, notes: e.target.value }))}
            placeholder="Preferred contact time or questions..."
            className="mt-1 w-full rounded-xl border border-[#D8CBB8] bg-white px-3.5 py-2.5 text-sm focus:border-[#800020] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="w-full cursor-pointer rounded-full bg-[#800020] py-3 text-sm font-semibold text-[#FFFAF4] transition hover:bg-[#5C0017]"
        >
          Submit Membership Enquiry
        </button>
      </form>
    </Modal>
  );
};
