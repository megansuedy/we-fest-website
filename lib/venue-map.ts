type VenueArea = {
  name: string;
  detail: string;
  group: keyof typeof venueStyles;
  x: number;
  y: number;
  label: string[];
  shape?: string;
  width?: number;
};

export const venueStyles = {
  Stages: {fill: '#375365', ink: '#fffdf5'},
  'Seating & lawn': {fill: '#b8d8dc', ink: '#172934'},
  'VIP areas': {fill: '#f2c471', ink: '#172934'},
  'Gates & arrival': {fill: '#c45224', ink: '#fffdf5'},
  'Guest services': {fill: '#e5ecee', ink: '#172934'},
};

export const venueAreas: VenueArea[] = [
  {name: 'General Admission', group: 'Seating & lawn', x: 884, y: 415, label: ['GENERAL', 'ADMISSION'], shape: 'M776 332H997L988 490 883 508 790 558H776Z', detail: 'The main General Admission area is behind the reserved seating and lawn areas.'},
  {name: 'GA Lawn Chairs', group: 'Seating & lawn', x: 675, y: 418, label: ['GA LAWN', 'CHAIRS'], shape: 'M584 371H766V463H584Z', detail: 'The marked General Admission area for guests bringing their own lawn chairs.'},
  {name: 'Reserved Lawn', group: 'Seating & lawn', x: 678, y: 520, label: ['RESERVED', 'LAWN'], shape: 'M586 474H766V532L781 548V575H633L586 533Z', detail: 'Assigned lawn-chair seating behind the concert bowl. WE Fest provides the chair for this ticket type.'},
  {name: 'Grandstand', group: 'Seating & lawn', x: 583, y: 599, label: ['GRANDSTAND'], shape: 'M517 575H622L651 624 585 645 520 624Z', detail: 'The Grandstand is west of the Main Stage, next to reserved seating and the VIP West Bar.'},
  {name: 'Reserved Seating', group: 'Seating & lawn', x: 655, y: 658, label: ['RSVD'], shape: 'M625 615 691 627V698L625 661Z M847 627 911 608V656L847 693Z', detail: 'Reserved stadium-style seating flanks the VIP seats in the concert bowl.'},
  {name: 'GA+', group: 'Seating & lawn', x: 932, y: 575, label: ['GA+'], shape: 'M890 554 957 529 981 582 914 608Z', detail: 'The designated GA+ area sits on the east side of the bowl, above the reserved seating.'},
  {name: 'VIP Seats', group: 'VIP areas', x: 769, y: 652, label: ['VIP SEATS'], shape: 'M699 625H839V691L817 705H724L699 690Z', detail: 'Reserved stadium seating in front of the Main Stage. See the VIP seating chart for sections and rows.'},
  {name: 'Main Stage Pit', group: 'VIP areas', x: 769, y: 717, label: ['PIT'], width: 88, detail: 'The pit is directly in front of the Main Stage.'},
  {name: 'VIP West Bar', group: 'VIP areas', x: 507, y: 669, label: ['VIP WEST', 'BAR'], width: 120, detail: 'A VIP bar on the west side of the Main Stage, behind the Grandstand.'},
  {name: 'East VIP Hospitality', group: 'VIP areas', x: 969, y: 728, label: ['EAST VIP', 'HOSPITALITY'], shape: 'M907 679 1038 700 1022 779 922 798 891 762Z', detail: 'The VIP hospitality tent serves dinner Thursday through Saturday and lunch Friday and Saturday. A VIP bar is also located here.'},
  {name: 'Main Stage', group: 'Stages', x: 769, y: 774, label: ['MAIN STAGE'], shape: 'M675 748H863L849 802H689Z', detail: 'The main performance stage sits at the bottom of the concert bowl, just beyond the pit and VIP seats.'},
  {name: 'Barn Stage', group: 'Stages', x: 777, y: 99, label: ['BARN STAGE'], width: 157, detail: 'The Barn Stage is on the far side of the concert grounds from the Main Stage.'},
  {name: 'Trading Post Stage', group: 'Stages', x: 475, y: 270, label: ['TRADING POST', 'STAGE'], width: 153, detail: 'The Trading Post Stage is inside the venue near the West Gate.'},
  {name: 'West Gate', group: 'Gates & arrival', x: 297, y: 360, label: ['WEST GATE'], width: 127, detail: 'The west-side venue entrance is next to the shuttle loop stop.'},
  {name: 'West Express', group: 'Gates & arrival', x: 296, y: 442, label: ['WEST', 'EXPRESS'], width: 122, detail: 'Express entry for VIP, Inner and Outer Reserved, Lower Grandstand, and Grandstand Deck guests.'},
  {name: 'East Gate', group: 'Gates & arrival', x: 1123, y: 407, label: ['EAST GATE'], width: 124, detail: 'The east-side venue entrance is on the County Road 22 side of the grounds.'},
  {name: 'East VIP Gate', group: 'Gates & arrival', x: 1128, y: 661, label: ['EAST VIP', 'GATE'], width: 131, detail: 'This VIP entrance is next to East VIP Hospitality. Fast Lane access is available to Premium Platinum, Platinum, and Prancing Pony members.'},
  {name: 'Shuttle Loop Stop', group: 'Gates & arrival', x: 182, y: 286, label: ['SHUTTLE', 'LOOP STOP'], width: 130, detail: 'The venue shuttle stop is just outside the West Gate.'},
  {name: 'WE Bar', group: 'Guest services', x: 718, y: 254, label: ['WE BAR'], width: 103, detail: 'The WE Bar is at the north end of the festival grounds, toward the Barn Stage.'},
  {name: 'East Village', group: 'Guest services', x: 1132, y: 489, label: ['EAST VILLAGE'], width: 144, detail: 'East Village is outside the concert bowl near the East Gate.'},
  {name: 'VIP Camping', group: 'VIP areas', x: 1122, y: 780, label: ['VIP CAMPING'], width: 134, detail: 'The VIP campground is outside the concert grounds, near the East VIP Gate. Camp Access is required to enter the campgrounds.'},
  {name: 'First Aid', group: 'Guest services', x: 406, y: 562, label: ['✚ FIRST AID'], width: 123, detail: 'The marked first aid station is inside the west side of the venue, northwest of the VIP West Bar.'},
  {name: 'West Information', group: 'Guest services', x: 330, y: 283, label: ['WEST', 'INFORMATION'], width: 128, detail: 'An information or box office point is marked near the West Gate and shuttle stop.'},
  {name: 'East Information', group: 'Guest services', x: 1060, y: 330, label: ['EAST', 'INFORMATION'], width: 126, detail: 'An information or box office point is marked near the East Gate.'},
  {name: 'VIP Gate Information', group: 'Guest services', x: 1093, y: 576, label: ['VIP GATE', 'INFORMATION'], width: 126, detail: 'An information or box office point is marked just north of the East VIP Gate.'},
  {name: 'Accessible Parking', group: 'Guest services', x: 1330, y: 383, label: ['ACCESSIBLE', 'PARKING'], width: 148, detail: 'Reserved accessible parking is near the East Entrance on County Road 22.'},
  {name: 'West Restrooms', group: 'Guest services', x: 413, y: 456, label: ['WC'], width: 66, detail: 'Restrooms are marked just inside the west side, near West Express.'},
  {name: 'North Restrooms', group: 'Guest services', x: 812, y: 199, label: ['WC'], width: 66, detail: 'Restrooms are marked on the north side of the venue near the WE Bar.'},
  {name: 'East Restrooms', group: 'Guest services', x: 1024, y: 253, label: ['WC'], width: 66, detail: 'Restrooms are marked along the east side of the grounds, north of the East Gate.'},
  {name: 'VIP Gate Restrooms', group: 'Guest services', x: 988, y: 621, label: ['WC'], width: 66, detail: 'Restrooms are marked inside the grounds between GA+ and the East VIP Gate.'},
];
