import data from '@/lib/ticket-data.json';

export const campgroundFeatures = {
  vip: 'VIP campground',
  electric: 'Electric sites',
  social: 'Active & social',
  quiet: 'Wooded, neighborly setting',
  accessible: 'Accessible sites',
  lake: 'Lake views',
  mixed: 'Mixed ages',
  relocated: 'New 2027 location',
} as const;

type Feature = keyof typeof campgroundFeatures;
type CampgroundProfile = {
  name: string;
  logo?: string;
  points: {x: number; y: number}[];
  concerts: string;
  activity: string;
  power: string;
  ages: string;
  features: Feature[];
};

const profiles = {
  vip: {
    name: 'VIP', logo: 'VIP', points: [{x: 31.7, y: 45.5}],
    concerts: 'Behind the Main Stage · easy walk', activity: 'VIP showers and restrooms',
    power: 'Standard and electric sites', ages: 'Festival age rules apply',
    features: ['vip', 'electric'],
  },
  sallie: {
    name: 'Lake Sallie', logo: 'Lake-Sallie', points: [{x: 16.4, y: 28.5}],
    concerts: 'Easy access to the concert bowl', activity: 'Lakeside · Wrap Shack near showers',
    power: 'Electric in South Sallie · standard elsewhere', ages: 'All ages',
    features: ['lake', 'electric', 'accessible'],
  },
  northwoods: {
    name: 'Northwoods', logo: 'Northwoods', points: [{x: 45.5, y: 13}],
    concerts: 'North of the Barn Stage', activity: 'Wooded and hilly · neighborly',
    power: 'Limited electric sites', ages: 'Multigenerational',
    features: ['quiet', 'electric', 'accessible'],
  },
  oatfield: {
    name: 'Oatfield', logo: 'Oatfield', points: [{x: 65.4, y: 22}],
    concerts: 'Northeast side · County Road 22 underpass', activity: 'Room for a range of camping setups',
    power: 'Standard sites', ages: 'Mixed ages',
    features: ['mixed'],
  },
  blueox: {
    name: 'Blue Ox', logo: 'Blue-Ox', points: [{x: 50, y: 56}],
    concerts: 'South of the concert area', activity: 'Lively daytime gatherings',
    power: 'Limited electric sites', ages: 'Mixed ages',
    features: ['social', 'electric'],
  },
  viking: {
    name: 'Viking', logo: 'Viking', points: [{x: 74.2, y: 33.5}],
    concerts: 'North near Oatfield for 2027', activity: 'Separate campground beside Oatfield',
    power: 'Standard sites', ages: 'Festival age rules apply',
    features: ['relocated'],
  },
  accessible: {
    name: 'Accessible', points: [{x: 33.3, y: 19.5}, {x: 18.6, y: 32.2}],
    concerts: 'Easy concert bowl access from Lake Sallie and Northwoods',
    activity: 'Government-issued placard or disability plate required',
    power: 'Confirm availability with Accessible Services', ages: 'Festival age rules apply',
    features: ['accessible'],
  },
} satisfies Record<string, CampgroundProfile>;

export const campgrounds = Object.entries(profiles).map(([id, profile]) => ({
  ...(profile as CampgroundProfile),
  id,
  detail: data.camping.campgrounds.find(camp => camp.name === profile.name)!.detail,
}));

export const siteSetup = [
  'Staff assign sites at check-in. Natural terrain means sizes and shapes vary. Most sites are about 1,000 square feet.',
  'One vehicle or steering unit and one sleeping unit per site. An RV counts as both. All tents, gear and vehicles must fit.',
  'Buy two sites ahead of time for a rig over 40 feet. If you arrive with one, a second site and any campground reassignment depend on availability.',
  'Northwoods is best for rigs up to 28 feet and has a firm 30-foot limit. Longer rigs may be moved if space is available.',
  'Arrive together and ask the campground manager at check-in if you want neighboring sites.',
  'Allow roughly 5–30 minutes to walk to the concert bowl, depending on your site. Golf cart taxis are available for hire.',
];

export const prohibitedItems = [
  'Illegal substances',
  'Firearms, weapons and ammunition',
  'Large hammers and sledgehammers',
  'Offensive displays or signs, including political or divisive flags',
  'Glass bottles and containers',
  'Alcohol beyond reasonable personal use',
  'Large external speakers or sound systems that disturb others',
  'Furniture, refrigerators and carpeting',
  'Personal golf carts, ATVs, scooters, e-bikes and skateboards',
  'Drones and other remote-controlled flying devices',
  'Fireworks',
  'Pets',
  'Kegs',
  'Lawn darts',
  'Unauthorized vending',
  'Firewood brought from off-site',
];

export const packingList = [
  ...data.camping.checklist,
  'Lawn games',
  'Pool',
  'Generator set up to vent above the camper',
];
