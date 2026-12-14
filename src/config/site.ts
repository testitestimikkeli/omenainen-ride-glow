export const SITE_URL = "https://taksi.omenainen.fi";
export const canonical = (path: string) => ({ rel: "canonical", href: `${SITE_URL}${path === "/" ? "" : path}` });
