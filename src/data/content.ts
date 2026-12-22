import type {
  AdminUserRole,
  BannerItem,
  InterestRecord,
  MembershipEnquiry,
  MessageItem,
  NotificationItem,
  ReportRecord,
  SuccessStory,
} from '../types/matrimony';

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: 'ss-nm-1',
    category: 'never-married',
    coupleNames: 'Harish & Sowmya',
    location: 'Chennai, Tamil Nadu',
    weddingYear: '2025',
    quote: 'Both our families felt comfortable from the very first conversation.',
    story:
      'We connected through Mangalya Never Married when Sowmya’s parents shortlisted Harish’s profile. What stood out was the calm, respectful pace — detailed family values, verified credentials, and zero clutter. Six months later, we celebrated our morning muhurtham surrounded by family in Mylapore.',
    image: '/images/story-1.jpg',
    isSample: true,
    isPublished: true,
  },
  {
    id: 'ss-sm-1',
    category: 'second-marriage',
    coupleNames: 'Rajesh & Nandini',
    location: 'Kochi & Bengaluru',
    weddingYear: '2025',
    quote: 'Every new beginning deserves patience, warmth, and complete dignity.',
    story:
      'Having a dedicated Second Marriage section made all the difference. We never had to explain our past in awkward spaces. From the very first message, there was genuine kindness and shared appreciation for family life, blending our worlds gracefully.',
    image: '/images/story-2.jpg',
    isSample: true,
    isPublished: true,
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Choose Your Dedicated Section',
    description:
      'Select Never Married or Second Marriage. Your profiles, searches, matches, and memberships stay strictly within your chosen section.',
  },
  {
    number: '02',
    title: 'Build a Trusted Profile',
    description:
      'Share your education, family values, lifestyle, and preferences. Control exactly who views your photographs, horoscope, and contact details.',
  },
  {
    number: '03',
    title: 'Discover Curated Matches',
    description:
      'Use independent advanced filters, review verified profiles, shortlist favourites, and send thoughtful interests when you feel ready.',
  },
  {
    number: '04',
    title: 'Connect With Dignity',
    description:
      'Once an interest is mutually accepted, begin private conversations and involve families seamlessly at your own comfortable pace.',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Are Never Married and Second Marriage profiles kept completely separate?',
    a: 'Yes. Never Married and Second Marriage operate as two independent matrimonial sections. Profiles, search results, recommendations, interests, messaging, and membership subscriptions are never mixed between sections — and this separation is enforced in the database schema and Row Level Security rules as well.',
  },
  {
    q: 'How does Mangalya protect my privacy and photographs?',
    a: 'Members have granular controls over photo visibility (all section members, accepted matches only, or shortlisted only), horoscope access, income visibility, and contact detail requests. In live mode, photographs reside in private storage served only via signed URLs.',
  },
  {
    q: 'Are verification badges real in this preview?',
    a: 'This frontend preview uses clearly labelled fictional demo profiles to showcase the platform experience. Verification badges indicate profiles whose demo records have completed verification; live Aadhaar/KYC, OTP, and employment verification require connecting the Supabase backend.',
  },
  {
    q: 'How much do the membership plans cost?',
    a: 'Pricing is currently being finalised. You will not see invented prices, discounts, or active payment checkout anywhere on the platform. You can submit an enquiry through “Enquire Now” and our team will share official details once launched.',
  },
  {
    q: 'Who can register on the platform?',
    a: 'Registration is restricted to individuals meeting applicable legal marriage age requirements in India (21 years or older for men, 18 years or older for women). Parents, siblings, and relatives may also respectfully create profiles on behalf of family members.',
  },
  {
    q: 'What makes the Second Marriage section different?',
    a: 'It offers a warm, stigma-free experience exclusively for Divorced, Widow, Widower, and Separated members — with optional fields for previous marital status, children, living arrangements, and partner acceptance preferences so conversations begin with clarity and empathy.',
  },
];

