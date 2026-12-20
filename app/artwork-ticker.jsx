export default function ArtworkTicker({ works }) {
  return <div className="artwork-ticker" aria-hidden="true">
    <div className="artwork-ticker-track">
      {[0, 1].map((copy) => <div className="artwork-ticker-line" key={copy}>
        {works.map(({ slug, title, code }) => <span className="artwork-ticker-item" key={slug}>
          {code && <small>{code}</small>}{title}
        </span>)}
      </div>)}
    </div>
  </div>;
}
