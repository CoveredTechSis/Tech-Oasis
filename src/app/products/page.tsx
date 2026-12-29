import {Suspense} from 'react';
import {CatalogView} from '@/components/store/catalog-view';
export const metadata={title:'Shop'};
export default function Products(){return <Suspense fallback={<div className="shell page">Loading products…</div>}><CatalogView/></Suspense>}
