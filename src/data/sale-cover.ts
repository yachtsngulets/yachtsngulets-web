// Share image for the sale lists: the cover of the first yacht that has photos.
import { getImage } from 'astro:assets';
import { site } from './site';
import { REMOTE } from './photos';
import { salePhotos, type SaleYacht } from './sale';

export async function saleCover(list: SaleYacht[]): Promise<string | undefined> {
  const src = list.map((s) => salePhotos(s)[0]).find((p) => p && (typeof p !== 'string' || REMOTE));
  return src && new URL((await getImage({ src, width: 1200, height: 800, fit: 'cover', format: 'webp', quality: 78 })).src, site.url).href;
}
