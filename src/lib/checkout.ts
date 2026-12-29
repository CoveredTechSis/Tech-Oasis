import {regions,shipping,subtotal,normaliseCart,findProduct} from './catalog';
export function readText(value:unknown,label:string,max=200,min=1){if(typeof value!=='string'||value.trim().length<min||value.trim().length>max)throw new Error('Enter a valid '+label+'.');return value.trim()}
export function email(value:unknown){const e=readText(value,'email address',254);if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e))throw new Error('Enter a valid email address.');return e}
export function phone(value:unknown){const p=readText(value,'phone number',30);if(!/^[+\d()\s-]{7,30}$/.test(p)||p.replace(/\D/g,'').length<7)throw new Error('Enter a valid phone number.');return p}
function record(input:unknown):Record<string,unknown>{if(!input||typeof input!=='object'||Array.isArray(input))throw new Error('Invalid request.');return input as Record<string,unknown>}
export function validateOrder(input:unknown){const body=record(input);
 const items=normaliseCart(body?.items);if(!items.length)throw new Error('Your cart is empty.');
 const customer={name:readText(body.name,'name'),email:email(body.email),phone:phone(body.phone),address:readText(body.address,'street address',500),city:readText(body.city,'city'),region:readText(body.region,'state')};
 if(!regions.includes(customer.region))throw new Error('Choose a delivery state.');
 return {customer,items:items.map(i=>({...i,name:findProduct(i.id)!.name,price:findProduct(i.id)!.price})),subtotal:subtotal(items),delivery:shipping(customer.region),total:subtotal(items)+shipping(customer.region)};
}
export function validateConsultation(input:unknown){const body=record(input);const service=readText(body?.service,'service');if(!['Home office','Corporate workspace','Content studio','Gaming setup','Other'].includes(service))throw new Error('Choose a setup type.');return {name:readText(body.name,'name'),email:email(body.email),phone:phone(body.phone),service,budget:readText(body.budget,'budget'),location:readText(body.location,'location'),details:readText(body.details,'project details',1500,10)}}
