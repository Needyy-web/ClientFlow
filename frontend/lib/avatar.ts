export function avatarUrl(updatedAt?: string | null): string {
  const version = updatedAt ? encodeURIComponent(updatedAt) : "current";
  return `/api/avatar?v=${version}`;
}
