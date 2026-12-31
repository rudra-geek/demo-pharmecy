import Image from 'next/image';
const banners=[
  {src:'/images/nivea-banner.jpg',alt:'Nivea Skin Care Essentials - up to 40% off'},
  {src:'/images/kapiva-banner.jpg',alt:'Kapiva Natural Wellness - up to 30% off'},
  {src:'/images/eucerin-banner.jpg',alt:'Eucerin Dermatologist Recommended - flat 25% off'}
];
export default function PromoBanners(){return <section className="promo-grid" aria-label="Promotional banners">{banners.map(b=><div className="promo" key={b.src}><Image src={b.src} alt={b.alt} fill sizes="33vw"/></div>)}</section>}
