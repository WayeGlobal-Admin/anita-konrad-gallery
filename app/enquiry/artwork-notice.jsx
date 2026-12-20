import { Fragment } from 'react';
import { galleryEmail } from '../../lib/site';

function linkEmail(text) {
  return text.split(galleryEmail).map((part, index) => <Fragment key={index}>
    {index > 0 && <a className="notice-email" href={'mailto:' + galleryEmail}>{galleryEmail}</a>}{part}
  </Fragment>);
}

const sections = [
  ['The collection', 3],
  ['Original works and sources of inspiration', 4],
  ['Website content and rights', 2],
  ['Enquiries and terms of sale', 4],
  ['Ownership and reproduction rights', 2],
  ['Images and artwork descriptions', 3],
  ['Content concerns', 2],
  ['Artist, website operator and seller', 2],
  ['International purchases and governing law', 2],
  ['Liability, waiver and indemnity', 6],
  ['Acknowledgement of terms', 1],
];

export default function ArtworkNotice({ terms, heading: Heading = 'h3' }) {
  const lines = terms.text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  const [operator, languageNotice, ...body] = lines;
  const details = body.slice(0, 8);
  const firstClause = details.length;
  const lastClause = firstClause + sections.reduce((sum, [, size]) => sum + size, 0);
  const acknowledgements = body.slice(lastClause, -1);

  if (details.length !== 8 || acknowledgements.length !== 7 || acknowledgements.some((line) => !line.startsWith('- '))) {
    return <div className="terms-text terms-plain" lang={terms.lang}>{linkEmail(terms.text)}</div>;
  }

  let offset = firstClause;
  return <div className="terms-text" lang={terms.lang}>
    <header className="notice-intro">
      <p className="notice-operator">{operator}</p>
      <p className="muted">{languageNotice}</p>
      <dl className="notice-details">
        {details.map((label, index) => index % 2 === 0 && (
          <div key={label}><dt>{label}</dt><dd>{linkEmail(details[index + 1])}</dd></div>
        ))}
      </dl>
    </header>
    <div className="notice-sections">
      {sections.map(([heading, count], index) => {
        const paragraphs = body.slice(offset, offset + count);
        offset += count;
        return <section key={heading} aria-labelledby={'notice-section-' + (index + 1)}>
          <Heading id={'notice-section-' + (index + 1)}>{index + 1}. {heading}</Heading>
          {paragraphs.map((paragraph) => <p key={paragraph}>{linkEmail(paragraph)}</p>)}
          {index === sections.length - 1 && <ul>{acknowledgements.map((item) => <li key={item}>{linkEmail(item.slice(2))}</li>)}</ul>}
        </section>;
      })}
    </div>
    <footer className="notice-contact"><p>{linkEmail(body.at(-1))}</p></footer>
  </div>;
}
