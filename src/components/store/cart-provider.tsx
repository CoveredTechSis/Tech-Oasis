'use client';
import {createContext,useContext,useEffect,useState,useCallback,ReactNode} from 'react';
import {CartItem,normaliseCart,findProduct,subtotal} from '@/lib/catalog';
type CartContextType={items:CartItem[];ready:boolean;count:number;total:number;add:(id:string,qty?:number)=>void;update:(id:string,qty:number)=>void;clear:()=>void;notice:string;dismiss:()=>void};
const Ctx=createContext<CartContextType|null>(null);
export function CartProvider({children}:{children:ReactNode}){
 const [items,setItems]=useState<CartItem[]>([]); const [ready,setReady]=useState(false); const [notice,setNotice]=useState('');
 useEffect(()=>{try{setItems(normaliseCart(JSON.parse(localStorage.getItem('tech-oasis-cart-v2')||'[]')))}catch{}setReady(true)},[]);
 useEffect(()=>{if(ready){try{localStorage.setItem('tech-oasis-cart-v2',JSON.stringify(items))}catch{}}},[ready,items]);
 useEffect(()=>{if(notice){const timer=setTimeout(()=>setNotice(''),3500);return ()=>clearTimeout(timer)}},[notice]);
 const clear=useCallback(()=>setItems([]),[]);
 function add(id:string,qty=1){const p=findProduct(id);if(!p)return;setItems(old=>{const item=old.find(x=>x.id===id);return item?old.map(x=>x.id===id?{...x,quantity:Math.min(10,x.quantity+qty)}:x):[...old,{id,quantity:Math.min(10,qty)}]});setNotice(p.name+' added to cart');}
 function update(id:string,quantity:number){setItems(old=>quantity<=0?old.filter(x=>x.id!==id):old.map(x=>x.id===id?{...x,quantity:Math.min(10,Math.max(1,quantity))}:x))}
 return <Ctx.Provider value={{items,ready,count:items.reduce((a,x)=>a+x.quantity,0),total:subtotal(items),add,update,clear,notice,dismiss:()=>setNotice('')}}>{children}</Ctx.Provider>
}
export function useCart(){const c=useContext(Ctx);if(!c)throw new Error('Missing cart provider');return c}
