import type {festivalPhoto} from '@/lib/festival-photos';

type PhotoPlacement = Parameters<typeof festivalPhoto>[0];
type Gallery = {title: string; photos: readonly PhotoPlacement[]};

const camping = [
  'stay-camping', 'hero-camping', 'getting-there-ranch', 'home-story-camp-wide',
  'stay-ranch', 'home-card-camping', 'home-story-camp-people',
  'home-party-second-2', 'experience-lawn-games', 'experience-themes',
] satisfies PhotoPlacement[];

const music = [
  'home-story-stage-wide', 'home-story-stage-artist', 'hero-press-resources',
  'press-stage', 'hero-festival-history', 'home-story-ranch-wide', 'app-concert',
] satisfies PhotoPlacement[];

const tickets = [
  'home-card-tickets', 'tickets-group', 'music-ticket-callout', 'hero-tickets-passes',
  'hero-vip-experience', 'home-party-first-4', 'home-story-stage-wide',
] satisfies PhotoPlacement[];

const aroundTheRanch = [
  'hero-getting-there', 'hero-map-parking', 'getting-there-ranch',
  'home-card-parking', 'home-card-checklist', 'stay-lodging', 'stay-camping',
] satisfies PhotoPlacement[];

const festival = [
  'home-story-ranch-people', 'home-story-stage-wide', 'hero-camping',
  'experience-east-village', 'experience-dancing', 'home-story-vip-people',
  'home-story-ranch-wide', 'home-party-first-3',
] satisfies PhotoPlacement[];

export const festivalGalleries: Readonly<Record<string, Gallery | undefined>> = {
  'tickets-passes': {title: 'Find Your Spot in the Crowd', photos: tickets},
  stay: {
    title: 'Make Yourself at Home',
    photos: [
      'hero-volunteering', 'home-party-first-3', 'experience-east-village-card',
      'experience-dancing-card', 'home-party-second-1', 'home-story-stage-wide',
      'home-party-first-2', 'experience-explore',
    ],
  },
  camping: {title: 'Camping, Where the Fun happens', photos: camping},
  'off-site-lodging': {title: 'Settle In Near the Ranch', photos: aroundTheRanch},
  'map-parking': {
    title: 'Find Your Way to WE Fest',
    photos: ['hero-design-system', 'experience-east-village', 'press-stage',
      'home-story-stage-wide', 'vip-gallery-stage-sunset', 'home-story-ranch-wide'],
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
    photos: ['hero-wristband-activation', 'wristband-entry', 'home-card-checklist',
      'hero-festival-info', 'home-card-tickets', 'home-story-stage-wide'],
  },
  'contact-us': {
    title: 'See You at the Ranch',
    photos: [
      'work-crew', 'work-community', 'volunteering-community',
      'hero-work-at-wefest', 'hero-volunteering', 'hero-contact-us', 'home-card-checklist',
    ],
  },
};
