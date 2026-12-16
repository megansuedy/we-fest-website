import {getOwner} from '@/lib/owner-auth';
import {getDb, trackerDatabaseConfigured} from '@/db';
import {pageProgress,pageHistory} from '@/db/schema';
import {publishedProgress, statuses} from '@/lib/page-tracker';
import registry from '@/lib/page-registry.json';
import {desc,eq} from 'drizzle-orm';
export const dynamic = 'force-dynamic';
export async function GET(request: Request) {
 const user = await getOwner();
 const slug = new URL(request.url).searchParams.get('slug');
 const options = {headers: {'Cache-Control': 'private, no-store'}};
 if (slug && !user) {
  return Response.json({error: 'Only the site owner can view update history.'}, {...options, status: 403});
 }

 try {
  if (!user && !trackerDatabaseConfigured()) return Response.json(publishedProgress, options);
  const db = getDb();
  if (slug) {
   const history = await db.select().from(pageHistory).where(eq(pageHistory.slug, slug))
    .orderBy(desc(pageHistory.id)).limit(50);
   return Response.json({history}, options);
  }

  const pages = user
   ? await db.select().from(pageProgress)
   : await db.select({slug: pageProgress.slug, status: pageProgress.status}).from(pageProgress);
  return Response.json({pages}, options);
 } catch {
  return Response.json({error: 'Unable to load the tracker. Please try again.'}, {...options, status: 500});
 }
}
export async function POST(request:Request){
 const user=await getOwner();
 if(!user)return Response.json({error:'Only the site owner can update the tracker.'},{status:403});
 // Next.js can normalize the route URL to its internal hostname.
 const host=request.headers.get('host');
 const protocol=new URL(request.url).protocol;
 if(!host||request.headers.get('origin')!==protocol+'//'+host)return Response.json({error:'Invalid request origin.'},{status:403});
 let data:Record<string, unknown>;try{const raw=await request.json();if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error();data=raw as Record<string,unknown>}catch{return Response.json({error:'Invalid update.'},{status:400})}
 if(!registry.some(p=>p.slug===data.slug)||!statuses.some(s=>s===data.status)||['contentNeeds','notes','owner'].some(k=>typeof data[k]!=='string'||data[k].length>5000))return Response.json({error:'Check the page status and text fields.'},{status:400});
 const row={slug:data.slug as string,status:data.status as string,contentNeeds:(data.contentNeeds as string).trim(),notes:(data.notes as string).trim(),owner:(data.owner as string).trim(),updatedAt:new Date().toISOString(),updatedBy:user.displayName};
 try{const db=getDb();await db.batch([db.insert(pageProgress).values(row).onConflictDoUpdate({target:pageProgress.slug,set:row}),db.insert(pageHistory).values(row)]);return Response.json({page:row})}catch{return Response.json({error:'Your changes could not be saved. Please try again.'},{status:500})}
}
