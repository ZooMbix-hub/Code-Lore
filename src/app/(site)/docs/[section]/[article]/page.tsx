import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getArticle } from '@/features/docs';
import { can } from '@/features/permissions';
import { getSession } from '@/features/session/session';
import { renderMarkdown } from '@/lib/markdown';
import { ArticlePage } from '@/ui/pages/article';

export async function generateMetadata({ params }: PageProps<Path>): Promise<Metadata> {
  const { section, article } = await params;
  const view = await getArticle(section, article);

  return { title: view ? `${view.article.title} — ${view.doc.title}` : 'Статья не найдена' };
}

export default async function Page({ params }: PageProps<Path>) {
  const { section, article } = await params;
  const [view, session] = await Promise.all([getArticle(section, article), getSession()]);

  if (!view) notFound();

  const content = await renderMarkdown(view.article.content);

  return <ArticlePage view={view} content={content} canEdit={can(session?.role, 'docs:write')} />;
}

type Path = '/docs/[section]/[article]';
