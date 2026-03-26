import * as THREE from "three";
import type { MediaItem } from "./types";

const textureCache = new Map<string, THREE.Texture>();
const loadCallbacks = new Map<string, Set<(tex: THREE.Texture) => void>>();
// Single static image loader
const imageLoader = new THREE.TextureLoader();

const isTextureLoaded = (tex: THREE.Texture): boolean => {
  const img = tex.image;
  // If it's a video texture, it's considered loaded when readyState >= 3 (HAVE_FUTURE_DATA)
  if (img instanceof HTMLVideoElement) return img.readyState >= 3;
  return img instanceof HTMLImageElement && img.complete && img.naturalWidth > 0;
};

export const getTexture = (item: MediaItem, onLoad?: (texture: THREE.Texture) => void): THREE.Texture => {
  const key = item.url;
  const existing = textureCache.get(key);

  if (existing) {
    if (onLoad) {
      if (isTextureLoaded(existing)) {
        onLoad(existing);
      } else {
        loadCallbacks.get(key)?.add(onLoad);
      }
    }
    return existing;
  }

  const callbacks = new Set<(tex: THREE.Texture) => void>();
  if (onLoad) callbacks.add(onLoad);
  loadCallbacks.set(key, callbacks);

  let texture: THREE.Texture;

  const isVideo = key.match(/\.(mp4|webm|ogg)$/i);

  if (isVideo) {
    // Handling Video Sources
    const video = document.createElement('video');
    video.src = key;
    video.crossOrigin = 'anonymous';
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    video.autoplay = true;
    video.play().catch(e => console.error("Autoplay prevented:", e));

    texture = new THREE.VideoTexture(video);
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.generateMipmaps = false; 

    // Setup listener manually since VideoTexture doesn't have an onLoad callback directly in the constructor
    const onVideoReady = () => {
      loadCallbacks.get(key)?.forEach((cb) => {
        try { cb(texture); } catch (err) { console.error(`Callback failed`, err); }
      });
      loadCallbacks.delete(key);
      video.removeEventListener('canplay', onVideoReady);
    };
    if (video.readyState >= 3) onVideoReady();
    else video.addEventListener('canplay', onVideoReady);

  } else {
    // Standard Image Handling
    texture = imageLoader.load(
      key,
      (tex) => {
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.generateMipmaps = true;
        tex.anisotropy = 4;
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.needsUpdate = true;

        loadCallbacks.get(key)?.forEach((cb) => {
          try { cb(tex); } catch (err) { console.error(`Callback failed`, err); }
        });
        loadCallbacks.delete(key);
      },
      undefined,
      (err) => console.error("Texture load failed:", key, err)
    );
  }

  textureCache.set(key, texture);
  return texture;
};
