import {NextResponse} from 'next/server';
import {validateConsultation} from '@/lib/checkout';
import {databaseReady,demoEnabled,db} from '@/lib/server';
export async function POST(req:Request){
 if(Number(req.headers.get('content-length')||0)>12000)return NextResponse.json({error:'Request too large.'},{status:413});
 let data;try{data=validateConsultation(await req.json())}catch(e){return NextResponse.json({error:e instanceof Error?e.message:'Invalid request.'},{status:400})}
 if(!databaseReady())return demoEnabled()?NextResponse.json({demo:true}):NextResponse.json({error:'Consultations are temporarily unavailable.'},{status:503});
 try{await db('consultations','POST',data);return NextResponse.json({success:true})}catch{return NextResponse.json({error:'Unable to save your request. Please try again.'},{status:502})}
}
