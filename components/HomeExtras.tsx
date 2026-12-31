import { HeartPulse, MapPin, Phone, Pill, Sparkles, Stethoscope } from 'lucide-react';

const categories = [
  {
    icon: Pill,
    title: 'Prescription Medicines',
    desc: 'Cardiac, diabetic, respiratory, and everyday chronic-care formulations stored under controlled temperatures.',
  },
  {
    icon: Sparkles,
    title: 'Skin & Personal Care',
    desc: 'Dermatologist-recommended cleansers, sunscreens, moisturizers, and gentle daily skincare essentials.',
  },
  {
    icon: HeartPulse,
    title: 'Ayurveda & Wellness',
    desc: 'Trusted herbal juices, immunity boosters, multivitamins, and daily nutritional supplements.',
  },
  {
    icon: Stethoscope,
    title: 'First Aid & Devices',
    desc: 'Digital thermometers, blood pressure monitors, glucometers, dressings, and home-care kits.',
  },
];

const steps = [
  {
    step: '01',
    title: 'Check Stock Availability',
    desc: 'Search by medicine name, brand, or category to confirm current availability and pack size before visiting.',
  },
  {
    step: '02',
    title: 'Pharmacist Verification',
    desc: 'All prescription items are reviewed by our qualified retail pharmacist for accurate dosage and safety.',
  },
  {
    step: '03',
    title: 'Batch & Expiry Assurance',
    desc: 'Every purchase includes batch-verified billing with clear expiry dates and authentic manufacturer sourcing.',
  },
];

export default function HomeExtras() {
  return (
    <div className="home-extras">
      <section className="home-section" aria-label="Healthcare Categories">
        <div className="page-title">
          <span>CATEGORIES</span>
          <h2>Healthcare &amp; Wellness Range</h2>
          <p>Curated pharmacy essentials across prescription care, skincare, and daily wellness.</p>
        </div>
        <div className="category-grid">
          {categories.map((item) => {
            const Icon = item.icon;
            return (
              <article className="panel about-card" key={item.title}>
                <Icon />
                <h2>{item.title}</h2>
                <p>{item.desc}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="home-section" aria-label="Quality Process">
        <div className="page-title">
          <span>OUR PROCESS</span>
          <h2>Safe &amp; Transparent Dispensing</h2>
          <p>Three simple steps we follow for every medicine dispensed at Medxpress Pharmacy.</p>
        </div>
        <div className="about-grid">
          {steps.map((s) => (
            <article className="panel about-card" key={s.step}>
              <span className="step-badge">STEP {s.step}</span>
              <h2>{s.title}</h2>
              <p>{s.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="panel visit-panel" aria-label="Store Contact and Location">
        <div className="visit-grid">
          <div>
            <span className="visit-eyebrow">VISIT THE PHARMACY</span>
            <h2>Need Help Finding a Medicine?</h2>
            <p className="visit-desc">
              Visit our retail counter for prescription support, substitute guidance, and verified stock inquiries.
            </p>
          </div>
          <div className="visit-details">
            <div className="visit-item">
              <MapPin size={18} />
              <div>
                <b>Store Address</b>
                <span>Shop 14, Ground Floor, Health Plaza, Lucknow, UP</span>
              </div>
            </div>
            <div className="visit-item">
              <Phone size={18} />
              <div>
                <b>Pharmacist Desk</b>
                <span>+91 98000 00000 · Open Daily 8:00 AM – 10:30 PM</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
