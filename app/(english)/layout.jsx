import GalleryLayout from '../gallery-layout';
export { metadata } from '../gallery-layout';

export default function Layout({ children }) {
  return <GalleryLayout lang='en'>{children}</GalleryLayout>;
}