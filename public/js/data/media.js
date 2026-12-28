/* Royalty-free footage from Mixkit (mixkit.co/license). A number is a Mixkit clip id.
   Ids listed in LOCAL are stored in assets/video/ and assets/stills/; any other id loads from Mixkit.
   To use your own file instead, pass its path, e.g. 'assets/video/me.mp4'. */
const CDN = 'https://assets.mixkit.co/videos';

const LOCAL = new Set([529, 1243, 1728, 1781, 3352, 4119, 4205, 4281, 4396, 4503, 9757, 12748,
  13222, 21594, 23215, 23282, 27729, 29996, 32591, 34838, 35959, 36897, 41192, 41401, 41574,
  41654, 41656, 41658, 45086, 45229, 46634, 47051, 50749, 50847]);

export function video(source) {
  if (typeof source === 'string') return source;
  return LOCAL.has(source) ? `assets/video/${source}.mp4` : `${CDN}/${source}/${source}-720.mp4`;
}

export function still(source) {
  if (typeof source === 'string') return source.replace(/\.mp4$/, '.jpg');   // a poster beside your own video
  return LOCAL.has(source) ? `assets/stills/${source}.jpg` : `${CDN}/${source}/${source}-thumb-720-0.jpg`;
}
