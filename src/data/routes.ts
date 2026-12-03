import { products } from './products';

export const navigation = [
  { label: 'Home', to: '/' }, { label: 'Shop', to: '/shop' },
  { label: 'Drops', to: '/drops' }, { label: 'Lookbook', to: '/lookbook' },
  { label: 'Manifesto', to: '/manifesto' },
];
export const sitePaths = [...navigation.map(({ to }) => to), ...products.map(({ slug }) => '/produto/' + slug)];
