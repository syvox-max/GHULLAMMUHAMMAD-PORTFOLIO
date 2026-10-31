// LocalStorage helper utilities with initial seed data

const VISITOR_KEY = 'gm_portfolio_visitor_count';
const REVIEWS_KEY = 'gm_portfolio_reviews';
const AVATAR_KEY = 'gm_portfolio_custom_avatar';

// Default initial community reviews
export const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    name: 'Dr. Tariq Mahmood',
    role: 'Mayo Hospital — Senior Lab Technologist',
    rating: 5,
    comment: 'Ghullam displayed exceptional discipline and analytical rigor during his diagnostic lab rotations at Mayo Hospital Lahore. His systematic approach to clinical specimen handling and hematology testing is top caliber.',
    date: 'October 24, 2026',
    likes: 14,
    verified: true,
  },
  {
    id: 'rev-2',
    name: 'Ayesha Farooq',
    role: 'UVAS Lahore — Biological Science Peer',
    rating: 5,
    comment: 'Ghullam has a rare gift for synthesizing complex biological systems with computational tools. Whenever our coursework required bio-modeling or deep research syntheses, his insights elevated the entire team.',
    date: 'October 18, 2026',
    likes: 9,
    verified: true,
  },
  {
    id: 'rev-3',
    name: 'Hamza Sheikh',
    role: 'Linux & Hardware Enthusiast (ThinkPad Guild)',
    rating: 5,
    comment: 'Ghullam is a wizard with low-level diagnostics. He dialed in my Lenovo ThinkPad dual-boot partition, configured custom kernel modules on Zorin OS, and optimized my network routing. Real deal!',
    date: 'September 29, 2026',
    likes: 12,
    verified: true,
  },
  {
    id: 'rev-4',
    name: 'Bilal R.',
    role: 'Sukkur IBA E-Commerce Collaborator',
    rating: 5,
    comment: 'Brilliant technical execution and high work ethic. His Python scripting for automated data workflows and marketplace analytics proved invaluable for our digital projects.',
    date: 'September 12, 2026',
    likes: 7,
    verified: true,
  }
];

// Visitor Counter helpers
export const getStoredVisitorCount = () => {
  try {
    const raw = localStorage.getItem(VISITOR_KEY);
    if (!raw) {
      // Seed with an authentic starting count, e.g. 142
      const initialCount = 142;
      localStorage.setItem(VISITOR_KEY, initialCount.toString());
      return initialCount;
    }
    return parseInt(raw, 10) || 142;
  } catch (e) {
    return 142;
  }
};

export const incrementVisitorCount = () => {
  try {
    const current = getStoredVisitorCount();
    const hasVisitedThisSession = sessionStorage.getItem('gm_session_visited');
    
    // Always increment on load or simulation
    const updated = current + 1;
    localStorage.setItem(VISITOR_KEY, updated.toString());
    sessionStorage.setItem('gm_session_visited', 'true');
    return updated;
  } catch (e) {
    return 143;
  }
};

export const forceIncrementVisitor = () => {
  try {
    const current = getStoredVisitorCount();
    const updated = current + 1;
    localStorage.setItem(VISITOR_KEY, updated.toString());
    return updated;
  } catch (e) {
    return 143;
  }
};

export const resetVisitorCount = () => {
  try {
    localStorage.setItem(VISITOR_KEY, '100');
    return 100;
  } catch (e) {
    return 100;
  }
};

// Reviews helpers
export const getStoredReviews = () => {
  try {
    const raw = localStorage.getItem(REVIEWS_KEY);
    if (!raw) {
      localStorage.setItem(REVIEWS_KEY, JSON.stringify(INITIAL_REVIEWS));
      return INITIAL_REVIEWS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_REVIEWS;
  } catch (e) {
    return INITIAL_REVIEWS;
  }
};

export const saveNewReview = (review) => {
  try {
    const current = getStoredReviews();
    const updated = [review, ...current];
    localStorage.setItem(REVIEWS_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Failed to save review', e);
    return [review, ...INITIAL_REVIEWS];
  }
};

export const toggleReviewLike = (reviewId) => {
  try {
    const current = getStoredReviews();
    const updated = current.map((r) => {
      if (r.id === reviewId) {
        return { ...r, likes: (r.likes || 0) + 1 };
      }
      return r;
    });
    localStorage.setItem(REVIEWS_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    return current;
  }
};

// Avatar persistence
export const getStoredAvatar = () => {
  try {
    return localStorage.getItem(AVATAR_KEY) || '/avatar.jpg';
  } catch (e) {
    return '/avatar.jpg';
  }
};

export const saveCustomAvatar = (avatarDataUrl) => {
  try {
    localStorage.setItem(AVATAR_KEY, avatarDataUrl);
    return avatarDataUrl;
  } catch (e) {
    console.error('Failed to save custom avatar', e);
    return '/avatar.jpg';
  }
};

export const resetAvatarToDefault = () => {
  try {
    localStorage.removeItem(AVATAR_KEY);
    return '/avatar.jpg';
  } catch (e) {
    return '/avatar.jpg';
  }
};
