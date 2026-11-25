import type {festivalPhoto} from '@/lib/festival-photos';

type PhotoPlacement = Parameters<typeof festivalPhoto>[0];
type Gallery = {title: string; photos: readonly PhotoPlacement[]};

const camping = [
  'camping-gallery-photo-04', 'camping-gallery-photo-03', 'camping-gallery-photo-05', 'camping-gallery-photo-01',
  'camping-gallery-photo-02', 'camping-gallery-photo-06', 'camping-gallery-photo-07',
  'camping-gallery-photo-08', 'camping-gallery-photo-09', 'experience-themes',
] satisfies PhotoPlacement[];

const music = [
  'press-resources-gallery-photo-01', 'press-resources-gallery-photo-04', 'press-resources-gallery-photo-07',
  'press-resources-gallery-photo-06', 'press-resources-gallery-photo-05', 'press-resources-gallery-photo-02', 'press-resources-gallery-photo-03',
] satisfies PhotoPlacement[];

const tickets = [
  'tickets-passes-gallery-photo-04', 'tickets-passes-gallery-photo-06', 'tickets-passes-gallery-photo-01', 'tickets-passes-gallery-photo-05',
  'tickets-passes-gallery-photo-07', 'tickets-passes-gallery-photo-03', 'tickets-passes-gallery-photo-02',
] satisfies PhotoPlacement[];

const aroundTheRanch = [
  'hero-getting-there', 'hero-map-parking', 'off-site-lodging-gallery-photo-02',
  'off-site-lodging-gallery-photo-04', 'off-site-lodging-gallery-photo-03', 'off-site-lodging-gallery-photo-05', 'off-site-lodging-gallery-photo-01',
] satisfies PhotoPlacement[];

const festival = [
  'faqs-gallery-photo-03', 'faqs-gallery-photo-04', 'faqs-gallery-photo-01',
  'experience-east-village', 'faqs-gallery-photo-02', 'faqs-gallery-photo-05',
  'faqs-gallery-photo-06', 'faqs-gallery-photo-07',
] satisfies PhotoPlacement[];

export const festivalGalleries: Readonly<Record<string, Gallery | undefined>> = {
  'tickets-passes': {title: 'Find Your Spot in the Crowd', photos: tickets},
  stay: {
    title: 'Make Yourself at Home',
    photos: [
      'stay-gallery-photo-01', 'stay-gallery-photo-04', 'stay-gallery-photo-07',
      'experience-dancing-card', 'stay-gallery-photo-06', 'stay-gallery-photo-03',
      'stay-gallery-photo-05', 'stay-gallery-photo-02',
    ],
  },
  camping: {title: 'Camping, Where the Fun happens', photos: camping},
  'off-site-lodging': {title: 'Settle In Near the Ranch', photos: aroundTheRanch},
  'map-parking': {
    title: 'Find Your Way to WE Fest',
    photos: ['map-parking-gallery-photo-01', 'map-parking-gallery-photo-03', 'map-parking-gallery-photo-05',
      'map-parking-gallery-photo-02', 'map-parking-gallery-photo-06', 'map-parking-gallery-photo-04'],
  },
  music: {
    title: 'Live from WE Fest',
    photos: [
      'music-gallery-lainey-wilson-crowd',
      'music-gallery-stella-lefty-stage',
      'music-gallery-randy-houser-band',
      'music-gallery-cooper-alan-guitar',
      'music-gallery-maggie-antone-stage',
      'music-gallery-nate-smith-crowd',
      'music-gallery-diamond-rio-stage',
      'music-gallery-lainey-wilson-runway',
      'music-gallery-kruse-brothers-band',
      'music-gallery-stella-lefty-runway',
      'music-gallery-nate-smith-vocals',
    ],
  },
  experience: {
    title: 'Around the Ranch',
    photos: [
      'experience-gallery-hangman',
      'experience-gallery-dance-contest',
      'experience-gallery-merch',
      'experience-gallery-campsite-flamingos',
      'experience-gallery-drinks-truck',
      'experience-gallery-neon-saloon',
      'experience-gallery-camp-cookout',
    ],
  },
  'festival-info': {
    title: 'A Look Around WE Fest',
    photos: [
      'info-gallery-entry',
      'info-gallery-campground-entrance',
      'info-gallery-hat-stand',
      'info-gallery-evening-crowd',
      'info-gallery-food-stand',
      'info-gallery-festival-friends',
      'info-gallery-neon-saloon',
      'info-gallery-blue-ox',
    ],
  },
  sponsors: {
    title: 'Out and About with Our Partners',
    photos: [
      'sponsors-gallery-red-bull',
      'sponsors-gallery-white-claw',
      'sponsors-gallery-country-financial',
      'sponsors-gallery-five-rocks',
      'sponsors-gallery-sun-cruiser',
      'sponsors-gallery-shooting-star',
    ],
  },
  'work-at-wefest': {
    title: 'Meet the People Behind WE Fest',
    photos: [
      'work-gallery-ems-team',
      'work-gallery-service-counter',
      'work-gallery-gate-security',
      'work-gallery-hospitality',
      'work-gallery-merchandise',
      'work-gallery-medical-crew',
      'work-gallery-neon-saloon',
    ],
  },
  volunteering: {
    title: 'The People Who Pitch In',
    photos: [
      'volunteer-gallery-welcome',
      'volunteer-gallery-stage-crew',
      'volunteer-gallery-grounds',
      'volunteer-gallery-neon',
      'volunteer-gallery-arrivals',
      'volunteer-gallery-serve',
      'volunteer-gallery-tent',
    ],
  },
  'accessibility-information': {
    title: 'Around the Festival Grounds',
    photos: [
      'access-gallery-west-gate-check',
      'access-gallery-west-express',
      'access-gallery-trading-post',
      'access-gallery-walkway',
      'access-gallery-festival-friends',
      'access-gallery-entrance-lanes',
    ],
  },
  'press-resources': {title: 'Scenes from WE Fest', photos: music},
  'festival-app': {
    title: 'Take the Weekend with You',
    photos: [
      'app-gallery-front-row', 'app-gallery-picnic', 'app-gallery-flyover',
      'app-gallery-friends', 'app-gallery-night-crowd', 'app-gallery-evening',
      'app-gallery-daytime',
    ],
  },
  faqs: {title: 'See What the Weekend Looks Like', photos: festival},
  'wristband-activation': {
    title: 'From the Gate to the Main Stage',
    photos: ['wristband-activation-gallery-photo-05', 'wristband-activation-gallery-photo-06', 'wristband-activation-gallery-photo-01',
      'wristband-activation-gallery-photo-03', 'wristband-activation-gallery-photo-04', 'wristband-activation-gallery-photo-02'],
  },
  'contact-us': {
    title: 'See You at the Ranch',
    photos: [
      'contact-us-gallery-photo-01', 'contact-us-gallery-photo-02', 'contact-us-gallery-photo-03',
      'contact-us-gallery-photo-04', 'contact-us-gallery-photo-05', 'contact-us-gallery-photo-06', 'contact-us-gallery-photo-07',
    ],
  },
};
