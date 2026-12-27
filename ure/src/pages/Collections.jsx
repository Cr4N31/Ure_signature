
import { useParams } from 'react-router-dom';
import CollectionCatalog from '../components/collections/CollectionCatalog';
export default function Collections() { const { category } = useParams(); return <CollectionCatalog category={category} />; }
