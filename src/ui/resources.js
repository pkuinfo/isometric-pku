import { retry } from '../orbit/orbit-retry.js';
// These data files are generated classic scripts. Both map engines share one copy.
const requests = new Map();
function script(src) {
  if (!requests.has(src))
    requests.set(
      src,
      new Promise((resolve, reject) => {
        const element = document.createElement('script');
        element.src = src;
        element.onload = resolve;
        element.onerror = () => {
          requests.delete(src);
          element.remove();
          reject(new Error(src));
        };
        document.head.append(element);
      }),
    );
  return requests.get(src);
}
export function mapData(pixel = false, progress) {
  const files = ['art/scene.js', 'art/detail/places.js'];
  if (pixel) files.push('art/detail/walk.js', 'art/detail/tiles.js', 'art/tsinghua/pixel.js');
  let loaded=0;
  return Promise.all(files.map(src=>retry(()=>script(src),{tries:3}).then(()=>{
    progress?.(++loaded/files.length);
  })));
}
