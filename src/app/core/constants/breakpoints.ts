/**
 * Layout breakpoints, mirrored in `src/styles/_breakpoints.scss`.
 *
 * SCSS and TS cannot import each other, so the desktop threshold lives in both
 * places. Keep them in sync: change `$bp-desktop` there and
 * `DESKTOP_MIN_WIDTH` here together.
 */

/** Minimum viewport width for the viewport-locked desktop slide layout. */
export const DESKTOP_MIN_WIDTH = 1200;

/** `matchMedia` query for the desktop layout. */
export const DESKTOP_MEDIA_QUERY = `(min-width: ${DESKTOP_MIN_WIDTH}px)`;
