'use client';
import {useEffect,useState} from 'react';
import registry from '@/lib/page-registry.json';
import {PageTrackerSitemap} from '@/components/page-tracker-sitemap';
import {statuses,type Progress,type PublicProgress} from '@/lib/page-tracker';
const empty=(slug:string):Progress=>({slug,status:'Not started',contentNeeds:'',notes:'',owner:'',updatedAt:'',updatedBy:''});
const date=(value:string)=>value?new Date(value).toLocaleString('en-US',{dateStyle:'medium',timeStyle:'short'}):'No updates yet';
type TrackerRow = PublicProgress & Partial<Progress>;

async function fetchProgress(signal?: AbortSignal) {
 const response = await fetch('/api/page-tracker', { cache: 'no-store', signal });
 const data = await response.json() as { error?: string; pages: TrackerRow[]; asOf?: string };
 if (!response.ok) throw Error(data.error);
 return data;
}
function progressError(error: unknown) {
 return error instanceof Error ? error.message : 'Unable to load tracker.';
}
export function PageTracker({canEdit}: {canEdit: boolean}){
 const [snapshotDate,setSnapshotDate]=useState('');
 const [view,setView]=useState<'sitemap'|'list'>('sitemap');
 const [rows,setRows]=useState<TrackerRow[]>([]),[loading,setLoading]=useState(true),[error,setError]=useState(''),[query,setQuery]=useState(''),[filter,setFilter]=useState('All pages'),[group,setGroup]=useState('All sections'),[draft,setDraft]=useState<Progress|null>(null),[saving,setSaving]=useState(false),[message,setMessage]=useState(''),[history,setHistory]=useState<Progress[]>([]),[historyLoading,setHistoryLoading]=useState(false),[historyError,setHistoryError]=useState('');
 useEffect(() => {
  const controller = new AbortController();
  fetchProgress(controller.signal)
   .then(({pages, asOf}) => {
    if (!controller.signal.aborted) {
     setRows(pages);
     setSnapshotDate(asOf ?? '');
    }
   })
   .catch(error => { if (!controller.signal.aborted) setError(progressError(error)); })
   .finally(() => { if (!controller.signal.aborted) setLoading(false); });
  return () => controller.abort();
 }, []);
 async function retryLoad() {
  setLoading(true);
  setError('');
  try {
   const {pages, asOf} = await fetchProgress();
   setRows(pages);
   setSnapshotDate(asOf ?? '');
  } catch (error) {
   setError(progressError(error));
  } finally {
   setLoading(false);
  }
 }
 async function edit(row:Progress){setDraft({...row});setMessage('');setHistory([]);setHistoryError('');setHistoryLoading(true);try{const r=await fetch('/api/page-tracker?slug='+encodeURIComponent(row.slug),{cache:'no-store'});const d=await r.json() as {error?:string;pages:Progress[];history:Progress[];page:Progress};if(!r.ok)throw Error(d.error);setHistory(d.history)}catch{setHistoryError('Could not load update history.')}finally{setHistoryLoading(false)}}
 async function save(e:React.FormEvent){e.preventDefault();if(!draft)return;setSaving(true);setMessage('');try{const r=await fetch('/api/page-tracker',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(draft)});const d=await r.json() as {error?:string;pages:Progress[];history:Progress[];page:Progress};if(!r.ok)throw Error(d.error);setRows(prev=>[...prev.filter(p=>p.slug!==d.page.slug),d.page]);setDraft(null);setMessage('Page update saved.')}catch(e){setMessage(e instanceof Error?e.message:'Unable to save.')}finally{setSaving(false)}}
 const pages=registry.map(p=>({...p,...empty(p.slug),...rows.find(r=>r.slug===p.slug)}));
 const visible=pages.filter(p=>(filter==='All pages'||p.status===filter)&&(group==='All sections'||p.group===group)&&`${p.title} ${p.owner} ${p.contentNeeds} ${p.notes}`.toLowerCase().includes(query.toLowerCase()));
 return <><div className="tracker-summary">{['All pages','In progress','Needs content','Approved'].map(s=><button key={s} onClick={()=>setFilter(s)} aria-pressed={filter===s}><strong>{s==='All pages'?pages.length:pages.filter(p=>p.status===s).length}</strong><span>{s}</span></button>)}</div>{snapshotDate && <p className="tracker-help">Status snapshot from {snapshotDate}.</p>}<div className="tracker-view-switch" role="group" aria-label="Tracker view">
  <button type="button" aria-pressed={view==='sitemap'} onClick={()=>setView('sitemap')}>Site map view</button>
  <button type="button" aria-pressed={view==='list'} onClick={()=>setView('list')}>List view</button>
 </div><div className="tracker-tools"><label>Search pages<input value={query} onChange={e=>setQuery(e.target.value)} placeholder={canEdit ? "Page, owner, or content need" : "Search by page name"} type="search"/></label><label>Status<select value={filter} onChange={e=>setFilter(e.target.value)}>{['All pages',...statuses].map(s=><option key={s}>{s}</option>)}</select></label><label>Section<select value={group} onChange={e=>setGroup(e.target.value)}>{['All sections',...new Set(registry.map(p=>p.group))].map(g=><option key={g}>{g}</option>)}</select></label></div><p role="status" className="tracker-message">{message}</p>{loading?<p>Loading page progress…</p>:error?<div role="alert"><p>{error}</p><button className="tracker-button" onClick={retryLoad}>Try again</button></div>:<><p className="tracker-count">Showing {visible.length} of {pages.length} pages</p>{!visible.length ? <p className="tracker-count">No pages match these filters.</p>
  : view==='sitemap' ? <PageTrackerSitemap pages={visible} onEdit={canEdit ? edit : undefined} />
  : <div className={canEdit ? "tracker-table-wrap" : "tracker-table-wrap tracker-public-table"}><table><thead><tr><th>Page</th><th>Status</th>{canEdit && <><th>Content needed / notes</th><th>Owner</th><th>Last update</th><th><span className="sr-only">Actions</span></th></>}</tr></thead><tbody>{visible.map(p=><tr key={p.slug}><td><small>{p.group}</small><a href={p.slug==='home'?'/':'/'+p.slug} target="_blank" rel="noreferrer">{p.title} ↗</a></td><td><span className={'tracker-status status-'+p.status.toLowerCase().replaceAll(' ','-')}>{p.status}</span></td>{canEdit && <><td><p>{p.contentNeeds||'No content needs logged'}</p>{p.notes&&<p className="tracker-note">{p.notes}</p>}</td><td>{p.owner||'Unassigned'}</td><td><small>{date(p.updatedAt)}{p.updatedBy&&<><br/>{p.updatedBy}</>}</small></td><td><button className="tracker-button" onClick={()=>edit(p)} aria-label={'Update '+p.title}>Update</button></td></>}</tr>)}</tbody></table></div>}</>}{canEdit&&draft&&<div className="tracker-overlay"><section role="dialog" aria-modal="true" aria-labelledby="tracker-edit-title" className="tracker-editor" onKeyDown={e=>{if(e.key==='Escape'&&!saving)setDraft(null);if(e.key==='Tab'){const list=Array.from(e.currentTarget.querySelectorAll<HTMLElement>('button:not(:disabled),select,input,textarea'));const first=list[0],last=list[list.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}}}><h2 id="tracker-edit-title">{registry.find(p=>p.slug===draft.slug)?.title}</h2><form onSubmit={save}><label>Status<select autoFocus value={draft.status} onChange={e=>setDraft({...draft,status:e.target.value})}>{statuses.map(s=><option key={s}>{s}</option>)}</select></label><label>Owner<input maxLength={5000} value={draft.owner} onChange={e=>setDraft({...draft,owner:e.target.value})} placeholder="Who is working on this page?"/></label><label>Content needed<textarea maxLength={5000} rows={3} value={draft.contentNeeds} onChange={e=>setDraft({...draft,contentNeeds:e.target.value})} placeholder="Copy, photos, details, or approvals still needed"/></label><label>Work notes<textarea maxLength={5000} rows={3} value={draft.notes} onChange={e=>setDraft({...draft,notes:e.target.value})} placeholder="What changed or what happens next?"/></label><p role="alert">{message}</p><div className="tracker-editor-actions"><button className="tracker-button" type="button" disabled={saving} onClick={()=>setDraft(null)}>Cancel</button><button className="tracker-button primary" disabled={saving} type="submit">{saving?'Saving…':'Save update'}</button></div></form><div className="tracker-history"><h3>Update history</h3>{historyLoading?<p>Loading history…</p>:historyError?<p>{historyError}</p>:history.length?history.map((h,i)=><article key={i}><strong>{h.status}</strong><small>{date(h.updatedAt)} · {h.updatedBy}</small>{h.owner&&<p>Owner: {h.owner}</p>}{h.contentNeeds&&<p>Content: {h.contentNeeds}</p>}{h.notes&&<p>{h.notes}</p>}</article>):<p>No updates recorded yet.</p>}</div></section></div>}</>;
}