export const INITIAL_INTERESTS: InterestRecord[] = [
  {
    id: 'int-1',
    category: 'never-married',
    fromProfileId: 'nm-p1',
    toProfileId: 'demo-user-nm',
    status: 'pending',
    note: 'Namaskaram, our family found your profile thoughtful and aligned with our values.',
    createdAt: '2026-12-20T09:15:00Z',
    updatedAt: '2026-12-20T09:15:00Z',
  },
  {
    id: 'int-2',
    category: 'never-married',
    fromProfileId: 'nm-p2',
    toProfileId: 'demo-user-nm',
    status: 'accepted',
    note: 'Would love to connect and learn more about your work and family.',
    createdAt: '2026-12-18T14:20:00Z',
    updatedAt: '2026-12-19T10:00:00Z',
  },
  {
    id: 'int-3',
    category: 'never-married',
    fromProfileId: 'demo-user-nm',
    toProfileId: 'nm-p3',
    status: 'pending',
    note: 'Liked your profile and shared interest in classical arts and travelling.',
    createdAt: '2026-12-19T18:45:00Z',
    updatedAt: '2026-12-19T18:45:00Z',
  },
  {
    id: 'int-4',
    category: 'second-marriage',
    fromProfileId: 'sm-p1',
    toProfileId: 'demo-user-sm',
    status: 'accepted',
    note: 'I appreciated how openly you described your family values and outlook.',
    createdAt: '2026-12-19T11:10:00Z',
    updatedAt: '2026-12-20T08:30:00Z',
  },
  {
    id: 'int-5',
    category: 'second-marriage',
    fromProfileId: 'sm-p2',
    toProfileId: 'demo-user-sm',
    status: 'pending',
    note: 'Wishing you well — would be glad to speak whenever comfortable.',
    createdAt: '2026-12-21T07:50:00Z',
    updatedAt: '2026-12-21T07:50:00Z',
  },
];

export const INITIAL_MESSAGES: MessageItem[] = [
  {
    id: 'msg-1',
    category: 'never-married',
    conversationWithId: 'nm-p2',
    senderId: 'nm-p2',
    text: 'Namaskaram! Thank you for accepting my interest. I hope you and your family are doing well.',
    createdAt: '2026-12-19T10:05:00Z',
    read: true,
  },
  {
    id: 'msg-2',
    category: 'never-married',
    conversationWithId: 'nm-p2',
    senderId: 'me',
    text: 'Hello Meera, thank you for reaching out. Yes, we are all doing well. I read that you work in product design in Bengaluru — that sounds wonderful.',
    createdAt: '2026-12-19T10:18:00Z',
    read: true,
  },
  {
    id: 'msg-3',
    category: 'never-married',
    conversationWithId: 'nm-p2',
    senderId: 'nm-p2',
    text: 'Yes, I have been in Bengaluru for four years now, though my parents are in Mysuru. Would your family be comfortable with a brief call this weekend?',
    createdAt: '2026-12-21T16:40:00Z',
    read: false,
  },
  {
    id: 'msg-4',
    category: 'second-marriage',
    conversationWithId: 'sm-p1',
    senderId: 'sm-p1',
    text: 'Hello! Thank you for accepting my interest. It is refreshing to be on a platform that feels calm and genuinely respectful.',
    createdAt: '2026-12-20T09:00:00Z',
    read: true,
  },
  {
    id: 'msg-5',
    category: 'second-marriage',
    conversationWithId: 'sm-p1',
    senderId: 'me',
    text: 'Thank you, Divya. I completely agree — taking things thoughtfully and honestly matters most to me as well.',
    createdAt: '2026-12-20T12:12:00Z',
    read: true,
  },
  {
    id: 'msg-6',
    category: 'second-marriage',
    conversationWithId: 'sm-p1',
    senderId: 'sm-p1',
    text: 'Would you be comfortable sharing how you like to spend quiet weekends with family? No rush at all.',
    createdAt: '2026-12-21T18:10:00Z',
    read: false,
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    category: 'never-married',
    type: 'interest',
    title: 'New Interest Received',
    body: 'Ananya (MG-NM-1041) sent you a matrimonial interest.',
    timestamp: '2h ago',
    read: false,
    relatedProfileId: 'nm-p1',
  },
  {
    id: 'notif-2',
    category: 'never-married',
    type: 'message',
    title: 'Unread Message from Meera',
    body: 'Would your family be comfortable with a brief call this weekend?',
    timestamp: '5h ago',
    read: false,
    relatedProfileId: 'nm-p2',
  },
  {
    id: 'notif-3',
    category: 'never-married',
    type: 'match',
    title: 'New Verified Match',
    body: '3 new verified Never Married profiles match your preferences.',
    timestamp: '1d ago',
    read: true,
  },
  {
    id: 'notif-4',
    category: 'second-marriage',
    type: 'message',
    title: 'Unread Message from Divya',
    body: 'Would you be comfortable sharing how you spend quiet weekends?',
    timestamp: '3h ago',
    read: false,
    relatedProfileId: 'sm-p1',
  },
  {
    id: 'notif-5',
    category: 'second-marriage',
    type: 'interest',
    title: 'New Interest Received',
    body: 'Priya (MG-SM-2042) sent you a respectful interest.',
    timestamp: '6h ago',
    read: false,
    relatedProfileId: 'sm-p2',
  },
];

