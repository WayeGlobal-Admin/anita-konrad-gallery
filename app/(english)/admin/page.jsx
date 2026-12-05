import { adminConfigured, signedIn } from '../../../lib/gallery-auth';
import { categories, readGallery } from '../../../lib/gallery-store';
import { Admin, Login } from '../../admin/panel';
import '../../admin/admin.css';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Gallery administration',
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const configured = adminConfigured();
  if (configured && await signedIn()) return <Admin initial={await readGallery()} categories={categories} />;

  return <section className="shell section admin-login">
    <p className="eyebrow">PRIVATE WORKSPACE</p>
    <h1>Gallery admin</h1>
    {configured ? <Login /> : <p className="intro">Set <code>GALLERY_ADMIN_PASSWORD</code> to a strong password of at least 20 characters in the server environment, then restart Next.js.</p>}
  </section>;
}
