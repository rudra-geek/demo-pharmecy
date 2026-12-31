'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Pill, Search } from 'lucide-react';
import medicines from '@/data/medicines.json';
type Medicine=typeof medicines[number];
export default function MedicineTable({compact=false}:{compact?:boolean}){
 const [query,setQuery]=useState(''); const [category,setCategory]=useState('All Categories'); const [status,setStatus]=useState('All Status');
 const categories=['All Categories',...Array.from(new Set(medicines.map(m=>m.category)))];
 const rows=useMemo(()=>medicines.filter((m:Medicine)=>`${m.name} ${m.brand} ${m.composition}`.toLowerCase().includes(query.toLowerCase())&&(category==='All Categories'||m.category===category)&&(status==='All Status'||m.status===status)),[query,category,status]);
 const visible=compact?rows.slice(0,5):rows;
 return <section className="panel medicine-panel" id="medicine-stock"><div className="table-heading"><div className="heading-left"><Pill/><h2>Medicine Stock</h2></div><div className="table-controls"><label className="table-search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search medicines..."/></label><select value={category} onChange={e=>setCategory(e.target.value)} aria-label="Filter category">{categories.map(c=><option key={c}>{c}</option>)}</select><select value={status} onChange={e=>setStatus(e.target.value)} aria-label="Filter stock status"><option>All Status</option><option>In Stock</option><option>Low Stock</option><option>Out of Stock</option></select>{compact&&<Link className="view-link" href="/stock">View Full Stock <ArrowRight size={15}/></Link>}</div></div><div className="table-wrap"><table><thead><tr><th>#</th><th>Medicine Name</th><th>Brand</th><th>Composition</th><th>Pack</th><th>Stock</th><th>Expiry</th><th>Status</th></tr></thead><tbody>{visible.map((m:Medicine)=><tr key={m.id}><td>{m.id}</td><td className="medicine-name">{m.name}</td><td>{m.brand}</td><td>{m.composition}</td><td>{m.pack}</td><td>{m.stock} {m.unit}</td><td>{m.expiry}</td><td><span className={`status ${m.status.toLowerCase().replaceAll(' ','-')}`}><i/>{m.status}</span></td></tr>)}</tbody></table>{visible.length===0&&<div className="empty-state">No medicines match your search.</div>}</div></section>
}
