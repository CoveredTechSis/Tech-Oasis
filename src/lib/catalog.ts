export const categories = [
  { name: 'Ergonomics', slug: 'ergonomics', image: '/image/desk-setup-idea-1.jpg' },
  { name: 'Keyboards & mice', slug: 'keyboards', image: '/image/ecommerce2.jpg' },
  { name: 'Creator tools', slug: 'creator-tools', image: '/image/ecommerce3.jpg' },
  { name: 'Lighting', slug: 'lighting', image: '/image/ecommerce1.jpg' },
  { name: 'Gaming', slug: 'gaming', image: '/image/desk-setup-idea-4.jpg' },
  { name: 'Desk accessories', slug: 'accessories', image: '/image/desk-setup-idea-7.jpg' },
] as const;
export type Product = { id: string; name: string; category: string; price: number; description: string; specs: string[]; tile: number; fallback: string };
export const products: Product[] = [
  {id:'axis-mesh-chair',name:'Axis mesh ergonomic chair',category:'ergonomics',price:185000,description:'A breathable mesh chair designed for long hours at your desk, with adjustable support to help you find a comfortable working position.',specs:['Adjustable lumbar support','Height-adjustable seat','Breathable mesh back'],tile:0,fallback:'/image/desk-setup-idea-1.jpg'},
  {id:'form-75-keyboard',name:'Form 75 mechanical keyboard',category:'keyboards',price:68500,description:'A compact mechanical keyboard with a tactile feel and a muted, considered colour palette. Keep more space on your desk without losing the keys you use every day.',specs:['75% layout','Mechanical switches','USB-C connectivity'],tile:1,fallback:'/image/ecommerce2.jpg'},
  {id:'arc-wireless-mouse',name:'Arc wireless mouse',category:'keyboards',price:24500,description:'A comfortable wireless mouse for everyday work, with a sculpted profile and precise tracking.',specs:['Wireless connection','Adjustable sensitivity','Right-handed shape'],tile:2,fallback:'/image/ecommerce2.jpg'},
  {id:'halo-monitor-light',name:'Halo adjustable desk light',category:'lighting',price:38500,description:'Direct light onto your desk without taking up surface space. Adjustable brightness lets you adapt the light to your work.',specs:['USB powered','Adjustable brightness','Adjustable desktop stand'],tile:3,fallback:'/image/ecommerce1.jpg'},
  {id:'voice-usb-mic',name:'Voice USB creator microphone',category:'creator-tools',price:59000,description:'A desk microphone for podcasts, voiceovers, video calls and everyday recording. Connect it directly to your computer and start creating.',specs:['USB connection','Desktop stand','Cardioid pickup pattern'],tile:4,fallback:'/image/ecommerce3.jpg'},
  {id:'pulse-headset',name:'Pulse gaming headphones',category:'gaming',price:48000,description:'Over-ear headphones built around comfortable listening and focused gaming sessions.',specs:['Over-ear design','Padded headband','Wired connection'],tile:5,fallback:'/image/ecommerce1.jpg'},
  {id:'lift-laptop-stand',name:'Lift adjustable laptop stand',category:'accessories',price:32000,description:'Bring your screen closer to eye level and free up desk space with a compact adjustable stand.',specs:['Aluminium construction','Adjustable angle','Foldable design'],tile:6,fallback:'/image/desk-setup-idea-4.jpg'},
  {id:'frame-led-panel',name:'Frame LED studio light',category:'creator-tools',price:52000,description:'A compact adjustable light for talking-head videos, product photography and home studios.',specs:['Adjustable intensity','Desktop tripod','Variable colour temperature'],tile:7,fallback:'/image/ecommerce3.jpg'},
  {id:'ground-desk-mat',name:'Ground extended desk mat',category:'accessories',price:18500,description:'A generous desk mat to create a clean, soft surface for your keyboard and mouse.',specs:['Extended size','Non-slip backing','Soft textile surface'],tile:8,fallback:'/image/ecommerce2.jpg'},
];
export const currency = (n: number) => new Intl.NumberFormat('en-NG',{style:'currency',currency:'NGN', maximumFractionDigits:0}).format(n);
export const findProduct = (id:string) => products.find(p=>p.id===id);
export type CartItem = {id:string; quantity:number};
export function normaliseCart(input:unknown):CartItem[] {
  if (!Array.isArray(input) || input.length > 50) throw new Error('Invalid cart.');
  const result = new Map<string,number>();
  for (const row of input) {
    if (!row || typeof row.id !== 'string' || !findProduct(row.id) || !Number.isInteger(row.quantity) || row.quantity<1 || row.quantity>10) throw new Error('Invalid item or quantity.');
    const qty=(result.get(row.id)||0)+row.quantity;
    if(qty>10) throw new Error('Maximum 10 of each product per order.');
    result.set(row.id,qty);
  }
  return Array.from(result,([id,quantity])=>({id,quantity}));
}
export function subtotal(items:CartItem[]) {return items.reduce((sum,i)=>sum+(findProduct(i.id)?.price||0)*i.quantity,0);}
export function shipping(region:string) {return region==='Lagos'?3500:6000;}
export const regions = ['Lagos','Abuja','Abia','Adamawa','Akwa Ibom','Anambra','Bauchi','Bayelsa','Benue','Borno','Cross River','Delta','Ebonyi','Edo','Ekiti','Enugu','Gombe','Imo','Jigawa','Kaduna','Kano','Katsina','Kebbi','Kogi','Kwara','Nasarawa','Niger','Ogun','Ondo','Osun','Oyo','Plateau','Rivers','Sokoto','Taraba','Yobe','Zamfara'];
