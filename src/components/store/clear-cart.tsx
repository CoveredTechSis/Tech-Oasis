'use client';
import {useEffect} from 'react';
import {useCart} from './cart-provider';
export function ClearCart({reference}:{reference:string}){const {clear,ready}=useCart();useEffect(()=>{if(ready){try{if(sessionStorage.getItem('tech-oasis-payment-reference')===reference){clear();sessionStorage.removeItem('tech-oasis-payment-reference')}}catch{}}},[ready,clear,reference]);return null}
