import {CartPage} from '@/components/store/cart-page';

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components


export const metadata={title:'Your cart'};
export default function Page(){return <CartPage/>}
