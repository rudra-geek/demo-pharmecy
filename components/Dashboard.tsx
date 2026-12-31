import HeroBanner from './HeroBanner';
import PromoBanners from './PromoBanners';
import LicenseCard from './LicenseCard';
import MedicineTable from './MedicineTable';
import AboutSection from './AboutSection';
import HomeExtras from './HomeExtras';
export default function Dashboard(){return <><HeroBanner/><PromoBanners/><div className="overview-grid"><LicenseCard/></div><MedicineTable compact/><AboutSection showExtended/><HomeExtras/></>}
