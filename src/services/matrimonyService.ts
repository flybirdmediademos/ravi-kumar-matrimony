import type {
  MatrimonialCategory,
  MatrimonialProfile,
  MembershipPlan,
  SearchFilters,
} from '../types/matrimony';

/**
 * Service abstraction layer designed to mirror Supabase RPCs / RLS queries.
 * Every query MUST receive an explicit `category` and filters strictly within it.
 */
export const matrimonyService = {
  getProfilesByCategory(
    allProfiles: MatrimonialProfile[],
    category: MatrimonialCategory,
    options?: { includePending?: boolean }
  ): MatrimonialProfile[] {
    return allProfiles.filter((profile) => {
      if (profile.category !== category) return false;
      if (!options?.includePending && profile.approvalStatus !== 'approved') return false;
      return true;
    });
  },

  getMembershipsByCategory(
    allPlans: MembershipPlan[],
    category: MatrimonialCategory
  ): MembershipPlan[] {
    return allPlans.filter((plan) => plan.category === category && plan.isActive);
  },

  searchProfiles(
    allProfiles: MatrimonialProfile[],
    category: MatrimonialCategory,
    filters: SearchFilters,
    blockedIds: string[] = []
  ): MatrimonialProfile[] {
    // Enforce absolute category isolation first
    const scoped = allProfiles.filter(
      (p) =>
        p.category === category &&
        p.approvalStatus === 'approved' &&
        !p.privacy.profilePaused &&
        !blockedIds.includes(p.id)
    );

    const filtered = scoped.filter((p) => {
      // Extra defensive check against cross-section contamination
      if (category === 'never-married' && p.maritalStatus !== 'Never Married') return false;
      if (category === 'second-marriage' && p.maritalStatus === 'Never Married') return false;

      if (filters.query.trim()) {
        const q = filters.query.toLowerCase();
        const hay = `${p.firstName} ${p.profileCode} ${p.city} ${p.state} ${p.occupation} ${p.education} ${p.community} ${p.motherTongue}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      if (filters.gender !== 'All' && p.gender !== filters.gender) return false;
      if (p.age < filters.ageMin || p.age > filters.ageMax) return false;
      if (p.heightCm < filters.heightMinCm || p.heightCm > filters.heightMaxCm) return false;
      if (filters.religion !== 'All' && p.religion !== filters.religion) return false;
      if (filters.community !== 'All' && p.community !== filters.community) return false;
      if (filters.motherTongue !== 'All' && p.motherTongue !== filters.motherTongue) return false;
      if (filters.country !== 'All' && p.country !== filters.country) return false;
      if (filters.state !== 'All' && p.state !== filters.state) return false;
      if (filters.city !== 'All' && p.city !== filters.city) return false;
      if (filters.education !== 'All' && p.educationLevel !== filters.education) return false;
      if (filters.occupation !== 'All' && p.occupationCategory !== filters.occupation) return false;
      if (filters.incomeBand !== 'All' && p.incomeBand !== filters.incomeBand) return false;
      if (filters.verifiedOnly && !p.verification.isVerifiedProfile) return false;
      if (filters.withPhotosOnly && p.photos.length === 0) return false;

      // Second Marriage exclusive filters
      if (category === 'second-marriage') {
        if (filters.maritalStatusFilter !== 'All' && p.maritalStatus !== filters.maritalStatusFilter) {
          return false;
        }
        if (filters.childrenFilter === 'No Children' && p.hasChildren) return false;
        if (filters.childrenFilter === 'Has Children' && !p.hasChildren) return false;
        if (filters.acceptWithChildrenOnly && p.partnerAcceptance?.acceptWithChildren !== 'Yes') {
          return false;
        }
      }

      return true;
    });

    const sorted = [...filtered];
    switch (filters.sortBy) {
      case 'recent':
        sorted.sort((a, b) => b.joinedAt.localeCompare(a.joinedAt));
        break;
      case 'age-asc':
        sorted.sort((a, b) => a.age - b.age);
        break;
      case 'age-desc':
        sorted.sort((a, b) => b.age - a.age);
        break;
      case 'recommended':
      default:
        sorted.sort((a, b) => b.matchScore - a.matchScore);
        break;
    }

    return sorted;
  },

  getCategoryMeta(category: MatrimonialCategory) {
    if (category === 'never-married') {
      return {
        id: 'never-married' as const,
        label: 'Never Married',
        shortLabel: 'Never Married',
        tagline: 'Begin Your Forever',
        heroTitle: 'Begin Your Forever With Trust & Tradition',
        heroSubtitle:
          'Exclusively curated for unmarried men and women seeking their first marriage with dignity, family values, and complete privacy.',
        heroImage: '/images/hero-never-married.jpg',
        accentLabel: 'First Marriage Section',
        badgeClass: 'bg-[#800020] text-[#FFFAF4]',
      };
    }
    return {
      id: 'second-marriage' as const,
      label: 'Second Marriage',
      shortLabel: 'Second Marriage',
      tagline: 'A Beautiful New Beginning',
      heroTitle: 'Every new beginning deserves a beautiful story.',
      heroSubtitle:
        'A calm, respectful, and welcoming matrimonial space exclusively for Divorced, Widow, Widower, and Separated members seeking genuine companionship.',
      heroImage: '/images/hero-second-marriage.jpg',
      accentLabel: 'Second Marriage Section',
      badgeClass: 'bg-[#6F1D32] text-[#FFFAF4]',
    };
  },
};
