import TermsPage, { termsMetadata } from '../../terms/public-page';

export const dynamic = 'force-dynamic';
export function generateMetadata() { return termsMetadata('de'); }
export default function Page() { return <TermsPage lang="de" />; }
