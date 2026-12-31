// Photos that lived only on the old WordPress site (yachtsngulets.com/wp-content, gone since the launch of 2026-12-18).
// They are kept in the repo, in src/assets/kept/. photos.ts names them "kept:<file>", so file names still drive the alt text.
import type { ImageMetadata } from 'astro';
export const KEPT = 'kept:';
const files = import.meta.glob<ImageMetadata>('../assets/kept/*.webp', { eager: true, import: 'default' });
export const isKept = (src?: string) => !!src?.startsWith(KEPT);
/** What <Image> and getImage need: the repo file for a kept photo, the URL unchanged for any other. */
export function asset(src: string): string | ImageMetadata {
  if (!isKept(src)) return src;
  const f = files[`../assets/kept/${src.slice(KEPT.length)}`];
  if (!f) throw new Error(`Missing photo in src/assets/kept: ${src}`);
  return f;
}
