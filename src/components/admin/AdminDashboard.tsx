import React, { useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  Bell,
  CheckCircle2,
  Crown,
  Flag,
  Image as ImageIcon,
  LayoutDashboard,
  MessageSquare,
  RotateCcw,
  Shield,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  XCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { MatrimonialCategory, MembershipPlan } from '../../types/matrimony';
import { DemoTag } from '../ui/Badge';
import { Logo } from '../ui/Logo';

type AdminTab =
  | 'overview'
  | 'never-married'
  | 'second-marriage'
  | 'photos'
  | 'memberships'
  | 'enquiries'
  | 'reports'
  | 'stories'
  | 'notifications'
  | 'roles';

export const AdminDashboard: React.FC = () => {
  const {
    allProfiles,
    membershipPlans,
    enquiries,
    reports,
    blockedIds,
    successStories,
    banners,
    adminRoles,
    navigate,
    adminUpdateProfileApproval,
    adminToggleVerification,
    adminToggleFeatured,
    adminModeratePhoto,
    adminUpdatePlan,
    adminUpdateReportStatus,
    adminUpdateEnquiryStatus,
    adminToggleStoryPublished,
    adminToggleBannerActive,
    adminBroadcastNotification,
    adminResetDemoData,
  } = useApp();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [broadcastCat, setBroadcastCat] = useState<MatrimonialCategory>('never-married');
  const [broadcastTitle, setBroadcastTitle] = useState('');
  const [broadcastBody, setBroadcastBody] = useState('');

  const nmProfiles = allProfiles.filter((p) => p.category === 'never-married');
  const smProfiles = allProfiles.filter((p) => p.category === 'second-marriage');

  const nmApproved = nmProfiles.filter((p) => p.approvalStatus === 'approved').length;
  const smApproved = smProfiles.filter((p) => p.approvalStatus === 'approved').length;
  const nmVerified = nmProfiles.filter((p) => p.verification.isVerifiedProfile).length;
  const smVerified = smProfiles.filter((p) => p.verification.isVerifiedProfile).length;
  const pendingPhotos = allProfiles.filter((p) => p.photoModerationStatus === 'pending');

  const navItems: Array<{ id: AdminTab; label: string; icon: React.ElementType; badge?: number }> = [
    { id: 'overview', label: 'Analytics Overview', icon: LayoutDashboard },
    { id: 'never-married', label: 'Never Married Profiles', icon: Users, badge: nmProfiles.filter((p) => p.approvalStatus === 'pending').length },
    { id: 'second-marriage', label: 'Second Marriage Profiles', icon: Users, badge: smProfiles.filter((p) => p.approvalStatus === 'pending').length },
    { id: 'photos', label: 'Photo Moderation', icon: ImageIcon, badge: pendingPhotos.length },
    { id: 'memberships', label: 'Memberships & Pricing', icon: Crown },
    { id: 'enquiries', label: 'Enquiries', icon: MessageSquare, badge: enquiries.filter((e) => e.status === 'New').length },
    { id: 'reports', label: 'Reports & Blocks', icon: Flag, badge: reports.filter((r) => r.status === 'Open').length },
    { id: 'stories', label: 'Stories & Banners', icon: Sparkles },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'roles', label: 'Admin Roles (RBAC)', icon: Shield },
  ];

  const renderProfileTable = (category: MatrimonialCategory) => {
    const list = category === 'never-married' ? nmProfiles : smProfiles;
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-serif text-4xl font-semibold text-[#231F20]">
              {category === 'never-married' ? 'Never Married' : 'Second Marriage'} Profile Management
            </h1>
            <p className="text-sm text-[#655C5B]">
              Approve, verify, or feature profiles strictly within this independent section.
            </p>
          </div>
          <DemoTag label="Separate Section Queue" />
        </div>

        <div className="overflow-hidden rounded-3xl border border-[#E9DEC9] bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead className="bg-[#FBF6EC] text-xs font-bold uppercase tracking-wider text-[#655C5B]">
                <tr>
                  <th className="px-5 py-3.5">Profile</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5">Location</th>
                  <th className="px-4 py-3.5">Approval</th>
                  <th className="px-4 py-3.5">Verification</th>
                  <th className="px-4 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2E9DB]">
                {list.map((p) => (
                  <tr key={p.id} className="hover:bg-[#FFFAF4]">
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-[#231F20]">{p.fullName}</p>
                      <p className="text-xs text-[#7A6F6D]">{p.profileCode} • {p.age} yrs • {p.occupation}</p>
                    </td>
                    <td className="px-4 py-3.5 text-xs font-medium text-[#5C5352]">{p.maritalStatus}</td>
                    <td className="px-4 py-3.5 text-xs text-[#5C5352]">{p.city}, {p.state}</td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                          p.approvalStatus === 'approved'
                            ? 'bg-[#E9F5EE] text-[#1C5C43]'
                            : p.approvalStatus === 'rejected'
                            ? 'bg-[#FCEAEA] text-[#9A2525]'
                            : 'bg-[#FBF6EC] text-[#9B783D]'
                        }`}
                      >
                        {p.approvalStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <button
                        type="button"
                        onClick={() => adminToggleVerification(p.id)}
                        className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          p.verification.isVerifiedProfile
                            ? 'bg-[#1C5C43] text-white'
                            : 'border border-[#D8CBB8] text-[#655C5B]'
                        }`}
                      >
                        <ShieldCheck className="h-3 w-3" />
                        {p.verification.isVerifiedProfile ? 'Verified' : 'Verify'}
                      </button>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => adminUpdateProfileApproval(p.id, 'approved')}
                          title="Approve"
                          className="cursor-pointer rounded-lg bg-[#E9F5EE] p-1.5 text-[#1C5C43] hover:bg-[#D5ECDF]"
                        >
                          <CheckCircle2 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => adminUpdateProfileApproval(p.id, 'rejected')}
                          title="Reject"
                          className="cursor-pointer rounded-lg bg-[#FCEAEA] p-1.5 text-[#9A2525] hover:bg-[#F7D6D6]"
                        >
                          <XCircle className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => adminToggleFeatured(p.id)}
                          title="Toggle Featured"
                          className={`cursor-pointer rounded-lg p-1.5 ${
                            p.isFeatured ? 'bg-[#C9A66B] text-[#231F20]' : 'bg-[#F5EEE4] text-[#7A6F6D]'
                          }`}
                        >
                          <Star className={`h-4 w-4 ${p.isFeatured ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const renderPlanEditor = (plan: MembershipPlan) => (
    <div key={plan.id} className="rounded-2xl border border-[#E9DEC9] bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#9B783D]">
            {plan.category === 'never-married' ? 'Never Married' : 'Second Marriage'} • {plan.tier}
          </span>
          <h3 className="font-serif text-2xl font-semibold text-[#231F20]">{plan.name}</h3>
        </div>
        <span className="rounded-full bg-[#FBF6EC] px-2.5 py-1 text-[10.5px] font-semibold text-[#800020]">
          {plan.futurePriceINR ? `Draft Config Set` : 'Pricing Coming Soon'}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
        <div>
          <label className="font-semibold text-[#655C5B]">Validity (Months)</label>
          <input
            type="number"
            min={1}
            max={24}
            value={plan.validityMonths}
            onChange={(e) => adminUpdatePlan(plan.id, { validityMonths: Number(e.target.value) || 3 })}
            className="mt-1 w-full rounded-lg border border-[#D8CBB8] bg-[#FFFAF4] px-2.5 py-1.5"
          />
        </div>
        <div>
          <label className="font-semibold text-[#655C5B]">Contact Limit</label>
          <input
            type="number"
            min={0}
            value={plan.contactViewLimit}
            onChange={(e) => adminUpdatePlan(plan.id, { contactViewLimit: Number(e.target.value) || 0 })}
            className="mt-1 w-full rounded-lg border border-[#D8CBB8] bg-[#FFFAF4] px-2.5 py-1.5"
          />
        </div>
        <div className="col-span-2">
          <label className="font-semibold text-[#655C5B]">Future Price Placeholder (Admin Only — Not Displayed Publicly)</label>
          <input
            type="number"
            placeholder="Leave blank to keep Pricing Coming Soon"
            value={plan.futurePriceINR ?? ''}
            onChange={(e) =>
              adminUpdatePlan(plan.id, {
                futurePriceINR: e.target.value ? Number(e.target.value) : null,
              })
            }
            className="mt-1 w-full rounded-lg border border-[#D8CBB8] bg-[#FFFAF4] px-2.5 py-1.5"
          />
        </div>
      </div>

      <div className="mt-4 space-y-2 border-t border-[#F2E9DB] pt-3 text-xs">
        <label className="flex cursor-pointer items-center justify-between">
          <span>Messaging Access</span>
          <input
            type="checkbox"
            checked={plan.messagingAccess}
            onChange={(e) => adminUpdatePlan(plan.id, { messagingAccess: e.target.checked })}
            className="accent-[#800020]"
          />
        </label>
        <label className="flex cursor-pointer items-center justify-between">
          <span>Priority Visibility</span>
          <input
            type="checkbox"
            checked={plan.priorityVisibility}
            onChange={(e) => adminUpdatePlan(plan.id, { priorityVisibility: e.target.checked })}
            className="accent-[#800020]"
          />
        </label>
        <label className="flex cursor-pointer items-center justify-between">
          <span>Personalised Assistance</span>
          <input
            type="checkbox"
            checked={plan.personalisedAssistance}
            onChange={(e) => adminUpdatePlan(plan.id, { personalisedAssistance: e.target.checked })}
            className="accent-[#800020]"
          />
        </label>
        <label className="flex cursor-pointer items-center justify-between text-[#7A6F6D]">
          <span>Payments Active (Locked until pricing finalised)</span>
          <input type="checkbox" checked={false} disabled className="cursor-not-allowed" />
        </label>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F6F1EA] text-[#231F20]">
      {/* Desktop-first Admin Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col bg-[#260911] text-[#EFE3D2] lg:flex">
        <div className="border-b border-[#E8D4AE]/15 px-5 py-5">
          <Logo variant="light" onClick={() => navigate('landing')} />
          <p className="mt-2 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#C9A66B]">
            Admin Command Portal
          </p>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                  active
                    ? 'bg-[#800020] text-[#FFFAF4]'
                    : 'text-[#E3D3BE]/80 hover:bg-[#FFFAF4]/8 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4" /> {item.label}
                </span>
                {Boolean(item.badge) && (
                  <span className="rounded-full bg-[#C9A66B] px-1.5 py-0.5 text-[10px] font-bold text-[#231F20]">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-[#E8D4AE]/15 p-4">
          <button
            type="button"
            onClick={adminResetDemoData}
            className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#E8D4AE]/30 py-2 text-xs font-semibold text-[#E8D4AE] hover:bg-[#FFFAF4]/10"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset Demo State
          </button>
          <button
            type="button"
            onClick={() => navigate('landing')}
            className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#FFFAF4]/10 py-2 text-xs font-semibold text-white hover:bg-[#FFFAF4]/20"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Return to Site
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 overflow-x-hidden">
        {/* Compact mobile/tablet tab bar */}
        <div className="flex items-center justify-between border-b border-[#E9DEC9] bg-[#260911] px-4 py-3 text-white lg:hidden">
          <span className="font-serif text-xl font-semibold">Admin Portal</span>
          <button
            type="button"
            onClick={() => navigate('landing')}
            className="cursor-pointer rounded-full bg-[#FFFAF4]/15 px-3 py-1 text-xs font-semibold"
          >
            Exit
          </button>
        </div>
        <div className="flex gap-1.5 overflow-x-auto border-b border-[#E9DEC9] bg-white px-4 py-2 no-scrollbar lg:hidden">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`shrink-0 cursor-pointer rounded-full px-3 py-1 text-xs font-semibold ${
                tab === item.id ? 'bg-[#800020] text-white' : 'bg-[#F5EEE4] text-[#5C5352]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <main className="mx-auto max-w-6xl p-5 sm:p-8">
          {tab === 'overview' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="font-serif text-4xl font-semibold text-[#231F20]">
                    Platform Overview & Split Analytics
                  </h1>
                  <p className="text-sm text-[#655C5B]">
                    Separate metrics for Never Married and Second Marriage — never conflated.
                  </p>
                </div>
                <DemoTag label="Preview Admin Data" />
              </div>

              {/* Overall KPIs */}
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {[
                  { label: 'Total Demo Profiles', value: allProfiles.length },
                  { label: 'Pending Photo Reviews', value: pendingPhotos.length },
                  { label: 'Membership Enquiries', value: enquiries.length },
                  { label: 'Open Reports / Blocks', value: `${reports.filter((r) => r.status === 'Open').length} / ${blockedIds.length}` },
                ].map((kpi) => (
                  <div key={kpi.label} className="rounded-2xl border border-[#E9DEC9] bg-white p-5 shadow-sm">
                    <p className="text-xs font-medium text-[#7A6F6D]">{kpi.label}</p>
                    <p className="mt-1 font-serif text-4xl font-semibold text-[#800020]">{kpi.value}</p>
                  </div>
                ))}
              </div>

              {/* Separate Analytics Cards */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-3xl border border-[#800020]/20 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-2xl font-semibold text-[#800020]">Never Married Analytics</h2>
                    <BarChart3 className="h-5 w-5 text-[#800020]" />
                  </div>
                  <div className="mt-4 space-y-3 text-sm">
                    {[
                      { label: 'Approved Profiles', val: nmApproved, max: nmProfiles.length },
                      { label: 'Verified Profiles', val: nmVerified, max: nmProfiles.length },
                      { label: 'Featured Spotlights', val: nmProfiles.filter((p) => p.isFeatured).length, max: nmProfiles.length },
                    ].map((bar) => (
                      <div key={bar.label}>
                        <div className="flex justify-between text-xs font-semibold">
                          <span>{bar.label}</span>
                          <span>{bar.val} / {bar.max}</span>
                        </div>
                        <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-[#F7ECEF]">
                          <div className="h-full rounded-full bg-[#800020]" style={{ width: `${(bar.val / Math.max(1, bar.max)) * 100}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl border border-[#C9A66B]/60 bg-[#FBF6EC] p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-2xl font-semibold text-[#5C0017]">Second Marriage Analytics</h2>
                    <BarChart3 className="h-5 w-5 text-[#9B783D]" />
                  </div>
                  <div className="mt-4 space-y-3 text-sm">
                    {[
                      { label: 'Approved Profiles', val: smApproved, max: smProfiles.length },
                      { label: 'Verified Profiles', val: smVerified, max: smProfiles.length },
                      { label: 'Featured Spotlights', val: smProfiles.filter((p) => p.isFeatured).length, max: smProfiles.length },
                    ].map((bar) => (
                      <div key={bar.label}>
                        <div className="flex justify-between text-xs font-semibold">
                          <span>{bar.label}</span>
                          <span>{bar.val} / {bar.max}</span>
                        </div>
                        <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-[#E9DEC9]">
                          <div className="h-full rounded-full bg-[#9B783D]" style={{ width: `${(bar.val / Math.max(1, bar.max)) * 100}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === 'never-married' && renderProfileTable('never-married')}
          {tab === 'second-marriage' && renderProfileTable('second-marriage')}

          {tab === 'photos' && (
            <div className="space-y-5">
              <h1 className="font-serif text-4xl font-semibold text-[#231F20]">Photo Moderation Queue</h1>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {allProfiles.map((p) => (
                  <div key={p.id} className="overflow-hidden rounded-2xl border border-[#E9DEC9] bg-white shadow-sm">
                    <div className="flex h-44 items-center justify-center bg-[#F5EEE4]">
                      {p.photos[0] ? (
                        <img src={p.photos[0]} alt={p.firstName} className="h-full w-full object-cover object-top" />
                      ) : (
                        <span className="text-xs font-semibold text-[#7A6F6D]">Protected / No public photo</span>
                      )}
                    </div>
                    <div className="p-4">
                      <p className="font-semibold text-[#231F20]">{p.firstName} ({p.profileCode})</p>
                      <p className="text-xs text-[#655C5B] capitalize">Status: {p.photoModerationStatus}</p>
                      <div className="mt-3 flex gap-2">
                        <button
                          type="button"
                          onClick={() => adminModeratePhoto(p.id, 'approved')}
                          className="flex-1 cursor-pointer rounded-full bg-[#1C5C43] py-1.5 text-xs font-semibold text-white"
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => adminModeratePhoto(p.id, 'rejected')}
                          className="flex-1 cursor-pointer rounded-full border border-[#800020] py-1.5 text-xs font-semibold text-[#800020]"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'memberships' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-serif text-4xl font-semibold text-[#231F20]">
                  Independent Membership Configuration
                </h1>
                <p className="text-sm text-[#655C5B]">
                  Configure validity, contact limits, benefits, and future pricing drafts separately for both sections. Public payment checkout remains disabled.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {membershipPlans.filter((p) => p.category === 'never-married').map(renderPlanEditor)}
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {membershipPlans.filter((p) => p.category === 'second-marriage').map(renderPlanEditor)}
              </div>
            </div>
          )}

          {tab === 'enquiries' && (
            <div className="space-y-4">
              <h1 className="font-serif text-4xl font-semibold text-[#231F20]">Membership Enquiries</h1>
              {enquiries.map((e) => (
                <div key={e.id} className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E9DEC9] bg-white p-5 sm:flex-row sm:items-center">
                  <div>
                    <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#9B783D]">
                      {e.category === 'never-married' ? 'Never Married' : 'Second Marriage'} • {e.planName}
                    </span>
                    <p className="mt-1 font-serif text-2xl font-semibold text-[#231F20]">{e.fullName}</p>
                    <p className="text-xs text-[#655C5B]">{e.email} • {e.mobile} • {e.createdAt}</p>
                    <p className="mt-1 text-xs text-[#4E4645]">{e.notes}</p>
                  </div>
                  <select
                    value={e.status}
                    onChange={(ev) => adminUpdateEnquiryStatus(e.id, ev.target.value as typeof e.status)}
                    className="rounded-xl border border-[#D8CBB8] bg-[#FFFAF4] px-3 py-2 text-xs font-semibold"
                  >
                    <option>New</option>
                    <option>Contacted</option>
                    <option>Closed</option>
                  </select>
                </div>
              ))}
            </div>
          )}

          {tab === 'reports' && (
            <div className="space-y-4">
              <h1 className="font-serif text-4xl font-semibold text-[#231F20]">Reports & Safety Queue</h1>
              {reports.map((r) => (
                <div key={r.id} className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E9DEC9] bg-white p-5 sm:flex-row sm:items-center">
                  <div>
                    <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#800020]">{r.category} • {r.reason}</span>
                    <p className="mt-1 text-sm font-bold text-[#231F20]">{r.profileName}</p>
                    <p className="text-xs text-[#5C5352]">{r.details}</p>
                    <p className="mt-1 text-[11px] text-[#8E8482]">Reported by {r.reportedBy} • {r.createdAt}</p>
                  </div>
                  <select
                    value={r.status}
                    onChange={(ev) => adminUpdateReportStatus(r.id, ev.target.value as typeof r.status)}
                    className="rounded-xl border border-[#D8CBB8] bg-[#FFFAF4] px-3 py-2 text-xs font-semibold"
                  >
                    <option>Open</option>
                    <option>Reviewing</option>
                    <option>Resolved</option>
                    <option>Dismissed</option>
                  </select>
                </div>
              ))}
            </div>
          )}

          {tab === 'stories' && (
            <div className="space-y-6">
              <h1 className="font-serif text-4xl font-semibold text-[#231F20]">Success Stories & Banners</h1>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {successStories.map((s) => (
                  <div key={s.id} className="flex items-center justify-between gap-4 rounded-2xl border border-[#E9DEC9] bg-white p-4">
                    <div>
                      <p className="font-serif text-xl font-semibold">{s.coupleNames}</p>
                      <p className="text-xs text-[#655C5B]">{s.category} • Sample Story</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => adminToggleStoryPublished(s.id)}
                      className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold ${
                        s.isPublished ? 'bg-[#1C5C43] text-white' : 'bg-[#F5EEE4] text-[#655C5B]'
                      }`}
                    >
                      {s.isPublished ? 'Published' : 'Hidden'}
                    </button>
                  </div>
                ))}
              </div>
              <h2 className="font-serif text-2xl font-semibold text-[#231F20]">Section Hero Banners</h2>
              <div className="space-y-3">
                {banners.map((b) => (
                  <div key={b.id} className="flex items-center justify-between rounded-2xl border border-[#E9DEC9] bg-white p-4">
                    <div>
                      <p className="font-semibold text-[#231F20]">{b.title}</p>
                      <p className="text-xs text-[#655C5B]">{b.category} — {b.subtitle}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => adminToggleBannerActive(b.id)}
                      className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold ${
                        b.active ? 'bg-[#800020] text-white' : 'bg-[#F5EEE4] text-[#655C5B]'
                      }`}
                    >
                      {b.active ? 'Active' : 'Paused'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'notifications' && (
            <div className="max-w-xl space-y-4 rounded-3xl border border-[#E9DEC9] bg-white p-6">
              <h1 className="font-serif text-3xl font-semibold text-[#231F20]">Broadcast Section Notification</h1>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!broadcastTitle.trim() || !broadcastBody.trim()) return;
                  adminBroadcastNotification(broadcastCat, broadcastTitle, broadcastBody);
                  setBroadcastTitle('');
                  setBroadcastBody('');
                }}
                className="space-y-3"
              >
                <select
                  value={broadcastCat}
                  onChange={(e) => setBroadcastCat(e.target.value as MatrimonialCategory)}
                  className="w-full rounded-xl border border-[#D8CBB8] bg-[#FFFAF4] px-3.5 py-2.5 text-sm"
                >
                  <option value="never-married">Never Married Section Only</option>
                  <option value="second-marriage">Second Marriage Section Only</option>
                </select>
                <input
                  type="text"
                  value={broadcastTitle}
                  onChange={(e) => setBroadcastTitle(e.target.value)}
                  placeholder="Notification title"
                  className="w-full rounded-xl border border-[#D8CBB8] bg-[#FFFAF4] px-3.5 py-2.5 text-sm"
                />
                <textarea
                  rows={3}
                  value={broadcastBody}
                  onChange={(e) => setBroadcastBody(e.target.value)}
                  placeholder="Message body..."
                  className="w-full rounded-xl border border-[#D8CBB8] bg-[#FFFAF4] px-3.5 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  className="cursor-pointer rounded-full bg-[#800020] px-6 py-2.5 text-sm font-semibold text-white"
                >
                  Send Broadcast
                </button>
              </form>
            </div>
          )}

          {tab === 'roles' && (
            <div className="space-y-4">
              <h1 className="font-serif text-4xl font-semibold text-[#231F20]">Admin Roles & Permissions (RBAC)</h1>
              <div className="overflow-hidden rounded-3xl border border-[#E9DEC9] bg-white shadow-sm">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#FBF6EC] text-xs font-bold uppercase tracking-wider text-[#655C5B]">
                    <tr>
                      <th className="px-5 py-3.5">Administrator</th>
                      <th className="px-4 py-3.5">Role</th>
                      <th className="px-4 py-3.5">Section Scope</th>
                      <th className="px-4 py-3.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F2E9DB]">
                    {adminRoles.map((r) => (
                      <tr key={r.id}>
                        <td className="px-5 py-3.5">
                          <p className="font-semibold text-[#231F20]">{r.name}</p>
                          <p className="text-xs text-[#7A6F6D]">{r.email}</p>
                        </td>
                        <td className="px-4 py-3.5 font-medium">{r.role}</td>
                        <td className="px-4 py-3.5 text-xs text-[#5C5352]">{r.scope}</td>
                        <td className="px-4 py-3.5">
                          <span className="rounded-full bg-[#E9F5EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#1C5C43]">
                            Active
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
