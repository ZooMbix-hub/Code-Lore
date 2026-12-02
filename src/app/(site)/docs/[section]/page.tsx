import { notFound } from 'next/navigation';
import { getDoc } from '@/features/docs';
import { can } from '@/features/permissions';
import { getSession } from '@/features/session/session';
import { SectionPage } from '@/ui/pages/section';

export default async function Page({ params }: PageProps<'/docs/[section]'>) {
  const { section } = await params;
  const [doc, session] = await Promise.all([getDoc(section), getSession()]);

  if (!doc) notFound();

  return <SectionPage doc={doc} canEdit={can(session?.role, 'docs:write')} />;
}
