export const demoSlugs = ['medical', 'education', 'decor', 'food', 'ecommerce', 'hotel', 'ai'];

export const demoPath = (id) => `/demos/${id}`;

export function demoFromLocation(location = window.location) {
  const queryId = new URLSearchParams(location.search).get('demo');
  if (demoSlugs.includes(queryId)) return queryId;
  const pathId = location.pathname.match(/^\/demos\/([a-z]+)(?:\.html|\/)?$/)?.[1];
  return demoSlugs.includes(pathId) ? pathId : 'home';
}
