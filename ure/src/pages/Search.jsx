
import { useState } from 'react';
import { catalog } from '../data/catalog';
import CatalogGrid from '../components/catalog/CatalogGrid';
export default function Search() {
  const [query, setQuery] = useState('');
  const results = catalog.filter(p => [p.name, p.collection, p.audience].join(' ').toLowerCase().includes(query.toLowerCase().trim()));
  return <main className="page-shell"><div className="mx-auto max-w-6xl"><h1 className="mb-8 text-center font-['Cormorant_Garamond'] text-5xl">Search</h1>
    <input aria-label="Search pieces" placeholder="Search pieces" value={query} onChange={e => setQuery(e.target.value)} className="mb-12 w-full border border-[#B08D57] bg-transparent p-4" />
    <CatalogGrid products={results} /></div></main>;
}
