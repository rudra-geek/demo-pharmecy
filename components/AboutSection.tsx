import { BadgeCheck, ClipboardList, Clock, PackageCheck, ShieldCheck, Truck } from 'lucide-react';

export default function AboutSection({ showExtended = false }: { showExtended?: boolean }) {
  return (
    <section className={showExtended ? 'home-about' : ''} aria-label="About Medxpress Pharmacy">
      <div className="page-title">
        <span>ABOUT THE STORE</span>
        <h1>Medxpress Pharmacy</h1>
        <p>Retail Chemist &amp; Druggist — Genuine medicines, trusted healthcare brands, and transparent records.</p>
      </div>

      <div className="about-grid">
        <article className="panel about-card">
          <BadgeCheck />
          <h2>License Information</h2>
          <p>View the pharmacy&apos;s retail drug license details and certificate reference.</p>
        </article>
        <article className="panel about-card">
          <PackageCheck />
          <h2>Stock Transparency</h2>
          <p>Check medicine availability, quantity and expiry information in one place.</p>
        </article>
        <article className="panel about-card">
          <ClipboardList />
          <h2>Updated Records</h2>
          <p>Stock records should be refreshed whenever inventory changes.</p>
        </article>
      </div>

      {showExtended && (
        <div className="about-grid home-about-extra">
          <article className="panel about-card">
            <ShieldCheck />
            <h2>100% Genuine Sourcing</h2>
            <p>All medicines and wellness products are sourced directly from authorized distributors with verified batch numbers.</p>
          </article>
          <article className="panel about-card">
            <Truck />
            <h2>Reliable Service</h2>
            <p>Quick counter pickup and dependable local doorstep availability for everyday prescriptions and essentials.</p>
          </article>
          <article className="panel about-card">
            <Clock />
            <h2>Store Timings</h2>
            <p>Open daily from 8:00 AM to 10:30 PM for prescription fulfillment, OTC essentials, and pharmacist guidance.</p>
          </article>
        </div>
      )}
    </section>
  );
}
