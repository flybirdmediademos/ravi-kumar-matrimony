import React from 'react';
import { Check, Crown, Minus, ShieldCheck, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { matrimonyService } from '../../services/matrimonyService';
import { DesktopFooter } from '../desktop/DesktopFooter';
import { CategoryBadge } from '../ui/Badge';
import { SectionSwitcher } from '../ui/SectionSwitcher';

export const MembershipPage: React.FC = () => {
  const { activeCategory, switchCategory, sectionPlans, setShowEnquiryModal, isMobile } = useApp();
  const meta = matrimonyService.getCategoryMeta(activeCategory);

  return (
    <div className={`min-h-screen bg-[#FFFAF4] ${isMobile ? 'pb-24' : ''}`}>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <CategoryBadge category={activeCategory} />
          <h1 className="mt-3 font-serif text-4xl font-semibold text-[#231F20] sm:text-5xl">
            {meta.label} Memberships
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#5C5352]">
            Membership benefits remain strictly specific to <strong>{meta.label}</strong> and cannot be transferred across sections. All pricing is currently being finalised — submit an enquiry for official launch details.
          </p>

          <div className="mt-6 flex justify-center">
            <SectionSwitcher active={activeCategory} onChange={(cat) => switchCategory(cat, false)} />
          </div>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#C9A66B]/55 bg-[#FBF6EC] px-4 py-1.5 text-xs font-semibold text-[#7D5E29]">
            <ShieldCheck className="h-4 w-4 text-[#800020]" />
            No live payment processing • Configurable via Admin Dashboard
          </div>
        </div>

        {/* 3 Independent Plans */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {sectionPlans.map((plan) => {
            const isPremium = plan.tier === 'premium';
            const isGold = plan.tier === 'gold';
            return (
              <article
                key={plan.id}
                className={`relative flex flex-col rounded-3xl border p-7 transition ${
                  isPremium
                    ? 'border-[#C9A66B]/45 bg-gradient-to-b from-[#3A0C18] to-[#23080F] text-[#FFFAF4] shadow-luxury-lg'
                    : isGold
                    ? 'border-[#C9A66B] bg-white shadow-luxury-lg'
                    : 'border-[#E9DEC9] bg-white shadow-sm'
                }`}
              >
                {plan.recommended && (
                  <span className="absolute -top-3 left-7 rounded-full bg-[#C9A66B] px-3.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-[#231F20]">
                    Recommended
                  </span>
                )}

                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                      isPremium
                        ? 'bg-[#FFFAF4]/12 text-[#E8D4AE]'
                        : isGold
                        ? 'bg-[#FBF6EC] text-[#9B783D]'
                        : 'bg-[#F5EEE4] text-[#655C5B]'
                    }`}
                  >
                    <Crown className="h-5 w-5" />
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                      isPremium
                        ? 'bg-[#FFFAF4]/15 text-[#E8D4AE]'
                        : 'bg-[#F5EEE4] text-[#655C5B]'
                    }`}
                  >
                    {plan.validityMonths} Months (Configurable)
                  </span>
                </div>

                <h2 className="mt-4 font-serif text-3xl font-semibold">{plan.name}</h2>
                <p
                  className={`mt-2 text-xs leading-relaxed ${
                    isPremium ? 'text-[#F2E0BE]/85' : 'text-[#655C5B]'
                  }`}
                >
                  {plan.tagline}
                </p>

                {/* Pricing Coming Soon Panel — NO prices/currency symbols/discounts */}
                <div
                  className={`my-6 rounded-2xl border p-4 text-center ${
                    isPremium
                      ? 'border-[#E8D4AE]/30 bg-[#FFFAF4]/10'
                      : 'border-[#E9DEC9] bg-[#FBF6EC]'
                  }`}
                >
                  <p
                    className={`font-serif text-2xl font-semibold ${
                      isPremium ? 'text-[#E8D4AE]' : 'text-[#800020]'
                    }`}
                  >
                    Pricing Coming Soon
                  </p>
                  <p
                    className={`mt-1 text-[11px] ${
                      isPremium ? 'text-[#F2E0BE]/70' : 'text-[#7A6F6D]'
                    }`}
                  >
                    Exclusive to {meta.label}
                  </p>
                </div>

                {/* Benefits */}
                <ul className="mb-7 space-y-3 text-sm">
                  {plan.benefits.map((b) => (
                    <li
                      key={b.label}
                      className={`flex items-start gap-2.5 ${
                        !b.included
                          ? isPremium
                            ? 'text-[#F2E0BE]/40'
                            : 'text-[#A09694]'
                          : isPremium
                          ? 'text-[#FFFAF4]'
                          : 'text-[#3D3536]'
                      }`}
                    >
                      {b.included ? (
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isPremium ? 'text-[#E8D4AE]' : 'text-[#1C5C43]'
                          }`}
                        />
                      ) : (
                        <Minus className="mt-0.5 h-4 w-4 shrink-0 opacity-50" />
                      )}
                      <span>
                        {b.label}
                        {b.detail && (
                          <span className="ml-1 text-[11px] opacity-70">({b.detail})</span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => setShowEnquiryModal(plan)}
                  className={`mt-auto w-full cursor-pointer rounded-full py-3.5 text-sm font-semibold transition ${
                    isPremium
                      ? 'bg-[#C9A66B] text-[#231F20] hover:bg-[#D8BA85]'
                      : 'bg-[#800020] text-[#FFFAF4] hover:bg-[#5C0017]'
                  }`}
                >
                  Enquire Now
                </button>
              </article>
            );
          })}
        </div>

        {/* Comparison Table */}
        <section className="mt-14 overflow-hidden rounded-3xl border border-[#E9DEC9] bg-white shadow-sm">
          <div className="border-b border-[#EFE6D8] px-6 py-5">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[#C9A66B]" />
              <h2 className="font-serif text-3xl font-semibold text-[#231F20]">
                {meta.shortLabel} Feature Comparison
              </h2>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-[#FBF6EC] text-xs font-bold uppercase tracking-wider text-[#655C5B]">
                <tr>
                  <th className="px-6 py-3.5">Benefit</th>
                  {sectionPlans.map((p) => (
                    <th key={p.id} className="px-6 py-3.5 text-center text-[#800020]">
                      {p.name.replace(' Membership', '')}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2E9DB]">
                <tr>
                  <td className="px-6 py-3.5 font-medium">Section Access</td>
                  {sectionPlans.map((p) => (
                    <td key={p.id} className="px-6 py-3.5 text-center text-xs font-semibold text-[#4E4645]">
                      {meta.shortLabel} Only
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-3.5 font-medium">Configured Contact Limit</td>
                  {sectionPlans.map((p) => (
                    <td key={p.id} className="px-6 py-3.5 text-center font-semibold text-[#231F20]">
                      {p.contactViewLimit}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-3.5 font-medium">Direct Private Messaging</td>
                  {sectionPlans.map((p) => (
                    <td key={p.id} className="px-6 py-3.5 text-center">
                      {p.messagingAccess ? (
                        <Check className="mx-auto h-4 w-4 text-[#1C5C43]" />
                      ) : (
                        <Minus className="mx-auto h-4 w-4 text-[#C2B7B5]" />
                      )}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-3.5 font-medium">Priority Search Visibility</td>
                  {sectionPlans.map((p) => (
                    <td key={p.id} className="px-6 py-3.5 text-center">
                      {p.priorityVisibility ? (
                        <Check className="mx-auto h-4 w-4 text-[#1C5C43]" />
                      ) : (
                        <Minus className="mx-auto h-4 w-4 text-[#C2B7B5]" />
                      )}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-6 py-3.5 font-medium">Personalised Matchmaking Assistance</td>
                  {sectionPlans.map((p) => (
                    <td key={p.id} className="px-6 py-3.5 text-center">
                      {p.personalisedAssistance ? (
                        <Check className="mx-auto h-4 w-4 text-[#1C5C43]" />
                      ) : (
                        <Minus className="mx-auto h-4 w-4 text-[#C2B7B5]" />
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
