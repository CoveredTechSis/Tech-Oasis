import {NextResponse} from 'next/server';
import {createHmac,timingSafeEqual} from 'node:crypto';
import {verifyPayment} from '@/lib/server';
export async function POST(req:Request){
 const secret=process.env.PAYSTACK_SECRET_KEY;if(!secret)return new NextResponse(null,{status:503});
 const body=await req.text();const signature=req.headers.get('x-paystack-signature')||'';
 const digest=createHmac('sha512',secret).update(body).digest('hex');
 if(!/^[a-f0-9]{128}$/.test(signature)||!timingSafeEqual(Buffer.from(signature),Buffer.from(digest)))return new NextResponse(null,{status:401});
 try{const event=JSON.parse(body);if(event.event==='charge.success'&&typeof event.data?.reference==='string'&&event.data.reference.startsWith('TO-')){if(!await verifyPayment(event.data.reference))return new NextResponse(null,{status:422})}return new NextResponse(null,{status:200})}catch{return new NextResponse(null,{status:502})}
}
