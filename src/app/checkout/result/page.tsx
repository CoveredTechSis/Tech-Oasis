import Link from 'next/link';
import {verifyPayment,paymentReady} from '@/lib/server';
import {ClearCart} from '@/components/store/clear-cart';
export const dynamic='force-dynamic';
export default async function Result({searchParams}:{searchParams:{reference?:string}}){const ref=searchParams.reference||'';let verified=false;try{if(paymentReady()&&typeof ref==='string')verified=await verifyPayment(ref)}catch{}return <div className="shell page"><div className="empty">{verified&&<ClearCart reference={ref}/>}<h1>{verified?'Payment confirmed.':'Payment not confirmed.'}</h1><p>{verified?'Your order is recorded. Keep your reference for order enquiries.':'We could not verify this payment yet. Your cart has been kept. If you were charged, check your payment reference before trying again.'}</p>{ref&&typeof ref==='string'&&<p>Reference: {ref.slice(0,60)}</p>}<Link href={verified?'/products':'/cart'} className="button">{verified?'Back to shop':'Return to cart'}</Link></div></div>}
