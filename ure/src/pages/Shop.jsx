
import { useParams } from 'react-router-dom';
import ShopCatalog from '../components/shop/ShopCatalog';
export default function Shop() { const { category } = useParams(); return <ShopCatalog category={category} />; }
