import type { userRoleEnum } from '@/db/schema';

export type UserRole = (typeof userRoleEnum.enumValues)[number];

export type Permission = 'docs:write';

const ROLE_PERMISSIONS: Record<UserRole, readonly Permission[]> = {
  'super-admin': ['docs:write'],
  admin: ['docs:write'],
  writer: ['docs:write'],
  reader: [],
};

export function can(role: UserRole | null | undefined, permission: Permission): boolean {
  return role ? ROLE_PERMISSIONS[role].includes(permission) : false;
}
