import { getDocs } from '@/features/docs';
import { requirePermission } from '@/features/permissions';
import { NewDocPage } from '@/ui/pages/newDoc';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Новая статья — Code Lore',
};

export default async function Page() {
  await requirePermission('docs:write');
  const docs = await getDocs();

  return <NewDocPage docs={docs} />;
}
