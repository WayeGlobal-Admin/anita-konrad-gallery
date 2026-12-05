import Page, { pageMetadata } from '../public-page';

export const dynamic = 'force-dynamic';
export function generateMetadata(props) { return pageMetadata(props, 'de'); }
export default function LocalizedPage(props) { return Page(props, 'de'); }
