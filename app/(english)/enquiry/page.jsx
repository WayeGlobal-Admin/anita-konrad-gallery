import Page, { pageMetadata } from '../../enquiry/public-page';

export const dynamic = 'force-dynamic';
export function generateMetadata(props) { return pageMetadata(props, 'en'); }
export default function LocalizedPage(props) { return Page(props, 'en'); }
