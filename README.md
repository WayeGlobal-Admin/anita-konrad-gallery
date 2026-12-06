# Art by Anita Konrad

Run npm ci and npm run dev. Open /admin to manage the collection and homepage. Copy .env.example to .env.local and set GALLERY_ADMIN_PASSWORD to a strong password of at least 20 characters. Restart the server after configuration. A restart will also sign out current admin sessions.

Set SITE_URL to the final public HTTPS origin for production, and GALLERY_INQUIRY_EMAIL to the receiving address. Run npm run build and npm start. Without SITE_URL, public indexing is disabled and admin login is available at loopback addresses only. Visitors submit enquiries directly on the site. Set RESEND_API_KEY, GALLERY_ENQUIRY_FROM (a sender at a verified Resend domain), and GALLERY_INQUIRY_EMAIL (the inbox that receives enquiries). Send a test through the deployed site and check the destination mailbox and spam folder before announcing it. The enquiry popup displays the supplied English notice from lib/artwork-notice.json on both storefronts. Each form submission records the accepted version of the notice.

Every accepted submission is stored under GALLERY_DATA_DIR/enquiries and visible only in Gallery Admin → Enquiry inbox, including when email is unavailable. Keep the data folder private and back it up.

## Artwork storage

- Archiv/ inside the project contains the original photos and Word document. Keep master files there. The gallery serves optimized copies from seed-images and the uploads directory.
- seed-images contains optimized gallery copies and thumbnails of the original twenty paintings.
- .gallery-data/catalog.json holds the saved catalog and display order once an admin makes a change.
- .gallery-data/uploads holds optimized WebP gallery images and thumbnails uploaded through Admin. Keep original camera files in Archiv/. Replaced upload files are retained on disk but are no longer served.

Back up Archiv/, seed-images, and the entire data directory. Set GALLERY_DATA_DIR to an absolute path on a persistent writable disk for hosting. Use a single Next.js Node server for this filesystem-backed version. For multiple replicas or ephemeral/serverless hosting, move the catalog and session state to shared storage and the images to object storage before deploying there.

## Production security

Serve the deployed gallery over HTTPS with SITE_URL set to its public origin. Keep GALLERY_DATA_DIR outside the public directory on a private persistent volume. Limit access to the volume, keep encrypted backups, and keep the server patched. Keep the admin password and Resend credentials in the hosting provider’s secret configuration.

Uploads require an authenticated admin session. The server checks actual file signatures and decoded image formats, then saves freshly encoded WebP files without the original metadata. Put production limits for login, enquiry requests, and uploads at your hosting edge. The built-in limits apply to one running server and reset on restart. If the hosting platform supports it, put /admin and /api/gallery-admin behind an identity-aware access policy with MFA while leaving the public gallery accessible.

## Administration

Add an image, complete its details, then save as Draft to preview the artwork privately or Published to show it immediately. Archived items are removed from the collection and sitemap, and can be restored. Editing an artwork preserves its public URL. In Collection order, drag or use the arrow buttons and save. In Homepage exhibition, choose the opening painting and arrange featured works, then publish.

Nineteen artwork photos were paired with the Word document by matching embedded images. Display titles are editorial working titles. Winter Lake has no corresponding Word entry, and its dimensions are from the filename.
