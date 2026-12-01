// Tiny mutable store shared by the DOM (scroll / pointer) and the Three.js loop.
// Kept outside React state on purpose: it is read every frame and must not re-render.

export const SECTION_IDS = [
  'home',
  'services',
  'about',
  'portfolio',
  'clients',
  'contact',
] as const

export const sceneState = {
  /** Fractional section index, e.g. 1.4 = 40% of the way from Services to About */
  section: 0,
  /** Normalised pointer, -1..1 */
  mouseX: 0,
  mouseY: 0,
  /** Scroll velocity (px/frame, smoothed) used for the "warp" effect */
  velocity: 0,
  /** Set to true once the loader has finished so the scene can play its intro */
  ready: false,
  /** Click pulse, decays to 0 */
  burst: 0,
}
