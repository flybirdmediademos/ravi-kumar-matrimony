import React from 'react';
import { Check, Minus, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { matrimonyService } from '../../services/matrimonyService';
import { DesktopFooter } from '../desktop/DesktopFooter';
import { CategoryBadge } from '../ui/Badge';
import { SectionSwitcher } from '../ui/SectionSwitcher';

export const MembershipPage: React.FC = () => {
  const { activeCategory, switchCategory, sectionPlans, setShowEnquiryModal, isMobile, userSession } = useApp();
  const meta = matrimonyService.getCategoryMeta(activeCategory);

  return (
    <div className={`min-h-screen bg-[#FAF7F3] ${isMobile ? 'pb-24' : ''}`}>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto max-w-2xl text-center">
          <CategoryBadge category={activeCategory} />
          <h1 className="mt-3 font-serif text-3xl font-semibold text-[#1F1B1C] sm:text-4xl">
            {meta.label} Memberships
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[#5C5452]">
            Membership benefits remain strictly specific to <strong className="font-semibold text-[#242021]">{meta.label}</strong> and do not transfer across sections. Pricing will be published once finalised.
          </p>

          {!userSession && (
            <div className="mt-5 flex justify-center">
              <SectionSwitcher active={activeCategory} onChange={(cat) => switchCategory(cat, false)} />
            </div>
          )}

          <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#1B5E42]">
            <ShieldCheck className="h-4 w-4" />
            Enquiry-only until pricing is announced
          </p>
        </div>

        {/* 3 Clean Independent Plans — no black gradients, no floating pills, no prices */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {sectionPlans.map((plan) => (
            <article
              key={plan.id}
              className={`flex flex-col rounded-lg border bg-white p-6 ${
                plan.recommended ? 'border-[#800020] border-t-4' : 'border-[#E5DCD0]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#1F1B1C]">{plan.name}</h2>
                  <p className="mt-0.5 text-xs font-medium text-[#756C6A]">
                    Validity: {plan.validityMonths} Months
                  </p>
                </div>
                {plan.recommended && (
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-[#800020]">
                    Popular
                  </span>
                )}
              </div>

              <p className="mt-3 text-[13px] leading-relaxed text-[#5C5452]">{plan.tagline}</p>

              <div className="my-5 border-y border-[#EFEAE2] py-3.5 text-center">
                <p className="text-base font-semibold text-[#800020]">Pricing Coming Soon</p>
                <p className="mt-0.5 text-xs text-[#756C6A]">{meta.label} section only</p>
              </div>

              <ul className="mb-6 space-y-2.5 text-[13.5px]">
                {plan.benefits.map((b) => (
                  <li
                    key={b.label}
                    className={`flex items-start gap-2.5 ${
                      b.included ? 'text-[#2E2928]' : 'text-[#9A908E]'
                    }`}
                  >
                    {b.included ? (
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1B5E42]" />
                    ) : (
                      <Minus className="mt-0.5 h-4 w-4 shrink-0 text-[#C4BAB4]" />
                    )}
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
            </article>
          ))}
        </div>

        {/* Comparison Table */}
        <section className="mt-12 overflow-hidden rounded-lg border border-[#E5DCD0] bg-white">
          <div className="border-b border-[#EFEAE2] px-6 py-4">
            <h2 className="font-serif text-2xl font-semibold text-[#1F1B1C]">
              Feature Comparison — {meta.shortLabel}
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-[#FAF7F3] text-xs font-semibold uppercase tracking-wider text-[#665D5C]">
                <tr>
                  <th className="px-6 py-3.5">Benefit</th>
                  {sectionPlans.map((p) => (
                    <th key={p.id} className="px-6 py-3.5 text-center text-[#800020]">
                      {p.name.replace(' Membership', '')}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EAE2]">
                <tr>
                  <td className="px-6 py-3.5 font-medium">Section Access</td>
                  {sectionPlans.map((p) => (
                    <td key={p.id} className="px-6 py-3.5 text-center text-xs font-medium text-[#4A4241]">
                      {meta.shortLabel} Only
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-3.5 font-medium">Configured Contact Limit</td>
                  {sectionPlans.map((p) => (
                    <td key={p.id} className="px-6 py-3.5 text-center font-semibold text-[#242021] tabular-nums">
                      {p.contactViewLimit}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-3.5 font-medium">Direct Private Messaging</td>
                  {sectionPlans.map((p) => (
                    <td key={p.id} className="px-6 py-3.5 text-center">
                      {p.messagingAccess ? (
                        <Check className="mx-auto h-4 w-4 text-[#1B5E42]" />
                      ) : (
                        <Minus className="mx-auto h-4 w-4 text-[#C4BAB4]" />
                      )}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-3.5 font-medium">Priority Search Visibility</td>
                  {sectionPlans.map((p) => (
                    <td key={p.id} className="px-6 py-3.5 text-center">
                      {p.priorityVisibility ? (
                        <Check className="mx-auto h-4 w-4 text-[#1B5E42]" />
                      ) : (
                        <Minus className="mx-auto h-4 w-4 text-[#C4BAB4]" />
                      )}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-3.5 font-medium">Personalised Matchmaking Assistance</td>
                  {sectionPlans.map((p) => (
                    <td key={p.id} className="px-6 py-3.5 text-center">
                      {p.personalisedAssistance ? (
                        <Check className="mx-auto h-4 w-4 text-[#1B5E42]" />
                      ) : (
                        <Minus className="mx-auto h-4 w-4 text-[#C4BAB4]" />
                      )}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-3.5 font-medium">Subscription Status</td>
                  {sectionPlans.map((p) => (
                    <td key={p.id} className="px-6 py-3.5 text-center text-xs font-semibold text-[#800020]">
                      Pricing Coming Soon
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {!isMobile && <DesktopFooter />}
    </div>
  );
};
