import GalleryLayout from '../gallery-layout';
import { metadata as baseMetadata } from '../gallery-layout';

export const metadata = { ...baseMetadata, title: { default: 'Kunst von Anita Konrad', template: '%s | Kunst von Anita Konrad' }, description: 'Entdecken Sie Anita Konrads Gemälde: alpine Landschaften, Stadtansichten, Blumenbilder und abstrakte Acrylmalerei.' };

export default function Layout({ children }) {
  return <GalleryLayout lang='de'>{children}</GalleryLayout>;
}