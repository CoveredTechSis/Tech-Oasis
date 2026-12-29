import {NextResponse} from 'next/server';
import {randomUUID} from 'node:crypto';
import {validateOrder} from '@/lib/checkout';
import {db,paystack,paymentReady,demoEnabled} from '@/lib/server';
export async function POST(req:Request){
 if(Number(req.headers.get('content-length')||0)>20000)return NextResponse.json({error:'Request too large.'},{status:413});
 let order;try{order=validateOrder(await req.json())}catch(e){return NextResponse.json({error:e instanceof Error?e.message:'Invalid order.'},{status:400})}
 if(!paymentReady()){
  if(!demoEnabled())return NextResponse.json({error:'Checkout is temporarily unavailable.'},{status:503});
  return NextResponse.json({demo:true,reference:'DEMO-'+randomUUID().slice(0,8),total:order.total});
 }
 try{
  const reference='TO-'+randomUUID();
  await db('orders','POST',{reference,...order,status:'pending'});
  const payment=await paystack('/transaction/initialize','POST',{email:order.customer.email,amount:order.total*100,currency:'NGN',reference,callback_url:new URL('/checkout/result',process.env.APP_URL!).toString()});
  const url=new URL(payment.authorization_url);if(url.protocol!=='https:'||url.hostname!=='checkout.paystack.com')throw new Error('Invalid payment destination.');
  return NextResponse.json({url:url.toString(),reference});
 }catch{ return NextResponse.json({error:'Unable to start payment. Please try again.'},{status:502})}
}
