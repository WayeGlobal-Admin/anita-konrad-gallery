import ArtworkNotice from '../enquiry/artwork-notice';
import { enquiryTerms } from '../../lib/enquiry-terms';
import { alternates } from '../../lib/language';

const titles = { en: 'Terms and Conditions', de: 'Geschäftsbedingungen' };

export function termsMetadata(lang) {
  return { title: titles[lang], alternates: alternates('/terms', lang) };
}

export default function TermsPage({ lang }) {
  return <section className="shell section terms-page" aria-labelledby="terms-title">
    <header className="story-header"><h1 id="terms-title">{titles[lang]}</h1></header>
    <ArtworkNotice terms={enquiryTerms()} heading="h2" />
  </section>;
}
