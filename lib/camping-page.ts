import data from '@/lib/ticket-data.json';

export const officialCampgroundMap = 'https://wefest.com/wp-content/uploads/2026/10/WE-Fest-Soo-Pass-Ranch-Map-100726.jpg';
export const ranchDirections = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(data.travel.address);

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
  concerts: string;
  power: string;
  summary: string;
  description: string;
  features: Feature[];
};

const profiles = {
  vip: {
    summary: "Camp behind the Main Stage, a short walk from the concert bowl.",
    description: "Pitch your tent or park your camper right behind the stage, a short walk from the concert bowl. VIP camping fills quickly and has its own showers and bathrooms. Any WE Fest admission ticket qualifies you to purchase a VIP campsite. Everyone staying in the campground also needs a Campground Access Pass.",
    name: 'VIP', logo: 'VIP',
    concerts: 'Behind the Main Stage · easy walk',
    power: 'Standard and electric sites',
    features: ['vip', 'electric'],
  },
  sallie: {
    summary: "All-ages lakeside camping with easy access to the music.",
    description: "One of the ranch’s most popular campgrounds welcomes all ages and pairs lake views with easy access to the music. Pick up a hot meal to go at the Wrap Shack near the showers. New sites with power are available in South Sallie. The remaining sites are standard camping without hookups.",
    name: 'Lake Sallie', logo: 'Lake-Sallie',
    concerts: 'Easy access to the concert bowl',
    power: 'Electric in South Sallie · standard elsewhere',
    features: ['lake', 'electric', 'accessible'],
  },
  northwoods: {
    summary: "A wooded, hilly campground with a neighborly feel, best for shorter rigs.",
    description: "This multigenerational campground has a friendly neighborhood feel. The wooded, hilly terrain works best for rigs 28 feet or shorter, and the campground’s maximum is 30 feet. Pack leveling blocks. A limited number of sites have hookups. The rest are standard camping without power.",
    name: 'Northwoods', logo: 'Northwoods',
    concerts: 'North of the Barn Stage',
    power: 'Limited electric sites',
    features: ['quiet', 'electric', 'accessible'],
  },
  oatfield: {
    summary: "Camp on the northeast side of the ranch, reached via the County Road 22 underpass.",
    description: "Find Oatfield on the northeast side of Soo Pass Ranch by taking the underpass at County Road 22. The campground accommodates all kinds of camping units and draws both younger and older campers.",
    name: 'Oatfield', logo: 'Oatfield',
    concerts: 'Northeast side · County Road 22 underpass',
    power: 'Standard sites',
    features: ['mixed'],
  },
  blueox: {
    summary: "A lively, mixed-age campground with daytime parties.",
    description: "One of the quickest campgrounds to sell out, Blue Ox attracts a mix of younger and older campers and stays lively with daytime parties. A limited number of sites have electric hookups. The others are standard sites without power.",
    name: 'Blue Ox', logo: 'Blue-Ox',
    concerts: 'South of the concert area',
    power: 'Limited electric sites',
    features: ['social', 'electric'],
  },
  viking: {
    summary: "Camp in Viking’s new 2027 location, just north near Oatfield.",
    description: "For 2027, Viking is moving north next to Oatfield, putting Viking campers closer to the festival action. The two neighbors are separate campgrounds, each with its own space and character.",
    name: 'Viking', logo: 'Viking',
    concerts: 'North near Oatfield for 2027',
    power: 'Standard sites',
    features: ['relocated'],
  },
  accessible: {
    summary: "Accessible campsites in Lake Sallie and Northwoods offer easy access to the concert bowl.",
    description: "Lake Sallie and Northwoods offer accessible campsites with straightforward access to the concert bowl. A disability parking placard or license plate is required. Contact Accessible Services at ada@wefest.com for help choosing a site.",
    name: 'Accessible',
    concerts: 'Easy concert bowl access from Lake Sallie and Northwoods',
    power: 'Confirm availability with Accessible Services',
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
