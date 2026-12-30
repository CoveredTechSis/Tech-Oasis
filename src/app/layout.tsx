import type { Metadata,Viewport } from 'next';
import './globals.css';
import {CartProvider} from '@/components/store/cart-provider';
import {paymentReady} from '@/lib/server';
import {Header,Footer} from '@/components/store/chrome';

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components


export const metadata:Metadata={metadataBase:new URL(process.env.APP_URL||'https://tech-oasis-gray.vercel.app'),title:{default:'Tech Oasis | Gear for better workspaces',template:'%s | Tech Oasis'},description:'Shop ergonomic furniture, desk accessories, creator gear and gaming essentials. Request a workspace or studio design consultation.',icons:{icon:'/brand-icon.svg'},openGraph:{title:'Tech Oasis',description:'Gear for better workspaces.',images:['/image/ecommerce1.jpg']}};
export const viewport:Viewport={themeColor:'#f4f5f6'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en-NG"><head><link rel="preload" href="/fonts/Jost_700Bold.ttf" as="font" type="font/ttf" crossOrigin="anonymous"/></head><body><a className="skip-link" href="#main">Skip to content</a><CartProvider><Header demo={!paymentReady()||process.env.PAYSTACK_SECRET_KEY?.startsWith('sk_test_')===true}/><main id="main">{children}</main><Footer/></CartProvider></body></html>}
