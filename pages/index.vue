<script setup lang="ts">
const { apiFetch } = useApi();
const { user } = useAuth();

const requests = ref<any[]>([]);
const types = ref<any[]>([]);
const loading = ref(true);

const fmt = (d: string | null) => (d ? String(d).slice(0, 10) : '—');
const statusClass = (s: string) => ({ PENDING: 'warn', APPROVED: 'success', REJECTED: 'danger' }[s] || 'gray');
const statusLabel = (s: string) => ({ PENDING: 'Menunggu', APPROVED: 'Disetujui', REJECTED: 'Ditolak' }[s] || s);
function days(a: string, b: string | null) {
  if (!a) return 0;
  const s = new Date(a);
  const e = b ? new Date(b) : s;
  return Math.floor((e.getTime() - s.getTime()) / 86400000) + 1;
}

onMounted(async () => {
  try {
    const [r, t] = await Promise.all([
      apiFetch<any>('/my-leave?limit=200'),
      apiFetch<any>('/leave-type?limit=100').catch(() => ({ data: [] })),
    ]);
    requests.value = r.data;
    types.value = t.data;
  } finally {
    loading.value = false;
  }
});

const stats = computed(() => {
  const c = (s: string) => requests.value.filter((x) => x.status === s).length;
  return [
    { lbl: 'Total Pengajuan', dot: '', n: requests.value.length },
    { lbl: 'Menunggu', dot: 'warn', n: c('PENDING') },
    { lbl: 'Disetujui', dot: 'success', n: c('APPROVED') },
    { lbl: 'Ditolak', dot: 'danger', n: c('REJECTED') },
  ];
});

const quota = computed(() =>
  types.value.map((t) => {
    const used = requests.value
      .filter((x) => x.status === 'APPROVED' && x.leaveType === t.code)
      .reduce((n, x) => n + days(x.startDate, x.endDate), 0);
    const max = t.maxDays ?? null;
    return {
      code: t.code, name: t.name, max, used,
      left: max != null ? Math.max(0, max - used) : null,
      pct: max ? Math.min(100, Math.round((used / max) * 100)) : 0,
    };
  }),
);

const recent = computed(() => requests.value.slice(0, 5));
</script>

<template>
  <div>
    <div class="page-head">
      <div>
        <h1 class="greet">Halo, {{ user?.username || 'Karyawan' }} 👋</h1>
        <p class="greet-sub">Ringkasan pengajuan cuti Anda.</p>
      </div>
      <NuxtLink class="btn btn-primary" to="/apply">+ Ajukan Cuti</NuxtLink>
    </div>

    <div v-if="loading" class="card loading">Memuat…</div>

    <template v-else>
      <!-- status summary -->
      <div class="stat-grid">
        <div v-for="s in stats" :key="s.lbl" class="card stat">
          <div class="lbl"><span class="dot" :class="s.dot"></span>{{ s.lbl }}</div>
          <div class="num">{{ s.n }}</div>
        </div>
      </div>

      <!-- quota -->
      <template v-if="quota.length">
        <div class="section-title">Sisa Kuota Cuti</div>
        <div class="quota-grid">
          <div v-for="q in quota" :key="q.code" class="card quota">
            <div class="top">
              <span class="qname">{{ q.name }}</span>
              <span class="qmax">{{ q.max != null ? q.max + ' hari' : 'tak terbatas' }}</span>
            </div>
            <div class="bar"><span :style="{ width: q.pct + '%' }"></span></div>
            <div class="meta">
              <span>Terpakai {{ q.used }} hari</span>
              <span v-if="q.left != null">Sisa <b>{{ q.left }}</b> hari</span>
            </div>
          </div>
        </div>
      </template>

      <!-- recent -->
      <div class="section-title">Pengajuan Terbaru</div>
      <div class="card">
        <div v-if="!recent.length" class="empty">Belum ada pengajuan.</div>
        <div v-else class="leave-list">
          <div v-for="it in recent" :key="it.id" class="leave-item">
            <div class="grow">
              <div class="type">{{ it.leaveType }}</div>
              <div class="range">{{ fmt(it.startDate) }} → {{ fmt(it.endDate) }}</div>
            </div>
            <span class="badge" :class="statusClass(it.status)">{{ statusLabel(it.status) }}</span>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>
