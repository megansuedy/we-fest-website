import type {Metadata} from 'next';
import {getOwner,ownerSignInPath,ownerAuthConfigured} from '@/lib/owner-auth';
import {SiteHeader,SiteFooter} from '@/components/site-chrome';
import {PageTracker} from '@/components/page-tracker';
import './tracker.css';
export const dynamic='force-dynamic';
export const metadata:Metadata={title:'Page Tracker | WE Fest',robots:{index:false,follow:false}};
export default async function Page(){const user=await getOwner(); const allowed=Boolean(user);
return <><SiteHeader/><main id="main" className="tracker paper"><div className="tracker-heading"><p className="eyebrow">WE Fest website project</p><h1>Page tracker.</h1><p>Keep page work, content needs, and approvals in one place.</p></div>{allowed?<PageTracker/>:<section className="tracker-gate"><h2>Project workspace</h2><p>Sign in with the site owner account to view and update page progress.</p>{ownerAuthConfigured?<a href={ownerSignInPath('/page-tracker')} target="_top">Sign in with Google →</a>:<p>Owner sign-in is awaiting configuration.</p>}</section>}</main><SiteFooter/></>}
