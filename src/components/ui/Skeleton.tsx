import React from 'react';

export const ProfileCardSkeleton: React.FC = () => (
  <div className="overflow-hidden rounded-2xl border border-[#E9DEC9] bg-white shadow-sm">
    <div className="aspect-[4/5] w-full skeleton-warm" />
    <div className="space-y-2.5 p-4">
      <div className="h-5 w-1/2 rounded-full skeleton-warm" />
      <div className="h-3.5 w-3/4 rounded-full skeleton-warm" />
      <div className="h-3.5 w-2/3 rounded-full skeleton-warm" />
      <div className="mt-4 flex gap-2">
        <div className="h-9 flex-1 rounded-full skeleton-warm" />
        <div className="h-9 flex-1 rounded-full skeleton-warm" />
      </div>
    </div>
  </div>
);

export const ListRowSkeleton: React.FC = () => (
  <div className="flex items-center gap-3 rounded-2xl border border-[#E9DEC9] bg-white p-3">
    <div className="h-14 w-14 shrink-0 rounded-full skeleton-warm" />
    <div className="flex-1 space-y-2">
      <div className="h-4 w-1/3 rounded-full skeleton-warm" />
      <div className="h-3 w-2/3 rounded-full skeleton-warm" />
    </div>
  </div>
);
