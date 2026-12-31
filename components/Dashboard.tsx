import HeroBanner from './HeroBanner';
import PromoBanners from './PromoBanners';
import LicenseCard from './LicenseCard';
import MedicineTable from './MedicineTable';
export default function Dashboard(){return <><HeroBanner/><PromoBanners/><div className="overview-grid"><LicenseCard/></div><MedicineTable compact/></>}
