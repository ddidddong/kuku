// Height-responsive sizing helpers.
// `--u` is 1% of the app container height (see .app-container in index.css),
// so these values shrink on short screens and grow on tall ones.

// fit('48px', 10, '80px') -> clamp(48px, 10% of app height, 80px)
export const fit = (min, n, max) => `clamp(${min}, calc(${n} * var(--u)), ${max})`;

// Same, but also capped by a share of the screen width (for things laid out in a row)
export const fitW = (min, n, vw, max) => `clamp(${min}, min(calc(${n} * var(--u)), ${vw}vw), ${max})`;
