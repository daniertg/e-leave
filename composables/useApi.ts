/**
 * Authenticated fetch wrapper. Adds the bearer token and logs the user out
 * on a 401 (e.g. token expired / revoked).
 */
export const useApi = () => {
  const { token, logout } = useAuth();
  const base = useRuntimeConfig().public.apiBase;

  const apiFetch = <T = any>(path: string, opts: any = {}): Promise<T> =>
    $fetch<T>(`${base}${path}`, {
      ...opts,
      headers: {
        ...(opts.headers || {}),
        ...(token.value ? { Authorization: `Bearer ${token.value}` } : {}),
      },
      onResponseError({ response }: any) {
        if (response.status === 401) logout();
      },
    });

  return { apiFetch };
};
