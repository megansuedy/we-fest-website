import inventory from '@/lib/media-registry.json';
/** Reuse a library asset by its stable Drive file ID. Place descriptive alt text at the point of use. */
export function LibraryPhoto({id,alt,className,priority=false}:{id:string;alt:string;className?:string;priority?:boolean}){
 const photo=inventory.find(p=>p.id===id);if(!photo||photo.approval==='Needs approval')return null;
 const path=`/api/media-library/${id}`;
 return <img src={`${path}/web`} srcSet={`${path}/thumb ${Math.min(480,photo.width)}w, ${path}/web ${photo.width}w`} sizes="(max-width: 700px) 100vw, 60vw" width={photo.width} height={photo.height} alt={alt} className={className} loading={priority?'eager':'lazy'} decoding="async"/>;
}
