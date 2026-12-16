export const statuses = ['Not started','In progress','Needs content','Ready for review','Approved'] as const;
export type Progress = {slug:string;status:string;contentNeeds:string;notes:string;owner:string;updatedAt:string;updatedBy:string};
export const trackerEditorEmail = 'megan@spotlightmediafargo.com';

export type PublicProgress = Pick<Progress, 'slug' | 'status'>;

// These are the pages included in this publication. New routes start as Not started.
const readyForReview = [
  'home',
  'tickets-passes',
  'vip-experience',
  'stay',
  'camping',
  'off-site-lodging',
  'map-parking',
  'music',
  'festival-history',
  'experience',
  'festival-info',
  'sponsors',
  'work-at-wefest',
  'volunteering',
  'accessibility-information',
  'press-resources',
  'festival-app',
  'faqs',
  'wristband-activation',
  'contact-us',
  'design-system',
  'privacy-policy',
];

export const publishedProgress: {asOf: string; pages: PublicProgress[]} = {
  asOf: 'December 16, 2026',
  pages: [
    ...readyForReview.map(slug => ({slug, status: 'Ready for review'})),
    {slug: 'planning-guide', status: 'In progress'},
  ],
};
