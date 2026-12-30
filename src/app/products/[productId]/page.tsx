import Link from 'next/link';
import {notFound} from 'next/navigation';
import {products,findProduct,currency,categories} from '@/lib/catalog';
import {ProductImage,ProductCard} from '@/components/store/product-card';
import {AddToCart} from '@/components/store/product-detail';

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components


export function generateStaticParams(){return products.map(p=>({productId:p.id}))}
export async function generateMetadata(props:{params: Promise<{productId:string}>}) {
  const params = await props.params;
  return {title:findProduct(params.productId)?.name||'Product not found'}
}
export default async function ProductPage(props:{params: Promise<{productId:string}>}) {
  const params = await props.params;
  const p=findProduct(params.productId);if(!p)notFound();const cat=categories.find(c=>c.slug===p.category);return <div className="shell page"><div className="breadcrumbs"><Link href="/">Home</Link> / <Link href="/products">Shop</Link> / <Link href={'/products?category='+p.category}>{cat?.name}</Link></div><div className="detail-layout"><ProductImage product={p} className="detail-image"/><div className="detail-copy"><p className="muted">{cat?.name}</p><h1>{p.name}</h1><p className="detail-price">{currency(p.price)}</p><p>{p.description}</p><AddToCart product={p}/><p className="muted">Delivery calculated at checkout.</p><h2>Product details</h2><ul>{p.specs.map(s=><li key={s}>{s}</li>)}</ul><p className="muted small">Illustrative catalogue imagery and sample specifications.</p></div></div><section className="section"><div className="section-heading"><h2>Complete your setup.</h2><Link href="/products" className="text-link">View all products →</Link></div><div className="product-grid">{products.filter(other=>other.id!==p.id).slice(0,4).map(other=><ProductCard key={other.id} product={other}/>)}</div></section></div>
}
