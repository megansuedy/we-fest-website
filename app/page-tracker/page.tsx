import type {Metadata} from 'next';
import {getOwner, ownerAuthConfigured, ownerSignInPath} from '@/lib/owner-auth';
import {SiteHeader, SiteFooter} from '@/components/site-chrome';
import {PageTracker} from '@/components/page-tracker';
import './tracker.css';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Page Tracker | WE Fest',
  robots: {index: false, follow: false},
};

export default async function Page() {
  const canEdit = Boolean(await getOwner());

  return <>
    <SiteHeader />
    <main id="main" className="tracker paper">
      <div className="tracker-heading">
        <p className="eyebrow">WE Fest website project</p>
        <h1>Page tracker.</h1>
        <p>{canEdit ? 'Manage page progress, content needs, and approvals.' : 'Browse the progress of each WE Fest website page.'}</p>
        {!canEdit && ownerAuthConfigured &&
          <a className="tracker-owner-link" href={ownerSignInPath('/page-tracker')} target="_top">Owner sign-in with Google →</a>}
      </div>
      <PageTracker canEdit={canEdit} />
    </main>
    <SiteFooter />
  </>;
}
