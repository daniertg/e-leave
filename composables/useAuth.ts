interface AuthUser {
  id: number;
  email: string;
  username: string;
  persnum: string | null;
  roles: string[];
  permissions: string[];
}

/**
 * Auth state + actions, backed by the CMS Core API (/auth/*).
 * Tokens are kept in localStorage (SPA mode).
 */
export const useAuth = () => {
  const token = useState<string | null>('cuti_token', () => null);
  const refreshToken = useState<string | null>('cuti_refresh', () => null);
  const user = useState<AuthUser | null>('cuti_user', () => null);
  const base = useRuntimeConfig().public.apiBase;

  // restore once (client only)
  if (import.meta.client && token.value === null) {
    token.value = localStorage.getItem('cuti_token');
    refreshToken.value = localStorage.getItem('cuti_refresh');
  }

  const persist = () => {
    if (!import.meta.client) return;
    const set = (k: string, v: string | null) =>
      v ? localStorage.setItem(k, v) : localStorage.removeItem(k);
    set('cuti_token', token.value);
    set('cuti_refresh', refreshToken.value);
  };

  async function login(email: string, password: string) {
    const res = await $fetch<any>(`${base}/auth/login`, {
      method: 'POST',
      body: { email, password },
    });
    token.value = res.accessToken;
    refreshToken.value = res.refreshToken;
    persist();
    await fetchMe();
  }

  async function fetchMe() {
    user.value = await $fetch<AuthUser>(`${base}/auth/me`, {
      headers: { Authorization: `Bearer ${token.value}` },
    });
  }

  async function logout() {
    try {
      if (refreshToken.value) {
        await $fetch(`${base}/auth/logout`, {
          method: 'POST',
          body: { refreshToken: refreshToken.value },
        });
      }
    } catch {
      /* best-effort */
    }
    token.value = null;
    refreshToken.value = null;
    user.value = null;
    persist();
    await navigateTo('/login');
  }

  return { token, refreshToken, user, login, logout, fetchMe };
};
