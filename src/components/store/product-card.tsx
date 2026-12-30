'use client';
import Link from 'next/link';
import {Plus} from 'lucide-react';
import {Product,currency,categories} from '@/lib/catalog';
import {useCart} from './cart-provider';
export function ProductImage({product, className=''}:{product:Product;className?:string}){return <div role="img" aria-label={product.name+' illustration'} className={'product-image '+className} style={{'--tile-x':(product.tile%3)*50+'%','--tile-y':Math.floor(product.tile/3)*50+'%','--fallback':`url("${product.fallback}")`} as React.CSSProperties}/>}
export function ProductCard({product}:{product:Product}){const {add}=useCart();return <article className="product-card"><Link href={'/products/'+product.id} className="product-media"><ProductImage product={product}/></Link><div className="product-info"><div><span className="muted product-category">{categories.find(c=>c.slug===product.category)?.name}</span><Link href={'/products/'+product.id} className="product-name">{product.name}</Link><p className="price">{currency(product.price)}</p></div><button aria-label={'Add '+product.name+' to cart'} className="add-button" onClick={()=>add(product.id)}><Plus size={21}/></button></div></article>}
