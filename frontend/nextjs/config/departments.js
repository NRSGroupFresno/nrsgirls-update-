/**
 * NRS Group - Multi-Department Configuration
 *
 * This file defines all departments/divisions under the NRS Group parent organization.
 * Each department can operate independently while being integrated under the main brand.
 */

export const parentOrganization = {
  name: 'NRS Group',
  tagline: 'Empowering Communities Through Innovation',
  description: 'A family of brands dedicated to entertainment, community building, and empowerment.',
  primaryColor: '#1a1a2e',
  accentColor: '#0070f3',
  logo: '/images/nrs-group-logo.png',
};

export const departments = {
  // DJ & Performer Platform
  nrsgirls: {
    id: 'nrsgirls',
    name: 'NRS Girls',
    shortName: 'Girls',
    tagline: 'DJ & Performer Platform',
    description: 'Premium DJ content platform with privacy-first features for performers.',
    primaryColor: '#0f0f0f',
    accentColor: '#ff1493',
    secondaryColor: '#8b008b',
    icon: '🎧',
    logo: '/images/nrsgirls-logo.png',
    features: [
      'DJ Mix Uploads & Streaming',
      'Performer Privacy Controls',
      'Premium Subscriptions',
      'Event Coordination',
    ],
    routes: {
      home: '/nrsgirls',
      pricing: '/nrsgirls/pricing',
      account: '/nrsgirls/account',
      djs: '/nrsgirls/djs',
      performers: '/nrsgirls/performers',
    },
    enabled: true,
  },

  // Mobile DJ Services
  nrsdjs: {
    id: 'nrsdjs',
    name: 'NRS DJs',
    shortName: 'DJs',
    tagline: 'Professional Mobile DJ Services',
    description: 'Book top-tier mobile DJs for weddings, parties, corporate events, and more.',
    primaryColor: '#1a1a2e',
    accentColor: '#00d4ff',
    secondaryColor: '#0099cc',
    icon: '🎵',
    logo: '/images/nrsdjs-logo.png',
    features: [
      'Wedding DJ Services',
      'Corporate Events',
      'Private Parties',
      'Sound Equipment Rental',
    ],
    routes: {
      home: '/nrsdjs',
      services: '/nrsdjs/services',
      booking: '/nrsdjs/booking',
      gallery: '/nrsdjs/gallery',
    },
    enabled: true,
  },

  // Event Production & Promotions
  nrsevents: {
    id: 'nrsevents',
    name: 'NRS Events',
    shortName: 'Events',
    tagline: 'Event Production & Promotions',
    description: 'Full-service event production, promotion, and management company.',
    primaryColor: '#1e0a3c',
    accentColor: '#ff6b35',
    secondaryColor: '#f7931e',
    icon: '🎪',
    logo: '/images/nrsevents-logo.png',
    features: [
      'Concert Production',
      'Festival Management',
      'Corporate Events',
      'Venue Partnerships',
    ],
    routes: {
      home: '/nrsevents',
      upcoming: '/nrsevents/upcoming',
      services: '/nrsevents/services',
      venues: '/nrsevents/venues',
    },
    enabled: true,
  },

  // Recording Studio & Music Production
  nrsstudio: {
    id: 'nrsstudio',
    name: 'NRS Studio',
    shortName: 'Studio',
    tagline: 'Professional Recording Studio',
    description: 'State-of-the-art recording studio for artists, podcasters, and content creators.',
    primaryColor: '#0d1b2a',
    accentColor: '#e63946',
    secondaryColor: '#a8dadc',
    icon: '🎙️',
    logo: '/images/nrsstudio-logo.png',
    features: [
      'Music Recording',
      'Podcast Production',
      'Mixing & Mastering',
      'Artist Development',
    ],
    routes: {
      home: '/nrsstudio',
      booking: '/nrsstudio/booking',
      services: '/nrsstudio/services',
      artists: '/nrsstudio/artists',
    },
    enabled: true,
  },

  // Merchandise & Apparel
  nrsmerch: {
    id: 'nrsmerch',
    name: 'NRS Merch',
    shortName: 'Merch',
    tagline: 'Official Merchandise & Apparel',
    description: 'Shop official NRS Group merchandise, artist gear, and exclusive drops.',
    primaryColor: '#121212',
    accentColor: '#ffd700',
    secondaryColor: '#c0c0c0',
    icon: '👕',
    logo: '/images/nrsmerch-logo.png',
    features: [
      'Artist Merchandise',
      'Event Exclusives',
      'Apparel Collections',
      'Custom Orders',
    ],
    routes: {
      home: '/nrsmerch',
      shop: '/nrsmerch/shop',
      artists: '/nrsmerch/artists',
      drops: '/nrsmerch/drops',
    },
    enabled: true,
  },

  // Community & Foundation
  nrsfoundation: {
    id: 'nrsfoundation',
    name: 'NRS Foundation',
    shortName: 'Foundation',
    tagline: 'Community Empowerment & Education',
    description: 'Non-profit arm focused on music education, community programs, and youth empowerment.',
    primaryColor: '#1b4332',
    accentColor: '#52b788',
    secondaryColor: '#95d5b2',
    icon: '💚',
    logo: '/images/nrsfoundation-logo.png',
    features: [
      'Music Education Programs',
      'Youth Mentorship',
      'Scholarship Fund',
      'Community Events',
    ],
    routes: {
      home: '/nrsfoundation',
      programs: '/nrsfoundation/programs',
      donate: '/nrsfoundation/donate',
      volunteer: '/nrsfoundation/volunteer',
    },
    enabled: true,
  },

  // Tech & Digital Services
  nrstech: {
    id: 'nrstech',
    name: 'NRS Tech',
    shortName: 'Tech',
    tagline: 'Digital Innovation & Technology',
    description: 'Technology division providing web development, apps, and digital solutions for the entertainment industry.',
    primaryColor: '#0a192f',
    accentColor: '#64ffda',
    secondaryColor: '#8892b0',
    icon: '💻',
    logo: '/images/nrstech-logo.png',
    features: [
      'Web Development',
      'Mobile Apps',
      'Streaming Platforms',
      'Digital Marketing',
    ],
    routes: {
      home: '/nrstech',
      services: '/nrstech/services',
      portfolio: '/nrstech/portfolio',
      contact: '/nrstech/contact',
    },
    enabled: true,
  },

  // Media & Content
  nrsmedia: {
    id: 'nrsmedia',
    name: 'NRS Media',
    shortName: 'Media',
    tagline: 'Content & Media Production',
    description: 'Media production company for video, photography, and content creation.',
    primaryColor: '#2d0a31',
    accentColor: '#9d4edd',
    secondaryColor: '#c77dff',
    icon: '🎬',
    logo: '/images/nrsmedia-logo.png',
    features: [
      'Music Videos',
      'Event Coverage',
      'Photography',
      'Social Media Content',
    ],
    routes: {
      home: '/nrsmedia',
      portfolio: '/nrsmedia/portfolio',
      services: '/nrsmedia/services',
      booking: '/nrsmedia/booking',
    },
    enabled: true,
  },
};

// Helper functions
export function getDepartment(id) {
  return departments[id] || null;
}

export function getAllDepartments() {
  return Object.values(departments).filter(dept => dept.enabled);
}

export function getDepartmentIds() {
  return Object.keys(departments).filter(id => departments[id].enabled);
}

export function getDepartmentByRoute(path) {
  const segment = path.split('/')[1];
  return departments[segment] || null;
}
