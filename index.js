/**
 * Host half of the bundle.
 *
 * A bundle always has a Host plugin row, even when every visible feature
 * lives in the browser. This one stays empty on purpose: the badge is drawn
 * by `client.js`. When you need Host work (a tool, a service, a route), add
 * it here and export `inject` for the services you use.
 */
export function apply() {}
