<script setup lang="ts">
const { user, logout } = useAuth();
const route = useRoute();
const menuOpen = ref(false);

const icons: Record<string, string> = {
  dashboard:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>',
  history:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v5h5"/><path d="M3.05 13A9 9 0 1 0 6 5.3L3 8"/><path d="M12 7v5l3 2"/></svg>',
  add:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M12 14v4M10 16h4"/></svg>',
  user:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a8 8 0 0 0-16 0v2"/><circle cx="12" cy="7" r="4"/></svg>',
};

const nav = [
  { to: '/', label: 'Dashboard', icon: 'dashboard' },
  { to: '/riwayat', label: 'Riwayat Cuti', icon: 'history' },
  { to: '/apply', label: 'Ajukan Cuti', icon: 'add' },
  { to: '/profil', label: 'Profil', icon: 'user' },
];

const titles: Record<string, string> = {
  '/': 'Dashboard',
  '/riwayat': 'Riwayat Cuti',
  '/apply': 'Ajukan Cuti',
  '/profil': 'Profil',
};
const pageTitle = computed(() => titles[route.path] || 'Izin Cuti');
</script>

<template>
  <div class="shell">
    <aside class="sidebar" :class="{ open: menuOpen }">
      <div class="brand">
        <span class="logo">C</span>
        <div>
          <div class="brand-title">Izin Cuti</div>
          <div class="brand-sub">Self Service</div>
        </div>
      </div>
      <nav class="nav">
        <div class="nav-label">Menu</div>
        <NuxtLink v-for="m in nav" :key="m.to" :to="m.to" @click="menuOpen = false">
          <span class="ic" v-html="icons[m.icon]" />
          {{ m.label }}
        </NuxtLink>
      </nav>
    </aside>

    <div class="main">
      <header class="topbar">
        <div class="left">
          <button class="hamburger" aria-label="Menu" @click="menuOpen = !menuOpen">☰</button>
          <h2>{{ pageTitle }}</h2>
        </div>
        <div class="user" v-if="user">
          <div class="who">
            <div class="name">{{ user.username }}</div>
            <div class="persnum">NIK {{ user.persnum || '—' }}</div>
          </div>
          <div class="avatar">{{ (user.username || 'U').slice(0, 1).toUpperCase() }}</div>
          <button class="btn btn-light btn-sm" @click="logout">Keluar</button>
        </div>
      </header>
      <main class="content">
        <slot />
      </main>
    </div>
  </div>
</template>
