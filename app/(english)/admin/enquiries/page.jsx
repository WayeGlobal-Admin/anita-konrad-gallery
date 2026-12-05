import Link from 'next/link';
import { redirect } from 'next/navigation';
import { signedIn } from '../../../../lib/gallery-auth';
import { listEnquiries } from '../../../../lib/enquiries';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Enquiry inbox', robots: { index: false, follow: false } };

export default async function Inbox() {
  if (!(await signedIn())) redirect('/admin');
  const records = await listEnquiries();
  return <section className="shell section enquiries-inbox">
    <Link className="text-link" href="/admin">← Gallery admin</Link>
    <h1>Enquiry inbox</h1>
    {records.length === 0 && <p className="intro">No enquiries yet.</p>}
    {records.map(({ reference, createdAt, emailed, enquiry }) => <article key={reference}>
      <h2>{enquiry.name}</h2>
      <p>{enquiry.topic === 'ripple' ? 'Ripple Record' : enquiry.topic === 'art' ? 'Artwork' : 'General'} · {emailed ? 'Accepted for email delivery' : 'Saved in inbox'} · <time dateTime={createdAt}>{createdAt.slice(0, 10)}</time></p>
      <p><a href={'mailto:' + encodeURIComponent(enquiry.email)}>{enquiry.email}</a>{enquiry.country && ' · ' + enquiry.country}</p>
      {enquiry.artworks.length > 0 && <p>{enquiry.artworks.map(({ title }) => title).join(', ')}</p>}
      <p className="enquiry-message">{enquiry.message}</p>
      <small>Reference {reference}</small>
    </article>)}
  </section>;
}
