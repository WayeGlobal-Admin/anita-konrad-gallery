import ArtworkZoom from '../artwork-zoom';
import PaintingImage from '../artwork-image';
import { galleryEmail } from '../../lib/site';
import './certificate.css';

const certificate = {
  en: {
    subtitle: 'Certificate of authenticity and contribution',
    title: 'Dance Among the Stars',
    medium: 'Tissue paper, acrylic and pearlescent paint on canvas',
    work: 'The work',
    workCopy: 'This painting was made by my own hand. It is a unique original, signed on the canvas, and it will not be reproduced as an edition.',
    ripple: 'The ripple',
    rippleCopy: "Thirty percent of this sale is given to children in Uganda through [Uganda partner name] and to the MAIA Women’s Foundation in Tamil Nadu, India.",
    labels: ['Collector', 'Handed over', 'Reference'],
    placeholders: ['[Collector name]', '[Date]'],
    signature: 'Signed by the artist at handover',
    issuer: 'Issued by Waye Global LLC on behalf of Anita Konrad',
    sample: 'Sample',
    number: 'No. RR 001',
    alt: 'Dance Among the Stars by Anita Konrad',
  },
  de: {
    subtitle: 'Echtheits- und Beitragszertifikat',
    title: 'Tanz zwischen den Sternen',
    medium: 'Seidenpapier, Acryl- und Perlglanzfarbe auf Leinwand',
    work: 'Das Werk',
    workCopy: 'Dieses Gemälde habe ich von Hand geschaffen. Es ist ein Einzelstück, auf der Leinwand signiert und wird nicht als Edition vervielfältigt.',
    ripple: 'Der Beitrag',
    rippleCopy: 'Dreißig Prozent des Verkaufserlöses kommen Kindern in Uganda über [Name der Partnerorganisation in Uganda] und der MAIA Women’s Foundation in Tamil Nadu, Indien, zugute.',
    labels: ['Sammler/in', 'Übergeben am', 'Werknummer'],
    placeholders: ['[Name]', '[Datum]'],
    signature: 'Bei der Übergabe von der Künstlerin zu unterzeichnen',
    issuer: 'Ausgestellt von Waye Global LLC im Auftrag von Anita Konrad',
    sample: 'Muster',
    number: 'Nr. RR 001',
    alt: 'Tanz zwischen den Sternen von Anita Konrad',
  },
};

export default function Certificate({ lang, artwork }) {
  const t = certificate[lang];
  return <article className="ripple-certificate" aria-labelledby="certificate-title">
    <span className="certificate-ripples" aria-hidden="true" />
    <header className="certificate-header">
      <div><p>Anita Konrad</p><h1 id="certificate-title">Ripple Record</h1></div>
      <div><p className="certificate-subtitle">{t.subtitle}</p><p>{t.number} · {t.sample}</p></div>
    </header>
    <div className="certificate-content">
      {artwork && <figure className="certificate-art">
        <ArtworkZoom art={{ ...artwork, title: t.title, alt: t.alt }} lang={lang} openOnImage className="inline-artwork-viewer">
          <PaintingImage src={artwork.src + '?size=thumb'} alt={t.alt} width={artwork.width} height={artwork.height} lang={lang} />
        </ArtworkZoom>
      </figure>}
      <div className="certificate-details">
        <div className="certificate-work-heading">
          <h2>{t.title}</h2>
          <p className="certificate-medium">{t.medium}</p>
        </div>
        <div className="certificate-columns">
          <section><h3>{t.work}</h3><p>{t.workCopy}</p></section>
          <section><h3>{t.ripple}</h3><p>{t.rippleCopy}</p></section>
        </div>
        <dl className="certificate-fields">
          {t.labels.map((label, i) => <div key={label}><dt>{label}</dt><dd>{t.placeholders[i] || 'AK 001'}</dd></div>)}
        </dl>
      </div>
    </div>
    <footer className="certificate-footer">
      <div><p className="certificate-signature">Anita Konrad</p><p>{t.signature}</p></div>
      <div><p>{t.issuer}</p><p><a href={'mailto:' + galleryEmail}>{galleryEmail}</a> · {t.sample}</p></div>
    </footer>
  </article>;
}
