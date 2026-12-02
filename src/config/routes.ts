export const ROUTES = {
  main: '/',
  login: '/login',
  docs: '/docs',
  newDoc: '/docs/new',
  section: (section: string) => `/docs/${section}` as const,
  sectionEdit: (section: string) => `/docs/${section}/edit` as const,
  article: (section: string, article: string) => `/docs/${section}/${article}` as const,
  articleEdit: (section: string, article: string) => `/docs/${section}/${article}/edit` as const,
} as const;
