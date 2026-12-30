import Link from 'next/link';
import {CheckoutForm} from '@/components/store/checkout-form';
import {paymentReady,demoEnabled} from '@/lib/server';

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components


export const dynamic='force-dynamic';
export const metadata={title:'Checkout'};
export default function Page(){return <div className="shell page"><div className="breadcrumbs"><Link href="/">Home</Link> / <Link href="/cart">Cart</Link> / Checkout</div><h1>Checkout.</h1><CheckoutForm paymentReady={paymentReady()} demo={demoEnabled()} testMode={process.env.PAYSTACK_SECRET_KEY?.startsWith('sk_test_')===true}/></div>}
