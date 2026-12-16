import ticketData from '@/lib/ticket-data.json';

export type SeatingVariant='seating'|'vip'|'reserved'|'grandstand-deck'|'lower-grandstand'|'reserved-lawn-chair'|'general-admission'|'ga-plus'|'accessible-seats'|'pit';
export type SeatingTier={id:string;name:string;detail:string;fill:string;ink:string;pattern?:'lines'|'diagonal'|'dots';ticket:string};
export const seatingTiers:SeatingTier[]=[
 {id:'pit',name:'Pit Standing Area',detail:'Standing area immediately in front of the stage. A concert admission ticket is also required. Contact ticketing about accessible alternatives.',fill:'#171c1e',ink:'#fff0d3',ticket:'pit'},
 {id:'premium-platinum',name:'Premium Platinum VIP',detail:'Sections 5 & 6 · Rows 1–5',fill:'#43919d',ink:'#171c1e',ticket:'vip'},
 {id:'platinum',name:'Platinum VIP',detail:'Sections 5 & 6 · Rows 6–18',fill:'#b8d8dc',ink:'#171c1e',ticket:'vip'},
 {id:'premium-gold',name:'Premium Gold VIP',detail:'Sections 4 & 7 · Rows 1–18',fill:'#ea9e23',ink:'#171c1e',ticket:'vip'},
 {id:'gold',name:'Gold VIP',detail:'Sections 4–7 · Rows 19–26',fill:'#f2c471',ink:'#171c1e',ticket:'vip'},
 {id:'blue',name:'Blue VIP',detail:'Sections 3 & 8 · Rows 1–26. Sections 4–7 · Rows 27–31.',fill:'#375365',ink:'#fff',ticket:'vip'},
 {id:'green',name:'Green VIP',detail:'Sections 3 & 8 · Rows 27–37. Sections 4–7 · Rows 32–36.',fill:'#43919d',ink:'#171c1e',pattern:'dots',ticket:'vip'},
 {id:'inner-reserved',name:'Inner Reserved',detail:'Sections 9 & 2 · Reserved stadium-style seats',fill:'#c45224',ink:'#fff',ticket:'reserved'},
 {id:'outer-reserved',name:'Outer Reserved',detail:'Sections 10 & 1 · Reserved stadium-style seats',fill:'#e4a085',ink:'#171c1e',ticket:'reserved'},
 {id:'lower-grandstand',name:'Lower Grandstand · LG',detail:'Shaded, assigned stadium-style seats. LG is the striped portion of the grandstand.',fill:'#b8d8dc',ink:'#171c1e',pattern:'lines',ticket:'lower-grandstand'},
 {id:'grandstand-deck',name:'Grandstand Deck · GD',detail:'Shared, unreserved stadium seating and standing space. Stairs only; no elevator or ramp.',fill:'#ea9e23',ink:'#171c1e',pattern:'dots',ticket:'grandstand-deck'},
 {id:'lawn-silver',name:'Reserved Lawn · Silver Circle',detail:'The Silver Circle areas shown in sections 104, 103 & 102, with lower areas beneath 104 & 103.',fill:'#cbd5d9',ink:'#171c1e',ticket:'reserved-lawn-chair'},
 {id:'lawn-tier-one',name:'Reserved Lawn · Tier 1',detail:'The reserved lawn area beneath section 102.',fill:'#375365',ink:'#fff',pattern:'diagonal',ticket:'reserved-lawn-chair'},
 {id:'lawn-tier-two',name:'Reserved Lawn · Tier 2',detail:'Section 101 and the adjacent upper wedge.',fill:'#43919d',ink:'#171c1e',ticket:'reserved-lawn-chair'},
 {id:'ga-plus',name:'GA+',detail:'The separate GA+ area to the left of section 10. Concert admission with GA+ amenities.',fill:'#ea9e23',ink:'#171c1e',ticket:'ga-plus'},
 {id:'ga-standing',name:'GA · Standing Area',detail:'General Admission standing-only area behind the reserved sections, beside section 104.',fill:'#e5ecee',ink:'#171c1e',ticket:'general-admission'},
 {id:'ga-chair',name:'GA · Bring Your Own Lawn Chair',detail:'General Admission lawn-chair area at the rear, below the reserved lawn areas.',fill:'#fff0d3',ink:'#171c1e',pattern:'dots',ticket:'general-admission'},
 {id:'accessible-vip',name:'Accessible VIP',detail:'The marked accessible VIP area on the stage-left side, outside section 8. Confirm arrangements with the festival team.',fill:'#171c1e',ink:'#fff',pattern:'lines',ticket:'accessible-seats'},
 {id:'accessible-area',name:'Accessible Seating Area',detail:'Marked accessible areas on the right side, beyond section 101. Contact Accessible Services to arrange the right option for your needs.',fill:'#375365',ink:'#fff',pattern:'lines',ticket:'accessible-seats'},
];
export const seatingGroups=[
 {id:'vip',name:'All VIP seating',detail:'VIP sections run left to right: 8, 7, 6, 5, 4, 3. Select a tier in the key for exact row ranges.'},
 {id:'reserved',name:'Inner & Outer Reserved',detail:'Inner Reserved: 9 on the left, 2 on the right. Outer Reserved: 10 on the left, 1 on the right.'},
 {id:'reserved-lawn-chair',name:'All Reserved Lawn Chair seating',detail:'Silver Circle, Tier 1, and Tier 2 areas. WE Fest supplies your assigned lawn chair.'},
 {id:'general-admission',name:'General Admission areas',detail:'Standing-only space at rear-left and a bring-your-own-lawn-chair area farther back. General Admission also extends through the broader rear grounds.'},
 {id:'accessible-seats',name:'Accessible seating areas',detail:'Accessible VIP is marked on the left, and additional accessible areas are marked on the right. Confirm your seating and access needs with WE Fest.'},
];
export const seatingVariants:SeatingVariant[]=['seating','vip','reserved','grandstand-deck','lower-grandstand','reserved-lawn-chair','general-admission','ga-plus','accessible-seats','pit'];
export const variantSelection=(variant:SeatingVariant)=>variant==='seating'?'all':variant;
export const seatingMapAssets=new Set(seatingVariants.map(v=>'/assets/inner/map-'+v+'.jpg'));

export const seatingPrices: Readonly<Partial<Record<string, {price: string; name?: string; soldOut?: boolean}>>> =
 ticketData.seatingPrices;
