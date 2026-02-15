import * as THREE from "three";

/**
 * Preload a list of textures
 */
export const preloadTextures = (urls: string[]) => {
  const loader = new THREE.TextureLoader();
  return Promise.all(
    urls.map(
      (url) =>
        new Promise<THREE.Texture>((resolve, reject) => {
          loader.load(url, resolve, undefined, reject);
        })
    )
  );
};

export const lerp = (start: number, end: number, t: number) => {
  return start * (1 - t) + end * t;
};
