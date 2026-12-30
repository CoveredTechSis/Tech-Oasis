'use client';
import Link from 'next/link';
import {usePathname,useRouter} from 'next/navigation';
import {ArrowUpRight,Search,ShoppingBag,Menu,X,ArrowRight,Check} from 'lucide-react';
import {useState,FormEvent} from 'react';
import {useCart} from './cart-provider';
import {categories} from '@/lib/catalog';
export function Header({demo}:{demo:boolean}){
 const {count,notice,dismiss}=useCart();const [menu,setMenu]=useState(false);const [search,setSearch]=useState(false);const [query,setQuery]=useState('');const path=usePathname();const router=useRouter();
 function submit(e:FormEvent){e.preventDefault();router.push('/products?search='+encodeURIComponent(query));setSearch(false);setMenu(false)}
 return <><header className="site-header"><div className="announcement">{demo?"Demo storefront — sample products and pricing.":"Workspace essentials, delivered across Nigeria."}</div><div className="header-inner shell">
 <button className="icon-button mobile-menu" aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
 <Link href="/" className="wordmark" aria-label="Tech Oasis home">tech<span>oasis</span><i>.</i></Link>
 <nav className={menu?'main-nav open':'main-nav'} aria-label="Main navigation"><Link href="/products" onClick={()=>setMenu(false)} aria-current={path.startsWith('/products')?'page':undefined}>Shop</Link><Link href="/products?category=ergonomics" onClick={()=>setMenu(false)}>Ergonomics</Link><Link href="/products?category=creator-tools" onClick={()=>setMenu(false)}>Creator gear</Link><Link href="/consultation" onClick={()=>setMenu(false)} aria-current={path==='/consultation'?'page':undefined}>Design services <ArrowUpRight size={14}/></Link></nav>
 <div className="header-actions"><button className="icon-button" aria-label="Search products" aria-expanded={search} onClick={()=>setSearch(!search)}>{search?<X/>:<Search/>}</button><Link className="cart-link" href="/cart" aria-label={'Cart, '+count+' items'}><ShoppingBag size={22}/><span>{count}</span></Link></div>
 </div>{search&&<form onSubmit={submit} className="header-search shell"><label htmlFor="global-search" className="sr-only">Search products</label><input id="global-search" autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search chairs, keyboards, lighting…"/><button className="button" type="submit">Search <ArrowRight size={17}/></button></form>}</header>
 {notice&&<div className="toast" role="status"><Check size={19}/><span>{notice}</span><Link href="/cart">View cart</Link><button className="icon-button" aria-label="Dismiss" onClick={dismiss}><X size={17}/></button></div>}</>
}
export function Footer(){return <footer className="site-footer"><div className="shell footer-grid"><div><Link href="/" className="wordmark">tech<span>oasis</span><i>.</i></Link><p>Thoughtfully selected gear for work, play and everything you create.</p></div><div><h3>Shop</h3>{categories.map(c=><Link key={c.slug} href={'/products?category='+c.slug}>{c.name}</Link>)}</div><div><h3>Explore</h3><Link href="/consultation">Workspace design</Link><Link href="/about">About Tech Oasis</Link><Link href="/cart">Your cart</Link></div></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} Tech Oasis.</span><span>Nigeria / NGN ₦</span></div></footer>}
