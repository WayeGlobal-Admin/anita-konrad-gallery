import ArtworkZoom from '../artwork-zoom';
import PaintingImage from '../artwork-image';
import { galleryEmail } from '../../lib/site';
import './certificate.css';

const certificate = {
  en: {
    subtitle: 'Certificate of authenticity and contribution',
    title: 'Weightless',
    medium: 'Tissue paper, acrylic and pearlescent paint on canvas',
    work: 'Authenticity',
    workCopy: 'This certifies that the painting described here is an original work by Anita Konrad, created and signed by the artist.',
    ripple: 'Contribution',
    rippleCopy: 'Thirty percent of the proceeds from this sale support the Uganda One Kids Foundation and the MAIA Women’s Foundation in Tamil Nadu, India.',
    labels: ['Collector', 'Handed over', 'Certificate No.'],
    values: ['[Collector name]', '[Date]', 'AK001'],
    signature: 'Signed by the artist at handover',
    issuer: 'Issued by Waye Global LLC on behalf of Anita Konrad',
    sample: 'Sample',
    number: 'No. AK001',
    alt: 'Weightless by Anita Konrad',
  },
  de: {
    subtitle: 'Echtheits- und Beitragszertifikat',
    title: 'Schwerelos',
    medium: 'Seidenpapier, Acryl- und Perlglanzfarbe auf Leinwand',
    work: 'Echtheit',
    workCopy: 'Hiermit wird bestätigt, dass das hier beschriebene Gemälde ein Originalwerk von Anita Konrad ist, von der Künstlerin geschaffen und signiert.',
    ripple: 'Beitrag',
    rippleCopy: 'Dreißig Prozent des Erlöses aus diesem Verkauf unterstützen die Uganda One Kids Foundation und die MAIA Women’s Foundation in Tamil Nadu, Indien.',
    labels: ['Sammler/in', 'Übergeben am', 'Zertifikat-Nr.'],
    values: ['[Name]', '[Datum]', 'AK001'],
    signature: 'Bei der Übergabe von der Künstlerin signiert',
    issuer: 'Ausgestellt von Waye Global LLC im Auftrag von Anita Konrad',
    sample: 'Muster',
    number: 'Nr. AK001',
    alt: 'Schwerelos von Anita Konrad',
  },
};

export default function Certificate({ lang, artwork }) {
  const t = certificate[lang];
  return <div className="certificate-scale">
    <article className="ripple-certificate" aria-labelledby="certificate-title">
      <svg className="certificate-ripples" viewBox="0 0 100 100" aria-hidden="true">
        {[13.8, 23.8, 32.7, 41.5, 49.6].map((r) => <circle key={r} cx="50" cy="50" r={r} vectorEffect="non-scaling-stroke" />)}
      </svg>
      <header className="certificate-header">
        <div><p>Anita Konrad</p><h1 id="certificate-title">Ripple Record</h1></div>
        <div><p className="certificate-subtitle">{t.subtitle}</p><p>{t.number}</p></div>
      </header>
      <div className="certificate-content">
        {artwork && <figure className="certificate-art">
          <ArtworkZoom art={{ ...artwork, title: t.title, alt: t.alt }} lang={lang} openOnImage className="inline-artwork-viewer">
            <PaintingImage src={artwork.src + '?size=thumb'} alt={t.alt} width={artwork.width} height={artwork.height} lang={lang} />
          </ArtworkZoom>
        </figure>}
        <div className="certificate-details">
          <h2>{t.title}</h2>
          <p className="certificate-medium">{t.medium}</p>
          <div className="certificate-columns">
            <section><h3>{t.work}</h3><p>{t.workCopy}</p></section>
            <section><h3>{t.ripple}</h3><p>{t.rippleCopy}</p></section>
          </div>
          <dl className="certificate-fields">
            {t.labels.map((label, i) => <div key={label}><dt>{label}</dt><dd>{t.values[i]}</dd></div>)}
          </dl>
        </div>
      </div>
      <footer className="certificate-footer">
        <div><p className="certificate-signature">Anita Konrad</p><p>{t.signature}</p></div>
        <div><p>{t.issuer}</p><p><a href={'mailto:' + galleryEmail}>{galleryEmail}</a> · {t.sample}</p></div>
      </footer>
    </article>
  </div>;
}