export const INITIAL_ENQUIRIES: MembershipEnquiry[] = [
  {
    id: 'enq-1',
    category: 'never-married',
    planId: 'nm-gold',
    planName: 'Gold Membership',
    fullName: 'Sundar Ramanathan',
    mobile: '+91 98400 ••••1',
    email: 'sundar.r@example.in',
    notes: 'Enquiring on behalf of my daughter — would like launch pricing details.',
    status: 'New',
    createdAt: '2026-12-21',
  },
  {
    id: 'enq-2',
    category: 'second-marriage',
    planId: 'sm-premium',
    planName: 'Premium Membership',
    fullName: 'Lakshmi Menon',
    mobile: '+91 98450 ••••7',
    email: 'lakshmi.m@example.in',
    notes: 'Interested in confidential advisor-led matchmaking assistance.',
    status: 'Contacted',
    createdAt: '2026-12-20',
  },
];

export const INITIAL_REPORTS: ReportRecord[] = [
  {
    id: 'rep-1',
    category: 'never-married',
    profileId: 'nm-p6',
    profileName: 'Karthik (MG-NM-1046)',
    reason: 'Profile photo verification requested',
    details: 'Requested an updated recent photograph prior to family introduction.',
    reportedBy: 'MG-NM-1088',
    status: 'Open',
    createdAt: '2026-12-21',
  },
  {
    id: 'rep-2',
    category: 'second-marriage',
    profileId: 'sm-p4',
    profileName: 'Suresh (MG-SM-2044)',
    reason: 'Clarify location details',
    details: 'Member relocated recently; city field needs moderation review.',
    reportedBy: 'MG-SM-2091',
    status: 'Reviewing',
    createdAt: '2026-12-19',
  },
];

export const INITIAL_BANNERS: BannerItem[] = [
  {
    id: 'ban-1',
    category: 'never-married',
    title: 'Begin Your Forever',
    subtitle: 'Curated, family-trusted Never Married introductions across India & abroad.',
    active: true,
  },
  {
    id: 'ban-2',
    category: 'second-marriage',
    title: 'Every new beginning deserves a beautiful story.',
    subtitle: 'A dignified, respectful space for divorced, widowed, and separated members.',
    active: true,
  },
];

export const INITIAL_ADMIN_ROLES: AdminUserRole[] = [
  {
    id: 'adm-1',
    name: 'Bharathi Krishnamurthy',
    email: 'bharathi@mangalya.demo',
    role: 'Super Admin',
    scope: 'All Sections',
    active: true,
  },
  {
    id: 'adm-2',
    name: 'Arvind Subramanian',
    email: 'arvind@mangalya.demo',
    role: 'Section Manager',
    scope: 'Never Married',
    active: true,
  },
  {
    id: 'adm-3',
    name: 'Shalini Nair',
    email: 'shalini@mangalya.demo',
    role: 'Verification Officer',
    scope: 'Second Marriage',
    active: true,
  },
  {
    id: 'adm-4',
    name: 'Raghavendra Rao',
    email: 'raghav@mangalya.demo',
    role: 'Content Moderator',
    scope: 'All Sections',
    active: true,
  },
];

export const FILTER_OPTIONS = {
  religions: ['Hindu', 'Christian', 'Muslim', 'Jain', 'Sikh', 'Other'],
  communities: [
    'Brahmin - Iyer',
    'Brahmin - Iyengar',
    'Nair',
    'Reddy',
    'Chettiar',
    'Mudaliar',
    'Kamma',
    'Lingayat',
    'Vokkaliga',
    'Maratha',
    'Kayastha',
    'Punjabi Khatri',
    'Syrian Christian',
    'Agarwal',
  ],
  motherTongues: ['Tamil', 'Telugu', 'Kannada', 'Malayalam', 'Hindi', 'Marathi', 'Bengali', 'Gujarati', 'Punjabi'],
  countries: ['India', 'United States', 'United Kingdom', 'Singapore', 'UAE', 'Australia'],
  states: ['Tamil Nadu', 'Karnataka', 'Kerala', 'Telangana', 'Maharashtra', 'Delhi NCR', 'Gujarat', 'West Bengal'],
  cities: ['Chennai', 'Bengaluru', 'Hyderabad', 'Kochi', 'Coimbatore', 'Mysuru', 'Mumbai', 'Pune', 'Madurai', 'New Delhi'],
  educations: ['Bachelors', 'Masters', 'Doctorate', 'Medical', 'Professional'],
  occupations: [
    'Software & Technology',
    'Medicine & Healthcare',
    'Finance & Consulting',
    'Architecture & Design',
    'Academia & Research',
    'Business & Entrepreneurship',
    'Law & Policy',
    'Civil Services',
  ],
  incomeBands: ['10-20L', '20-35L', '35-60L', '60L+', 'Prefer not to say'],
};
