export default defineNuxtRouteMiddleware((to) => {
  const { token } = useAuth();
  if (to.path !== '/login' && !token.value) {
    return navigateTo('/login');
  }
  if (to.path === '/login' && token.value) {
    return navigateTo('/');
  }
});
