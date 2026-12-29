import Link from 'next/link';
export default function NotFound(){return <div className="shell page"><div className="empty"><h1>We couldn’t find that page.</h1><p>Explore the shop or return home.</p><Link className="button" href="/products">Find your next essential</Link></div></div>}
