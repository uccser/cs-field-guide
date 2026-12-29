/** The embedded player for a video's address. */
export function videoEmbed(url: string): string {
  const youtube = /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]+)/.exec(url)?.[1];
  if (youtube) return `https://www.youtube-nocookie.com/embed/${youtube}?rel=0&enablejsapi=1`;
  const vimeo = /vimeo\.com\/(?:video\/)?(\d+)/.exec(url)?.[1];
  if (vimeo) return `https://player.vimeo.com/video/${vimeo}`;
  throw new Error(`unsupported video host: ${url}`);
}
