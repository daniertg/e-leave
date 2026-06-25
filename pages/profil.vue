<script setup lang="ts">
const { user } = useAuth();
</script>

<template>
  <div>
    <div class="page-head">
      <div>
        <h1>Profil</h1>
        <p>Informasi akun Anda.</p>
      </div>
    </div>

    <div class="card" v-if="user">
      <div class="kv">
        <div class="k">Username</div>
        <div>{{ user.username }}</div>
        <div class="k">Email</div>
        <div>{{ user.email }}</div>
        <div class="k">NIK (Persnum)</div>
        <div>{{ user.persnum || '—' }}</div>
        <div class="k">Role</div>
        <div>
          <span v-for="r in user.roles" :key="r" class="badge gray" style="margin-right:4px">{{ r }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
