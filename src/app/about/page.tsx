import Link from 'next/link';
export const metadata={title:'About'};
export default function About(){return <div className="shell page narrow"><h1>Better spaces for everyday work.</h1><p className="lead">Tech Oasis brings workspace accessories, ergonomic equipment, creator tools and setup design together in one place.</p><p>Explore the catalogue to find gear for your desk or request a consultation to plan a complete workspace.</p><Link className="button" href="/products">Explore the shop</Link></div>}
