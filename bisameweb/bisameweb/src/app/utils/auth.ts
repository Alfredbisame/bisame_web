export function getAuthToken(request: Request): string | null {
  const cookie = request.headers.get('cookie');
  if (!cookie) return null;
  const match = cookie.split(';').find(c => c.trim().startsWith('auth-token='));
  return match ? decodeURIComponent(match.split('=')[1]) : null;
} 