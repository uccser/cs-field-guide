/**
 * A setting from the page's address: its value, `true` when it is given without
 * one, or undefined. The whole query is decoded before it is split, as the
 * Django site did, because existing links rely on it.
 *
 * Adapted from http://www.jquerybyexample.net/2012/06/get-url-parameters-using-jquery.html
 */
export function getUrlParameter(name: string): string | true | undefined {
  for (const setting of decodeURIComponent(location.search.slice(1)).split("&")) {
    // only the first equals sign separates
    const [key, value] = setting.split(/=(.+)/);
    if (key === name) return value ?? true;
  }
  return undefined;
}
