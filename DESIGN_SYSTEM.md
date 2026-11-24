# WE Fest design system

Built from the linked approved homepage and Figma file `g7vjGDBeIJSQyna0jYuxW6`, frame `68:129`. View the live component reference and complete page directory at `/design-system`.

## Foundations

- Slate blue `#375365`: navigation, footer, editorial panels.
- Festival red-orange `#c45224`: calls to action and interactive emphasis.
- Rust `#b74100`: display accents and small labels.
- Golden yellow `#ea9e23`: planning sections, selected controls, highlights and badges.
- Festival teal `#43919d`: editorial and map sections, photo accents and newsletter bands.
- Warm cream `#fff0d3`: page canvas with original supplied texture.
- Ink `#171c1e`: primary text.
- Barlow Condensed ExtraBold for headings, Barlow Condensed Regular for body copy. Montagu Slab Bold used sparingly on buttons and accents. All fonts are local.
- Spacing: 8, 16, 24, 32, 48, 64, 96px. Main content width 1280px or 88.9% of the viewport.
- Button radius 6px, field radius 8px, card and editorial photo radius 20px.

## Shared implementation

`components/site-chrome.tsx` owns navigation, footer, social links, CTAs, and the landscape banner. `components/inner-ui.tsx` provides breadcrumbs, split hero, sections, search, filters, FAQ answers, maps, source notes, cards, and callouts. `app/inner-pages.css` contains reusable responsive patterns and tokens. Page composition and content selection live in `components/inner-page.tsx`; `lib/page-registry.json` defines the complete supplied sitemap.

Use an editorial split hero, task-specific controls, and clear primary action. Keep essential requirements visible. Use photographs for atmosphere, maps for spatial information, and exact prices in comparison cards. Preserve original logos and source artwork proportions.

## Motion and accessibility

Subtle section entrances, button hover feedback, visible keyboard focus, native details and modal map dialogs. Respect reduced motion. Search and filter controls have labels; results announce counts. Layouts collapse at 1100px and 760px. Images use descriptive alternatives or empty alternatives when decorative.

## Content maintenance

Official WE Fest content and purchase URLs were checked November 10, 2026. Source data lives in `lib/ticket-data.json`, `lib/info-data.json`, and `lib/music-data.json`. Source links accompany operational information. Refresh official prices and inventory before launch. Unannounced 2027 schedules, town shuttles, activity registration and wristband activation remain explicitly pending. Earlier festival programs and vendor lists are labeled by year. Never turn an earlier-year registration link into a current one.

Purchases, job applications, media applications and wristband services use official providers. The contact composer opens an email draft for the visitor to review and send; it does not claim to submit a message. The homepage signup uses its existing mailing-list endpoint.

Palette updated from the supplied screenshot, including its embedded display-profile conversion to sRGB. Use dark ink or slate text on gold and teal for readable contrast. Red-orange remains the main action color; blue anchors the header and footer. Gold and teal are used as section surfaces throughout the sitemap, not just decoration.

## Navigation and button destinations

All menu and footer page links are internal. Non-purchase buttons lead to internal pages, sections, or dialogs. Only buttons labeled Buy now open verified Front Gate checkout URLs. Plain-text provider links remain available where an external service is needed, with source and social links retaining their original destinations. Artist cards open accessible local detail dialogs. Cross-page section URLs position the target after fonts and page content are ready. Privacy links use the internal privacy-information summary and link to the complete official notice.

Inner pages omit the repeated above-footer newsletter band; the homepage signup remains available. Tickets & Passes uses a page-wide search index across admission, add-ons, camping, parking, maps, payment information, and group sales. Search results jump to internal section or product anchors; ticket-type and price sorting remain independent.

## Lineup discovery and artist details

`components/lineup-browser.tsx` and `app/lineup.css` provide the four-column artist grid (three columns on tablets, two on phones), corner headliner tags, artist/song search, headliner filtering, and shareable `?artist=` dialogs. Profiles use concise sourced bios, verified song previews, optional click-to-load Spotify embeds, related artists and internal ticket/camping actions. Playback begins only on a visitor action and stops when closing or changing artists. The Woodland Spring and Brady Robertson have no verified in-page recording yet and display an explicit unavailable state. The other 28 artists have verified sample, Spotify, or video playback. Current lineup has 30 announced artists; schedules remain pending.

Inner hero photo backing and labels use black with white label text. Cut-out footer artwork overlaps the last section by 110px; content clearance preserves the final section’s controls and the original tree proportions.

## Interactive seating diagrams

`components/seating-map.tsx`, `lib/seating-map.ts`, and `app/seating-map.css` provide the shared seating diagrams for Tickets & Passes, VIP Experience, and Map & Parking. Use the site palette with labeled sections, contrasting row numbers, patterns, a selectable key, and an enlarged dialog. Product maps begin with their ticket area highlighted. All detail links stay internal. Keyboard activation, reduced motion, and mobile panning are supported.

Geometry, section numbers, and VIP row ranges follow the original official charts linked from the current WE Fest ticket page. Preserve those spatial facts when changing presentation. Keep operational ranch/venue/parking maps and original seating JPGs available. Diagrams are not to scale and do not claim live seat inventory.
