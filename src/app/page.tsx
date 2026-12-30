import Link from 'next/link';
import Image from 'next/image';
import {ArrowRight,ArrowUpRight,Truck,ShieldCheck,Headphones} from 'lucide-react';
import {categories,products} from '@/lib/catalog';
import {ProductCard} from '@/components/store/product-card';

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components


export default function Home(){return <>
 <section className="hero shell"><div className="hero-copy"><h1>Make space<br/>for better <em>work.</em></h1><p>Ergonomic furniture, desk essentials and creator gear for a workspace that feels like yours.</p><Link className="button" href="/products">Shop the collection <ArrowRight size={19}/></Link><Link className="text-link" href="/consultation">Plan your setup <ArrowUpRight size={17}/></Link></div><div className="hero-image"><Image src="/image/ecommerce1.jpg" alt="A thoughtfully arranged workstation with screens, keyboard and desk lighting" fill priority sizes="(max-width: 760px) 100vw, 58vw"/></div></section>
 <div className="shell benefits"><div><Truck size={23}/><span>Delivery across Nigeria</span></div><div><ShieldCheck size={23}/><span>Paystack checkout</span></div><div><Headphones size={23}/><span>Personal setup advice</span></div></div>
 <section className="shell section"><div className="section-heading"><h2>Find your essentials.</h2><Link className="text-link" href="/products">All categories <ArrowRight size={17}/></Link></div><div className="category-grid">{categories.map(c=><Link key={c.slug} className="category-card" href={'/products?category='+c.slug}><div className="category-photo"><Image src={c.image} alt="" fill sizes="(max-width: 700px) 45vw, 17vw"/></div><div>{c.name}<ArrowUpRight size={17}/></div></Link>)}</div></section>
 <section className="shell section"><div className="section-heading"><div><h2>Desk favourites.</h2><p>Start building a setup that works for you.</p></div><Link href="/products" className="text-link">Shop all products <ArrowRight size={17}/></Link></div><div className="product-grid">{products.slice(0,4).map(p=><ProductCard key={p.id} product={p}/>)}</div></section>
 <section className="shell section"><div className="design-panel"><div className="design-image"><Image src="/image/desk-setup-idea-7.jpg" alt="Clean home office with a wide monitor, plants and desk accessories" fill sizes="(max-width: 760px) 100vw, 55vw"/></div><div className="design-copy"><h2>More than a desk.</h2><p>From a focused home office to a content studio or gaming room, get help planning the right layout, lighting and equipment before you buy.</p><Link href="/consultation" className="button">Request a consultation <ArrowRight size={18}/></Link></div></div></section>
 <section className="shell section"><div className="section-heading"><h2>Gear for creating and playing.</h2><Link href="/products?category=creator-tools" className="text-link">Explore creator gear <ArrowRight size={17}/></Link></div><div className="product-grid">{products.slice(4,8).map(p=><ProductCard key={p.id} product={p}/>)}</div></section>
 </>}
