import {Suspense} from 'react';
import {CatalogView} from '@/components/store/catalog-view';

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components


export const metadata={title:'Shop'};
export default function Products(){return <Suspense fallback={<div className="shell page">Loading products…</div>}><CatalogView/></Suspense>}
