export const dailyLineupPoster = 'https://wefest.com/wp-content/uploads/2026/12/WE-Fest-daily-lineups-NOW-website-1080x1700-v121026.jpg';
export const stageBreakdown = 'https://www.valleynewslive.com/2026/12/08/we-fest-reveals-daily-performance-schedule-2027-festival/';

export const stages = ['Barn Stage', 'Main Stage', 'Trading Post Stage', 'GA+ Stage'] as const;
type Stage = typeof stages[number] | null;

type StageLineup = {
  stage: Stage;
  artists: readonly string[];
  afterHours?: string;
};

type FestivalDay = {
  date: string;
  label: string;
  shortLabel: string;
  kickoff?: boolean;
  lineups: readonly StageLineup[];
};

// Artist dates follow the festival poster. Stage assignments follow the reported
// stage breakdown. Keep the three poster-only assignments unset until verified.
export const festivalDays: readonly FestivalDay[] = [
  {
    date: '2027-08-04', label: 'Wednesday, August 4', shortLabel: 'Wed, Aug 4', kickoff: true,
    lineups: [
      {stage: 'Barn Stage', artists: ['george-birge', 'tyce-delk', 'slamabama', 'dj-dank-williams']},
    ],
  },
  {
    date: '2027-08-05', label: 'Thursday, August 5', shortLabel: 'Thu, Aug 5',
    lineups: [
      {stage: 'Main Stage', artists: ['tim-mcgraw', 'russell-dickerson', 'waylon-wyatt', 'neal-mccoy', 'colton-bowlin']},
      {stage: 'Trading Post Stage', artists: ['colton-bowlin', 'just-jayne'], afterHours: 'dj-dank-williams'},
      {stage: 'GA+ Stage', artists: ['brooklyn-marie', 'elija-osullivan']},
      {stage: null, artists: ['the-woodland-spring']},
    ],
  },
  {
    date: '2027-08-06', label: 'Friday, August 6', shortLabel: 'Fri, Aug 6',
    lineups: [
      {stage: 'Main Stage', artists: ['the-red-clay-strays', 'sam-barber', 'ole-60', 'tracy-byrd', 'sela-campbell']},
      {stage: 'Trading Post Stage', artists: ['landon-wilks', 'sela-campbell'], afterHours: 'dj-b-rock'},
      {stage: 'GA+ Stage', artists: ['jamie-hansen', '49th-parallel']},
      {stage: null, artists: ['van-the-free-candies']},
    ],
  },
  {
    date: '2027-08-07', label: 'Saturday, August 7', shortLabel: 'Sat, Aug 7',
    lineups: [
      {stage: 'Main Stage', artists: ['riley-green', 'dustin-lynch', 'midland', 'braxton-keith', 'kassi-ashton']},
      {stage: 'Trading Post Stage', artists: ['rob-langdon', 'kassi-ashton'], afterHours: 'dj-b-rock'},
      {stage: 'GA+ Stage', artists: ['chris-tungseth', 'brady-robertson']},
      {stage: null, artists: ['the-mighty-pines']},
    ],
  },
];

export const schedule = festivalDays.flatMap(day => day.lineups.flatMap(({stage, artists, afterHours}) => [
  ...artists.map(slug => ({slug, day, stage, afterHours: false})),
  ...(afterHours ? [{slug: afterHours, day, stage, afterHours: true}] : []),
]));

export const lineupDJs = [
  {slug: 'dj-dank-williams', name: 'DJ Dank Williams'},
  {slug: 'dj-b-rock', name: 'DJ B-Rock'},
];

export function stageLabel(stage: Stage) {
  return stage ?? 'Stage to be announced';
}
