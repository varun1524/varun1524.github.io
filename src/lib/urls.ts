// Keep routes relative to the configured Pages site, even on nested pages or 404s.
export const url = (path = '') => import.meta.env.BASE_URL + path;
