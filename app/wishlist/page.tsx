import type {Metadata} from 'next';
import {SiteFooter, SiteHeader} from '@/components/site-chrome';
import {WishlistContents} from '@/components/ticket-wishlist';

export const metadata: Metadata = {
  title: 'Ticket Wishlist — WE Fest 2027',
  description: 'Review your saved WE Fest tickets, camping options, and parking passes.',
  robots: {index: false},
};

export default function WishlistPage() {
  return (
    <div className="wf-inner-page">
      <SiteHeader />
      <main id="main" className="wf-wishlist-page">
        <div className="wf-container">
          <h1>My ticket wishlist</h1>
          <WishlistContents />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
