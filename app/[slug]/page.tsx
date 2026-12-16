import type {Metadata} from "next";
import {notFound} from "next/navigation";
import registry from "@/lib/page-registry.json";
import {InnerPage} from "@/components/inner-page";
export function generateStaticParams(){return registry.filter(p=>p.slug!=='home'&&p.slug!=='planning-guide').map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const p=registry.find(p=>p.slug===slug);return {title:p?`${p.title} — WE Fest 2027`:'Page not found — WE Fest',description:p?.description}}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;if(!registry.some(p=>p.slug===slug&&slug!=='home'))notFound();return <InnerPage slug={slug}/>}
