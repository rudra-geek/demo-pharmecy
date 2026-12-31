'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Cross } from 'lucide-react';

const links = [{href:'/',label:'Home'},{href:'/license',label:'License'},{href:'/stock',label:'Stock'},{href:'/medicines',label:'Medicines'},{href:'/about',label:'About'}];
export default function Navbar() {
  const pathname = usePathname();
  return <header className="site-header"><Link className="brand" href="/"><span className="brand-mark"><Cross size={27} strokeWidth={3.2}/></span><span><b>Medxpress</b><small>Pharmacy</small></span></Link><span className="brand-divider"/><span className="store-type">Retail Chemist &amp; Druggist</span><nav>{links.map(l=>{const isActive = l.href==='/' ? pathname==='/' : pathname.startsWith(l.href); return <Link key={l.href} className={isActive?'active':''} href={l.href}>{l.label}</Link>;})}</nav></header>
}
