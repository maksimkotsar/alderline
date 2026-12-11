// The Pages build serves both HTML entries from the same directory of assets.
const assetDirectory = import.meta.env.BASE_URL === "./"
  ? new URL(import.meta.url).pathname.replace(/[^/]+$/, "")
  : `${import.meta.env.BASE_URL}assets/`;

export function assetUrl(name) {
  return `${assetDirectory}${name}`;
}
