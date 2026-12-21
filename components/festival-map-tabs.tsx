"use client";

import {useState, type ComponentProps} from 'react';
import {Accessibility} from 'lucide-react';
import {CampgroundMap} from '@/components/campground-map';
import {VenueMap} from '@/components/venue-map';
import {SeatingMap} from '@/components/seating-map';

const maps = ['Ranch', 'Venue', 'Seating'] as const;
const accessibilityNotes = {
  Ranch: 'Highlighted on the ranch map: accessible camping at Lake Sallie and Northwoods, and accessible parking by the Concert Bowl and at Hilltop Parking & Transit. Northwoods has accessible showers.',
  Venue: 'Highlighted on the venue map: accessible parking near the East Gate on County Highway 22.',
  Seating: 'Highlighted on the seating map: Accessible VIP and the Accessible Seating Area. Ask Accessible Services about reserved, wheelchair-platform, and General Admission options.',
};

export function FestivalMapTabs({highlightAccessibility = false, ranchMapOptions}: {
  highlightAccessibility?: boolean;
  ranchMapOptions?: Pick<ComponentProps<typeof CampgroundMap>, 'campgroundLinkLabel' | 'showLegend' | 'footerLink'>;
}) {
  const [map, setMap] = useState<(typeof maps)[number]>('Ranch');

  return (
    <>
      <div className="wf-chips" role="group" aria-label="Choose a festival map">
        {maps.map(name => (
          <button key={name} type="button" aria-pressed={map === name} onClick={() => setMap(name)}>
            {name}
          </button>
        ))}
      </div>
      {highlightAccessibility && (
        <p className="wf-access-map-note" role="status">
          <Accessibility aria-hidden="true" />
          <span>{accessibilityNotes[map]}</span>
        </p>
      )}
      {map === 'Ranch' && <CampgroundMap campgroundPath="/camping" highlightAccessibility={highlightAccessibility} {...ranchMapOptions} />}
      {map === 'Venue' && <VenueMap highlightAccessibility={highlightAccessibility} />}
      {map === 'Seating' && (
        <SeatingMap title="2027 seating overview" minimal highlightAccessibility={highlightAccessibility}
          variant={highlightAccessibility ? 'accessible-seats' : 'seating'} />
      )}
    </>
  );
}
