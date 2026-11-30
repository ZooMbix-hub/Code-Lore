import { notFound, redirect } from 'next/navigation';
import { ROUTES } from '@/config/routes';
import { getSession } from '@/features/session/session';
import { can, type Permission } from './permissions';

export async function requirePermission(permission: Permission) {
  const session = await getSession();

  if (!session) redirect(ROUTES.login);

  if (!can(session.role, permission)) notFound();

  return session;
}
