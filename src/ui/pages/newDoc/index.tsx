import { ROUTES } from '@/config/routes';
import type { Doc } from '@/features/docs';
import { type CreateArticleSectionOption } from '@/features/create-article';
import { Breadcrumbs } from '@/ui/components/Breadcrumbs';
import { CreateDocForm } from './CreateDocForm';

export function NewDocPage({ docs }: { docs: Doc[] }) {
  const sections: CreateArticleSectionOption[] = docs.map(({ id, name, title, categories }) => ({
    id,
    name,
    title,
    categories: categories.map(({ id: categoryId, title: categoryTitle }) => ({
      id: categoryId,
      title: categoryTitle,
    })),
  }));

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 p-4 sm:p-8">
      <div className="flex min-w-0 flex-col gap-8">
        <Breadcrumbs items={[{ label: '~/docs', href: ROUTES.docs }, { label: 'new' }]} />

        <CreateDocForm sections={sections} />
      </div>
    </main>
  );
}
