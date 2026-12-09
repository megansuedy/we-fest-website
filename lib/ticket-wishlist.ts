import data from '@/lib/ticket-data.json';

type WishlistItem = {
  id: string;
  name: string;
  price: string;
  category: string;
  detail?: string;
  facts: readonly string[];
  href: string;
};

const items: WishlistItem[] = [
  ...data.tickets.map(ticket => ({
    ...ticket, category: 'Concert admission', facts: ticket.features,
  })),
  ...data.addOns.map(addOn => ({
    ...addOn, id: 'addon-' + addOn.id, category: 'Add-on',
    facts: addOn.facts ?? addOn.checkIn?.map(({date,hours,note}) => [date,hours,note].filter(Boolean).join(' · ')) ?? [],
    detail: addOn.id === 'camp-access' ? 'One wristband per person entering camp' : undefined,
  })),
  ...[data.camping.standard, data.camping.electric].map((site, index) => ({
    ...site, id: 'camp-pass-' + index, category: 'Campsite', detail: 'Campsite purchase, separate from admission',
  })),
  ...data.parking.map((pass, index) => ({
    ...pass, id: 'parking-pass-' + index, category: 'Parking', detail: pass.location,
  })),
];

export const ticketWishlistItems = new Map(items.map(item => [item.id, item]));
