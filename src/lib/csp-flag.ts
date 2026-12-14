/** CSP on käytössä vain Netlify-buildissa (VITE_CSP=1 netlify.toml:ssa), ei Lovablen esikatselussa. */
export const CSP_ENABLED = import.meta.env["VITE_CSP"] === "1";
