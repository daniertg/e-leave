<script setup lang="ts">
const { apiFetch } = useApi();

const items = ref<any[]>([]);
const loading = ref(true);
const filter = ref<'ALL' | 'PENDING' | 'APPROVED' | 'REJECTED'>('ALL');

const fmt = (d: string | null) => (d ? String(d).slice(0, 10) : '—');
const statusClass = (s: string) => ({ PENDING: 'warn', APPROVED: 'success', REJECTED: 'danger' }[s] || 'gray');
const statusLabel = (s: string) => ({ PENDING: 'Menunggu', APPROVED: 'Disetujui', REJECTED: 'Ditolak' }[s] || s);

const tabs = [
  { key: 'ALL', label: 'Semua' },
  { key: 'PENDING', label: 'Menunggu' },
  { key: 'APPROVED', label: 'Disetujui' },
  { key: 'REJECTED', label: 'Ditolak' },
] as const;

const filtered = computed(() =>
  filter.value === 'ALL' ? items.value : items.value.filter((x) => x.status === filter.value),
);

async function load() {
  loading.value = true;
  try {
    const res = await apiFetch<any>('/my-leave?limit=200');
    items.value = res.data;
  } finally {
    loading.value = false;
  }
}
onMounted(load);
</script>

<template>
  <div>
    <div class="page-head">
      <div>
        <h1>Riwayat Cuti</h1>
        <p>Semua pengajuan cuti Anda beserta statusnya.</p>
      </div>
      <NuxtLink class="btn btn-primary" to="/apply">+ Ajukan Cuti</NuxtLink>
    </div>

    <div class="filters">
      <button
        v-for="t in tabs" :key="t.key"
        class="chip" :class="{ active: filter === t.key }"
        @click="filter = t.key as any"
      >{{ t.label }}</button>
    </div>

    <div class="card">
      <div v-if="loading" class="loading">Memuat…</div>
      <div v-else-if="!filtered.length" class="empty">Tidak ada data untuk filter ini.</div>
      <div v-else class="leave-list">
        <div v-for="it in filtered" :key="it.id" class="leave-item">
          <div class="grow">
            <div class="type">{{ it.leaveType }}</div>
            <div class="range">{{ fmt(it.startDate) }} → {{ fmt(it.endDate) }}</div>
            <div v-if="it.reason" class="reason">{{ it.reason }}</div>
          </div>
          <span class="badge" :class="statusClass(it.status)">{{ statusLabel(it.status) }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
