import Image from 'next/image';
import {ConsultationForm} from '@/components/store/consultation-form';
import {databaseReady,demoEnabled} from '@/lib/server';

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components


export const dynamic='force-dynamic';
export const metadata={title:'Workspace design consultation'};
export default function Page(){return <div className="shell page"><div className="breadcrumbs"><a href="/">Home</a> / Design services</div><div className="consult-layout"><div><h1>A space that works for you.</h1><p className="lead">Plan a workspace, content studio or gaming setup with a clear layout, equipment list and lighting plan.</p><div className="consult-image"><Image src="/image/desk-setup-idea-7.jpg" alt="Minimal workspace design with a wide monitor and plants" fill sizes="(max-width:760px) 100vw,50vw"/></div><h2>What we can help with</h2><ul className="service-list"><li>Home office and ergonomic layouts</li><li>Content production and studio lighting</li><li>Gaming and streaming setups</li><li>Equipment sourcing and budget planning</li></ul></div><ConsultationForm configured={databaseReady()} demo={demoEnabled()}/></div></div>}
