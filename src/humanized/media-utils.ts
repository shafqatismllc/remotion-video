import { staticFile } from 'remotion';

/**
 * Resolves either a Remotion staticFile relative path (e.g. "media/foo.mp4")
 * or an absolute/remote/blob URL (e.g. "/uploads/foo.mp4", "https://...")
 */
export function resolveMediaSrc(src: string): string {
  if (!src) return '';
  if (
    src.startsWith('http://') ||
    src.startsWith('https://') ||
    src.startsWith('blob:') ||
    src.startsWith('data:') ||
    src.startsWith('/')
  ) {
    return src;
  }
  return staticFile(src);
}
