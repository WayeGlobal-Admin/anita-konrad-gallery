import Page, { pageMetadata } from '../../../artworks/[slug]/public-page';

export const dynamic = 'force-dynamic';
export function generateMetadata(props) { return pageMetadata(props, 'en'); }
export default function LocalizedPage(props) { return Page(props, 'en'); }
