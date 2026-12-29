import 'server-only';
export const databaseReady=()=>Boolean(process.env.SUPABASE_URL&&process.env.SUPABASE_SERVICE_ROLE_KEY);
export const paymentReady=()=>Boolean(databaseReady()&&process.env.APP_URL&&(process.env.PAYSTACK_SECRET_KEY?.startsWith('sk_test_')||(process.env.PAYSTACK_SECRET_KEY?.startsWith('sk_live_')&&process.env.STORE_DEMO_MODE==='false')));
export const demoEnabled=()=>process.env.STORE_DEMO_MODE !== 'false';
export async function db<T>(path:string, method='GET',body?:unknown):Promise<T>{
 const base=process.env.SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;
 if(!base||!key)throw new Error('Database is not configured.');
 const r=await fetch(base.replace(/\/$/,'')+'/rest/v1/'+path,{method,headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json',Prefer:'return=representation'},body:body?JSON.stringify(body):undefined,cache:'no-store'});
 if(!r.ok)throw new Error('Database request failed.');return await r.json() as T;
}
export async function paystack(path:string,method='GET',body?:unknown){
 const key=process.env.PAYSTACK_SECRET_KEY;if(!key)throw new Error('Payment service is not configured.');
 const r=await fetch('https://api.paystack.co'+path,{method,headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined,cache:'no-store'});
 const result=await r.json();if(!r.ok||!result.status)throw new Error('Payment service request failed.');return result.data;
}
type Order={reference:string;total:number;status:string};
export async function verifyPayment(reference:string){
 if(!/^TO-[a-f0-9-]{36}$/.test(reference))return false;
 const rows=await db<Order[]>('orders?reference=eq.'+encodeURIComponent(reference)+'&select=reference,total,status');
 const order=rows[0];if(!order)return false;
 const payment=await paystack('/transaction/verify/'+encodeURIComponent(reference));
 if(payment.status!=='success'||payment.reference!==reference||payment.amount!==order.total*100||payment.currency!=='NGN')return false;
 if(order.status!=='paid')await db('orders?reference=eq.'+encodeURIComponent(reference)+'&status=eq.pending','PATCH',{status:'paid',paid_at:new Date().toISOString()});
 return true;
}
