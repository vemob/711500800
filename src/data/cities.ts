// Town centres projected onto the local Web Mercator map. tx/ty place the labels.
const mercator = (latitude: number) =>
  (Math.asinh(Math.tan((latitude * Math.PI) / 180)) * 180) / Math.PI;
export const cities = [
  { name: 'San Javier', region: 'murcia', lat: 37.806, lon: -0.8346, tx: 356, ty: 484 },
  { name: 'Santiago de la Ribera', region: 'murcia', lat: 37.798, lon: -0.805, tx: 494, ty: 525 },
  { name: 'San Pedro del Pinatar', region: 'murcia', lat: 37.834, lon: -0.7902, tx: 494, ty: 474 },
  { name: 'Los Alcázares', region: 'murcia', lat: 37.739, lon: -0.8516, tx: 388, ty: 602 },
  { name: 'La Manga del Mar Menor', region: 'murcia', lat: 37.66, lon: -0.729, tx: 533, ty: 599 },
  { name: 'Cartagena', region: 'murcia', lat: 37.6155, lon: -0.9876, tx: 285, ty: 661 },
  { name: 'Murcia', region: 'murcia', lat: 37.9924, lon: -1.1306, tx: 195, ty: 356 },
  { name: 'Torre-Pacheco', region: 'murcia', lat: 37.7429, lon: -0.9538, tx: 309, ty: 548 },
  { name: 'Cabo de Palos', region: 'murcia', lat: 37.635, lon: -0.701, tx: 545, ty: 662 },
  { name: 'La Unión', region: 'murcia', lat: 37.6191, lon: -0.8755, tx: 399, ty: 687 },
  {
    name: 'Pilar de la Horadada',
    region: 'alicante',
    lat: 37.8675,
    lon: -0.7926,
    tx: 408,
    ty: 429,
  },
  { name: 'Torrevieja', region: 'alicante', lat: 37.9775, lon: -0.6829, tx: 550, ty: 369 },
  { name: 'Orihuela', region: 'alicante', lat: 38.0857, lon: -0.9448, tx: 318, ty: 263 },
  { name: 'Guardamar del Segura', region: 'alicante', lat: 38.09, lon: -0.6539, tx: 562, ty: 274 },
  { name: 'Santa Pola', region: 'alicante', lat: 38.1923, lon: -0.5555, tx: 620, ty: 190 },
  { name: 'Elche', region: 'alicante', lat: 38.2653, lon: -0.6988, tx: 478, ty: 127 },
  { name: 'Alicante', region: 'alicante', lat: 38.3437, lon: -0.4882, tx: 608, ty: 66 },
  { name: 'La Zenia', region: 'alicante', lat: 37.9245, lon: -0.72524, tx: 540, ty: 418 },
  { name: 'Almoradí', region: 'alicante', lat: 38.1097, lon: -0.7894, tx: 426, ty: 204 },
].map((city) => ({
  ...city,
  slug: city.name.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replaceAll(' ', '-'),
  x: Math.round(420 + (city.lon + 0.83) * 655),
  y: Math.round(370 + (mercator(37.977) - mercator(city.lat)) * 655),
}));

// Keep published guides accessible even when they leave the home map and directory.
export const featuredCities = cities.filter(city => city.slug !== 'almoradi');

export const cityPath = (slug: string) => '/transporte/' + slug + '/';
