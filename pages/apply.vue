<script setup lang="ts">
const { apiFetch } = useApi();

const types = ref<any[]>([]);
const form = reactive({ leaveType: '', startDate: '', endDate: '', reason: '' });
const error = ref('');
const saving = ref(false);

onMounted(async () => {
  try {
    const res = await apiFetch<any>('/leave-type?limit=100');
    types.value = res.data;
    if (types.value.length) form.leaveType = types.value[0].code;
  } catch {
    /* leave-type list optional */
  }
});

async function submit() {
  error.value = '';
  saving.value = true;
  try {
    await apiFetch('/my-leave', {
      method: 'POST',
      body: {
        leaveType: form.leaveType,
        startDate: form.startDate,
        endDate: form.endDate || undefined,
        reason: form.reason || undefined,
      },
    });
    await navigateTo('/riwayat');
  } catch (e: any) {
    const m = e?.data?.message || e.message;
    error.value = Array.isArray(m) ? m.join(', ') : m;
  } finally {
    saving.value = false;
  }
}
</script>

<template>
  <div>
    <div class="page-head">
      <div>
        <h1>Ajukan Cuti</h1>
        <p>Isi formulir di bawah. Pengajuan masuk dengan status “Menunggu”.</p>
      </div>
      <NuxtLink class="btn btn-light" to="/">← Kembali</NuxtLink>
    </div>

    <form class="card" style="padding:22px" @submit.prevent="submit">
      <div v-if="error" class="error">{{ error }}</div>

      <div class="field">
        <label>Jenis Cuti <span class="req">*</span></label>
        <select v-model="form.leaveType" required>
          <option v-for="t in types" :key="t.code" :value="t.code">
            {{ t.code }} — {{ t.name }}<span v-if="t.maxDays"> (maks {{ t.maxDays }} hari)</span>
          </option>
        </select>
      </div>

      <div class="row2">
        <div class="field">
          <label>Tanggal Mulai <span class="req">*</span></label>
          <input v-model="form.startDate" type="date" required />
        </div>
        <div class="field">
          <label>Tanggal Selesai</label>
          <input v-model="form.endDate" type="date" />
        </div>
      </div>

      <div class="field">
        <label>Alasan</label>
        <textarea v-model="form.reason" placeholder="Opsional"></textarea>
      </div>

      <div class="form-actions">
        <NuxtLink class="btn btn-light" to="/">Batal</NuxtLink>
        <button class="btn btn-primary" type="submit" :disabled="saving">
          {{ saving ? 'Mengirim…' : 'Kirim Pengajuan' }}
        </button>
      </div>
    </form>
  </div>
</template>
