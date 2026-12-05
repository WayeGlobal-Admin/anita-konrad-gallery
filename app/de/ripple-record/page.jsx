import Page, { pageMetadata } from '../../ripple-record/public-page';

export const dynamic = 'force-dynamic';
export function generateMetadata(props) { return pageMetadata(props, 'de'); }
export default function LocalizedPage(props) { return Page(props, 'de'); }
