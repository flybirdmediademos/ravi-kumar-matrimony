import React from 'react';
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Logo } from '../ui/Logo';

export const DesktopFooter: React.FC = () => {
  const { navigate, switchCategory, setShowLoginModal } = useApp();

  return (
    <footer className="border-t border-[#E9DEC9] bg-[#2D1018] text-[#EFE3D2]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Logo variant="light" onClick={() => navigate('landing')} />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#E3D3BE]/80">
              Meaningful Connections. Beautiful Beginnings. Two dedicated, respectful Indian matrimonial experiences crafted around family values and privacy.
            </p>
            <p className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#C9A66B]/35 bg-[#FFFAF4]/5 px-3 py-1 text-[11px] font-medium text-[#E8D4AE]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Temporary Brand • Preview Build
            </p>
          </div>

          {/* Dedicated Sections */}
          <div>
            <h4 className="font-serif text-xl font-semibold text-[#FFFAF4]">Matrimonial Sections</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E3D3BE]/80">
              <li>
                <button
                  type="button"
                  onClick={() => switchCategory('never-married', true)}
                  className="cursor-pointer transition hover:text-[#E8D4AE]"
                >
                  Never Married — Begin Your Forever
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => switchCategory('second-marriage', true)}
                  className="cursor-pointer transition hover:text-[#E8D4AE]"
                >
                  Second Marriage — A New Beginning
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('search')}
                  className="cursor-pointer transition hover:text-[#E8D4AE]"
                >
                  Advanced Search
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('memberships')}
                  className="cursor-pointer transition hover:text-[#E8D4AE]"
                >
                  Membership Plans
                </button>
              </li>
            </ul>
          </div>

          {/* Platform & Trust */}
          <div>
            <h4 className="font-serif text-xl font-semibold text-[#FFFAF4]">Platform & Safety</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E3D3BE]/80">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('register')}
                  className="cursor-pointer transition hover:text-[#E8D4AE]"
                >
                  Register Free
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setShowLoginModal(true)}
                  className="cursor-pointer transition hover:text-[#E8D4AE]"
                >
                  Member & Demo Login
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('admin')}
                  className="cursor-pointer transition hover:text-[#E8D4AE]"
                >
                  Admin Dashboard (Preview)
                </button>
              </li>
              <li>
                <span className="text-[#E3D3BE]/60">Strict Category Separation</span>
              </li>
              <li>
                <span className="text-[#E3D3BE]/60">Privacy & Photo Protection</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-xl font-semibold text-[#FFFAF4]">Contact & Support</h4>
            <ul className="mt-4 space-y-3 text-sm text-[#E3D3BE]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A66B]" />
                <span>Mylapore, Chennai & Indiranagar, Bengaluru (Sample Office)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C9A66B]" />
                <span>+91 44 0000 0000 (Demo Support)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C9A66B]" />
                <span>concierge@mangalya.demo</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#E8D4AE]/15 pt-6 text-xs text-[#E3D3BE]/65 sm:flex-row">
          <p>© {new Date().getFullYear()} Mangalya Heritage Matrimony (Temporary Brand Name). All demo profiles are fictional.</p>
          <p>Pricing Coming Soon • No Live Payments Active</p>
        </div>
      </div>
    </footer>
  );
};
