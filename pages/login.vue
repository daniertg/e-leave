<script setup lang="ts">
definePageMeta({ layout: false });

const { login } = useAuth();
const email = ref('karyawan@cms.local');
const password = ref('Password123!');
const error = ref('');
const loading = ref(false);
const showPass = ref(false);

async function submit() {
  error.value = '';
  loading.value = true;
  try {
    await login(email.value, password.value);
    await navigateTo('/');
  } catch (e: any) {
    error.value = e?.data?.message || 'Login gagal. Cek email / password.';
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="auth">
    <!-- left: branded hero -->
    <section class="auth-hero">
      <div class="brand">
        <span class="logo">C</span>
        <div>
          <div class="brand-title">Izin Cuti</div>
          <div class="brand-sub">Self Service Portal</div>
        </div>
      </div>

      <div class="hero-mid">
        <div class="illus" aria-hidden="true">
          <svg viewBox="0 0 220 180" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#a59bff"/>
                <stop offset="1" stop-color="#6ee7d6"/>
              </linearGradient>
            </defs>
            <!-- sun / leaf accent -->
            <circle cx="176" cy="40" r="22" fill="url(#g1)" opacity="0.9"/>
            <!-- calendar -->
            <rect x="34" y="44" width="118" height="104" rx="12" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.25)" stroke-width="2"/>
            <path d="M34 70 H152" stroke="rgba(255,255,255,0.25)" stroke-width="2"/>
            <path d="M60 36 V52 M126 36 V52" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
            <!-- date cells -->
            <g fill="rgba(255,255,255,0.5)">
              <rect x="48" y="84" width="14" height="12" rx="3"/>
              <rect x="72" y="84" width="14" height="12" rx="3"/>
              <rect x="120" y="84" width="14" height="12" rx="3"/>
              <rect x="48" y="106" width="14" height="12" rx="3"/>
              <rect x="120" y="106" width="14" height="12" rx="3"/>
            </g>
            <!-- highlighted approved range -->
            <rect x="94" y="104" width="40" height="16" rx="8" fill="url(#g1)"/>
            <!-- check badge -->
            <circle cx="150" cy="138" r="22" fill="#16a34a"/>
            <path d="M140 138 l7 7 l13 -14" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <h1>Kelola cuti Anda dalam satu tempat.</h1>
        <p class="lead">
          Ajukan izin cuti, pantau status persetujuan, dan cek sisa kuota —
          cepat, transparan, tanpa formulir kertas.
        </p>
      </div>

      <div class="hero-foot">© 2026 Izin Cuti · Powered by CMS Core</div>
    </section>

    <!-- right: form -->
    <section class="auth-form-side">
      <form class="login-card" @submit.prevent="submit">
        <div class="m-brand">
          <span class="logo">C</span>
          <div>
            <div class="brand-title">Izin Cuti</div>
            <div class="brand-sub">Self Service</div>
          </div>
        </div>

        <h1>Selamat datang 👋</h1>
        <p class="sub">Masuk untuk mengajukan dan memantau cuti Anda.</p>

        <div class="field">
          <label>Email</label>
          <input v-model="email" type="email" placeholder="nama@perusahaan.com" required />
        </div>
        <div class="field">
          <label>Password</label>
          <div style="position:relative">
            <input v-model="password" :type="showPass ? 'text' : 'password'" placeholder="••••••••" required style="width:100%;padding-right:64px" />
            <button type="button" class="toggle-pass" @click="showPass = !showPass">
              {{ showPass ? 'Sembunyi' : 'Lihat' }}
            </button>
          </div>
        </div>

        <div v-if="error" class="error">{{ error }}</div>

        <button class="btn btn-primary" type="submit" style="width:100%;justify-content:center" :disabled="loading">
          {{ loading ? 'Memproses…' : 'Masuk' }}
        </button>

        <p class="hint">Demo: <code>karyawan@cms.local</code> / <code>Password123!</code></p>
      </form>
    </section>
  </div>
</template>

<style scoped>
.toggle-pass {
  position: absolute; right: 8px; top: 50%; transform: translateY(-50%);
  background: none; border: none; color: var(--muted); font-weight: 600; font-size: 12.5px;
  padding: 4px 6px; border-radius: 6px;
}
.toggle-pass:hover { color: var(--ink); background: #f3f3f6; }
</style>
