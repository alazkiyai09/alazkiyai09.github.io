export const socialImages = {
  home: {
    path: '/images/social/home.png',
    alt: 'Azka Al Azkiyai, Solutions & Implementation Engineer in Jakarta, Indonesia.',
  },
  'missing-transactions': {
    path: '/images/social/missing-transactions.png',
    alt: 'Anonymized ITSEC Asia investigation. Three invented transaction IDs converge into one record after conversion.',
  },
  procureflow: {
    path: '/images/social/procureflow.png',
    alt: 'ProcureFlow compares fictional quotes. With freight included, Supplier B costs Rp500,000 less.',
  },
  releaseguard: {
    path: '/images/social/releaseguard.png',
    alt: 'ReleaseGuard simulated dispatch. Both responses return HTTP 200, but the new one lacks a delivery date.',
  },
  'fraudshield-rag': {
    path: '/images/social/fraudshield-rag.png',
    alt: 'FraudShield manual review of a public sample. Two transfers are 27 minutes apart. A third remains unverified.',
  },
} as const;

export type SocialImage = keyof typeof socialImages;

export function projectImage(slug: string): SocialImage {
  return Object.hasOwn(socialImages, slug) ? slug as SocialImage : 'home';
}
