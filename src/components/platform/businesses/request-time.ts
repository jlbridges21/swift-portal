/**
 * The time a server page renders at. Pass it to client components as `now` so relative times
 * ("3 days ago") print the same on the server and in the browser.
 */
export function requestNow(): number {
  return Date.now();
}
