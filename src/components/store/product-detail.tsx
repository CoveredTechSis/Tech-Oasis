'use client';
import {useState} from 'react';
import {Product,currency} from '@/lib/catalog';
import {useCart} from './cart-provider';
import {Minus,Plus,ShoppingBag} from 'lucide-react';
export function AddToCart({product}:{product:Product}){const [quantity,setQuantity]=useState(1);const {add}=useCart();return <div className="purchase-controls"><div className="quantity"><button aria-label="Decrease quantity" onClick={()=>setQuantity(q=>Math.max(1,q-1))} disabled={quantity===1}><Minus size={16}/></button><span aria-live="polite">{quantity}</span><button aria-label="Increase quantity" onClick={()=>setQuantity(q=>Math.min(10,q+1))} disabled={quantity===10}><Plus size={16}/></button></div><button className="button" onClick={()=>add(product.id,quantity)}><ShoppingBag size={19}/> Add to cart — {currency(product.price*quantity)}</button></div>}
