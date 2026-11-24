import type {Metadata} from 'next';
import {getOwner,ownerSignInPath,ownerAuthConfigured} from '@/lib/owner-auth';
import {SiteHeader,SiteFooter} from '@/components/site-chrome';
import {MediaLibrary} from '@/components/media-library';
import inventory from '@/lib/media-registry.json';
import '../page-tracker/tracker.css';
import './media.css';
export const dynamic='force-dynamic';
export const metadata:Metadata={title:'Media Library | WE Fest',robots:{index:false,follow:false}};
export default async function Page(){const user=await getOwner();return <><SiteHeader/><main id="main" className="tracker paper"><div className="tracker-heading"><p className="eyebrow">WE Fest website project</p><h1>Media library.</h1><p>The photo collection, ready for the web.</p></div>{Boolean(user)?<MediaLibrary photos={inventory}/>:<section className="tracker-gate"><h2>Project workspace</h2><p>Sign in with the site owner account to browse, preview, and reuse the photo collection.</p>{ownerAuthConfigured?<a href={ownerSignInPath('/media-library')} target="_top">Sign in with Google →</a>:<p>Owner sign-in is awaiting configuration.</p>}</section>}</main><SiteFooter/></>}
