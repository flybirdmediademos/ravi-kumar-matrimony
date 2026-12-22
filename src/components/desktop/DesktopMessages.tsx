import React, { useEffect, useState } from 'react';
import { ArrowLeft, Lock, MessageCircle, Send, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatShortTime } from '../../services/storage';
import { CategoryBadge, DemoTag } from '../ui/Badge';

export const MessagingInterface: React.FC<{ mobileFullScreen?: boolean }> = ({ mobileFullScreen = false }) => {
  const {
    activeCategory,
    allProfiles,
    interests,
    messages,
    activeChatProfileId,
    setActiveChatProfileId,
    sendMessage,
    markThreadRead,
    openProfile,
  } = useApp();

  const [draft, setDraft] = useState('');

  // Only show threads strictly within activeCategory where interest is accepted OR messages already exist
  const sectionAcceptedIds = Array.from(
    new Set([
      ...interests
        .filter((i) => i.category === activeCategory && i.status === 'accepted')
        .map((i) => (i.fromProfileId.startsWith('demo-user') ? i.toProfileId : i.fromProfileId)),
      ...messages.filter((m) => m.category === activeCategory).map((m) => m.conversationWithId),
    ])
  );

  const threads = sectionAcceptedIds
    .map((id) => allProfiles.find((p) => p.id === id && p.category === activeCategory))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const selectedId = activeChatProfileId && threads.some((t) => t.id === activeChatProfileId)
    ? activeChatProfileId
    : mobileFullScreen
    ? null
    : threads[0]?.id ?? null;

  const activePartner = threads.find((t) => t.id === selectedId) ?? null;
  const threadMessages = messages.filter(
    (m) => m.category === activeCategory && m.conversationWithId === selectedId
  );

  useEffect(() => {
    if (selectedId) markThreadRead(selectedId);
  }, [selectedId, messages.length]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedId || !draft.trim()) return;
    sendMessage(selectedId, draft);
    setDraft('');
  };

  const renderAvatar = (firstName: string, photo?: string) =>
    photo ? (
      <img src={photo} alt={firstName} className="h-11 w-11 rounded-full object-cover object-top" />
    ) : (
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F7ECEF] font-serif text-xl font-semibold text-[#800020]">
        {firstName[0]}
      </div>
    );

  // Mobile native chat view switching between list and full conversation
  if (mobileFullScreen) {
    if (activePartner) {
      return (
        <div className="flex h-[calc(100dvh-7.5rem)] flex-col bg-[#FFFAF4]">
          <div className="flex items-center gap-3 border-b border-[#E9DEC9] bg-white px-4 py-3">
            <button
              type="button"
              onClick={() => setActiveChatProfileId(null)}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#F5EEE4]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => openProfile(activePartner.id)}
              className="flex flex-1 cursor-pointer items-center gap-2.5 text-left"
            >
              {renderAvatar(activePartner.firstName, activePartner.photos[0])}
              <div>
                <p className="text-sm font-bold text-[#231F20]">{activePartner.firstName}</p>
                <p className="text-[11px] text-[#655C5B]">{activePartner.profileCode} • {activePartner.city}</p>
              </div>
            </button>
            <DemoTag label="Demo" />
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {threadMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.senderId === 'me' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
                    msg.senderId === 'me'
                      ? 'rounded-br-sm bg-[#800020] text-[#FFFAF4]'
                      : 'rounded-bl-sm border border-[#E9DEC9] bg-white text-[#231F20]'
                  }`}
                >
                  <p className="leading-relaxed">{msg.text}</p>
                  <p className={`mt-1 text-[10px] ${msg.senderId === 'me' ? 'text-[#F2E0BE]/80' : 'text-[#8E8482]'}`}>
                    {formatShortTime(msg.createdAt)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSend} className="flex items-center gap-2 border-t border-[#E9DEC9] bg-white px-3 py-2.5">
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Write a respectful message..."
              className="flex-1 rounded-full border border-[#D8CBB8] bg-[#FFFAF4] px-4 py-2.5 text-sm focus:border-[#800020] focus:outline-none"
            />
            <button
              type="submit"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#800020] text-white"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      );
    }

    return (
      <div className="space-y-3 px-4 py-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-3xl font-semibold text-[#231F20]">Messages</h2>
          <CategoryBadge category={activeCategory} />
        </div>
        <p className="text-xs text-[#655C5B]">
          Private messaging is unlocked only after mutual accepted interest.
        </p>
        {threads.length === 0 ? (
          <div className="rounded-3xl border border-[#E9DEC9] bg-white p-8 text-center">
            <MessageCircle className="mx-auto h-8 w-8 text-[#C9A66B]" />
            <p className="mt-2 font-serif text-xl text-[#231F20]">No active conversations</p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {threads.map((partner) => {
              const list = messages.filter((m) => m.category === activeCategory && m.conversationWithId === partner.id);
              const last = list[list.length - 1];
              const unread = list.filter((m) => m.senderId !== 'me' && !m.read).length;
              return (
                <button
                  key={partner.id}
                  type="button"
                  onClick={() => setActiveChatProfileId(partner.id)}
                  className="flex w-full cursor-pointer items-center gap-3 rounded-2xl border border-[#E9DEC9] bg-white p-3.5 text-left shadow-sm"
                >
                  {renderAvatar(partner.firstName, partner.photos[0])}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate font-semibold text-[#231F20]">{partner.firstName}</p>
                      {unread > 0 && (
                        <span className="rounded-full bg-[#800020] px-2 py-0.5 text-[10px] font-bold text-white">
                          {unread}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 truncate text-xs text-[#655C5B]">
                      {last?.text ?? 'Mutual connection — say Namaskaram'}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // Desktop Split-Pane Messaging
  return (
    <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <CategoryBadge category={activeCategory} />
          <h1 className="mt-2 font-serif text-4xl font-semibold text-[#231F20]">Private Messages</h1>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E9DEC9] bg-white px-4 py-2 text-xs text-[#655C5B]">
          <Lock className="h-3.5 w-3.5 text-[#1C5C43]" />
          Simulated demo chat • Consent-gated in live backend
        </div>
      </div>

      <div className="grid h-[600px] grid-cols-1 overflow-hidden rounded-3xl border border-[#E9DEC9] bg-white shadow-luxury md:grid-cols-12">
        {/* Conversation list */}
        <div className="border-r border-[#E9DEC9] md:col-span-4">
          <div className="border-b border-[#EFE6D8] px-4 py-3.5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#7A6F6D]">
              Mutual Connections ({threads.length})
            </p>
          </div>
          <div className="divide-y divide-[#F5EEE4] overflow-y-auto">
            {threads.map((partner) => {
              const list = messages.filter((m) => m.category === activeCategory && m.conversationWithId === partner.id);
              const last = list[list.length - 1];
              const unread = list.filter((m) => m.senderId !== 'me' && !m.read).length;
              const isSelected = partner.id === selectedId;
              return (
                <button
                  key={partner.id}
                  type="button"
                  onClick={() => setActiveChatProfileId(partner.id)}
                  className={`flex w-full cursor-pointer items-center gap-3 px-4 py-3.5 text-left transition ${
                    isSelected ? 'bg-[#F7ECEF]' : 'hover:bg-[#FFFAF4]'
                  }`}
                >
                  {renderAvatar(partner.firstName, partner.photos[0])}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-bold text-[#231F20]">{partner.firstName}</p>
                      {unread > 0 && (
                        <span className="rounded-full bg-[#800020] px-2 py-0.5 text-[10px] font-bold text-white">
                          {unread}
                        </span>
                      )}
                    </div>
                    <p className="truncate text-xs text-[#655C5B]">
                      {last?.text ?? 'Mutual connection'}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active chat */}
        <div className="flex flex-col md:col-span-8">
          {activePartner ? (
            <>
              <div className="flex items-center justify-between border-b border-[#EFE6D8] bg-[#FFFAF4] px-5 py-3.5">
                <button
                  type="button"
                  onClick={() => openProfile(activePartner.id)}
                  className="flex cursor-pointer items-center gap-3 text-left"
                >
                  {renderAvatar(activePartner.firstName, activePartner.photos[0])}
                  <div>
                    <p className="font-serif text-xl font-semibold text-[#231F20]">
                      {activePartner.firstName} <span className="font-sans text-xs font-normal text-[#7A6F6D]">({activePartner.profileCode})</span>
                    </p>
                    <p className="text-xs text-[#655C5B]">{activePartner.occupation} • {activePartner.city}</p>
                  </div>
                </button>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#F2F9F5] px-3 py-1 text-[11px] font-semibold text-[#1C5C43]">
                  <ShieldCheck className="h-3.5 w-3.5" /> Mutual Accepted
                </span>
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto bg-[#FFFAF4]/60 px-5 py-5">
                {threadMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.senderId === 'me' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[70%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
                        msg.senderId === 'me'
                          ? 'rounded-br-sm bg-[#800020] text-[#FFFAF4]'
                          : 'rounded-bl-sm border border-[#E9DEC9] bg-white text-[#231F20]'
                      }`}
                    >
                      <p className="leading-relaxed">{msg.text}</p>
                      <p className={`mt-1 text-[10px] ${msg.senderId === 'me' ? 'text-[#F2E0BE]/80' : 'text-[#8E8482]'}`}>
                        {formatShortTime(msg.createdAt)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSend} className="flex items-center gap-3 border-t border-[#EFE6D8] bg-white px-5 py-3.5">
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Write a respectful message..."
                  className="flex-1 rounded-full border border-[#D8CBB8] bg-[#FFFAF4] px-4 py-2.5 text-sm focus:border-[#800020] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#800020] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#5C0017]"
                >
                  <Send className="h-4 w-4" /> Send
                </button>
              </form>
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center p-10 text-center">
              <MessageCircle className="h-10 w-10 text-[#C9A66B]" />
              <p className="mt-3 font-serif text-2xl text-[#231F20]">Select a mutual match to chat</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
