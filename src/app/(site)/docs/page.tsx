import { DocsPage } from '@/ui/pages/docs';
import { getDocs } from '@/features/docs';
import { can } from '@/features/permissions';
import { getSession } from '@/features/session/session';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const [docs, session] = await Promise.all([getDocs(), getSession()]);

  return <DocsPage docs={docs} canWrite={can(session?.role, 'docs:write')} />;
}
