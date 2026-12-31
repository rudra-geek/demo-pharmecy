import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
export const metadata:Metadata={title:'Medxpress Pharmacy | License & Medicine Stock',description:'Pharmacy license information and medicine stock availability.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Navbar/>{children}<Footer/></body></html>}
