'use client';

import {useState, useSyncExternalStore} from 'react';
import {ArrowRight, ChevronLeft, Heart} from 'lucide-react';
import {Tooltip, TooltipContent, TooltipProvider, TooltipTrigger} from '@/components/ui/tooltip';
import {ticketWishlistItems} from '@/lib/ticket-wishlist';

const cookieName = 'wefest_ticket_wishlist_v1';
const changeEvent = 'wefest:wishlist-change';
const maxAge = 60 * 60 * 24 * 365;

function readCookie() {
  return document.cookie.split('; ').find(cookie => cookie.startsWith(cookieName + '='))
    ?.slice(cookieName.length + 1) ?? '';
}

function wishlistIds(value: string | null) {
  return [...new Set((value ?? '').split(',').filter(id => ticketWishlistItems.has(id)))];
}

function subscribe(listener: () => void) {
  const events = [changeEvent, 'focus', 'pageshow'];
  for (const event of events) window.addEventListener(event, listener);
  return () => {
    for (const event of events) window.removeEventListener(event, listener);
  };
}

function useWishlist() {
  return useSyncExternalStore(subscribe, readCookie, () => null);
}

function writeWishlist(ids: string[]) {
  const value = ids.join(',');
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${cookieName}=${value}; Path=/; Max-Age=${ids.length ? maxAge : 0}; SameSite=Lax${secure}`;
  window.dispatchEvent(new Event(changeEvent));
  return readCookie() === value;
}

export function saveTicketWishlist(ids: string[]) {
  return writeWishlist(wishlistIds([...wishlistIds(readCookie()), ...ids].join(',')));
}

function removeTicketWishlist(id: string) {
  return writeWishlist(wishlistIds(readCookie()).filter(savedId => savedId !== id));
}

export function WishlistHeart({id}: {id: string}) {
  const saved = useSyncExternalStore(subscribe, () => wishlistIds(readCookie()).includes(id), () => false);
  const [failed, setFailed] = useState(false);
  const item = ticketWishlistItems.get(id);
  if (!item) return null;

  return (
    <span className="wf-wishlist-heart-control">
      <TooltipProvider delayDuration={250}>
        <Tooltip>
          <TooltipTrigger asChild>
            <button type="button" className="wf-wishlist-heart"
              aria-label={`Wishlist: ${item.name}`} aria-pressed={saved}
              onClick={() => {
                const wasSaved = wishlistIds(readCookie()).includes(id);
                setFailed(!(wasSaved ? removeTicketWishlist(id) : saveTicketWishlist([id])));
              }}>
              <Heart aria-hidden="true" />
            </button>
          </TooltipTrigger>
          <TooltipContent sideOffset={15} lineArrow className="wf-wishlist-tooltip">
            {saved ? 'Remove from Wishlist' : 'Add to Wishlist'}
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
      {failed && <span className="wf-wishlist-heart-error" role="status">Could not update your wishlist. Check whether cookies are enabled.</span>}
    </span>
  );
}

export function WishlistLink() {
  const count = wishlistIds(useWishlist()).length;
  return (
    <a href="/wishlist" className="wf-header-wishlist" aria-label={count ? `Wishlist, ${count} saved ${count === 1 ? 'item' : 'items'}` : 'Wishlist'} title="Wishlist">
      <Heart aria-hidden="true" />
      {count > 0 && <span aria-hidden="true">{count}</span>}
    </a>
  );
}

export function WishlistContents() {
  const cookie = useWishlist();
  const items = wishlistIds(cookie).map(id => ticketWishlistItems.get(id)!);

  if (cookie === null) return <p role="status">Loading your wishlist…</p>;

  if (!items.length) {
    return (
      <div className="wf-wishlist-empty">
        <h2>Your wishlist is empty</h2>
        <p>Save individual items from Tickets &amp; Passes or save a full plan from the ticket finder.</p>
        <a className="cta" href="/planning-guide#ticket-finder">Find my tickets <ArrowRight aria-hidden="true" /></a>
      </div>
    );
  }

  return (
    <div className="wf-wishlist-layout">
      <ul className="wf-wishlist-items" aria-label="Saved tickets and passes">
        {items.map(item => (
          <li className="wf-wishlist-item" key={item.id}>
            <div>
              <p className="wf-eyebrow">{item.category}</p>
              <h2>{item.name}</h2>
              {item.detail && <p>{item.detail}</p>}
              {item.facts.length > 0 && <ul>{item.facts.map(fact => <li key={fact}>{fact}</li>)}</ul>}
            </div>
            <div className="wf-wishlist-item-actions">
              <strong className="wf-wishlist-price">{item.price}</strong>
              <a className="cta" href={item.href} aria-label={`Purchase now: ${item.name}`}>Purchase now <ArrowRight aria-hidden="true" /></a>
              <button type="button" onClick={() => removeTicketWishlist(item.id)}
                aria-label={`Remove ${item.name} from wishlist`}>Remove</button>
            </div>
          </li>
        ))}
      </ul>
      <aside className="wf-wishlist-summary" aria-labelledby="wishlist-summary-title">
        <h2 id="wishlist-summary-title">Your saved plan</h2>
        <p role="status">{items.length} saved {items.length === 1 ? 'item' : 'items'}</p>
        <p>Saved in this browser. Purchase items through their Front Gate Tickets links. Final prices, fees, and availability are confirmed at checkout.</p>
        <a href="/planning-guide#ticket-finder"><ChevronLeft aria-hidden="true" /> Back to the ticket finder</a>
      </aside>
    </div>
  );
}
