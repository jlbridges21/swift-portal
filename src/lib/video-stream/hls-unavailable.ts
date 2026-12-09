/**
 * Stand-in for "hls.js" while the package is not installed locally (next.config.js aliases to this
 * file only when require.resolve("hls.js") fails). <SmartVideo> then plays native HLS (Safari) or
 * the original file. Run `npm install` to get adaptive streaming in Chrome/Firefox/Edge.
 */
const unavailable = null;
export default unavailable;
