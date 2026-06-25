# Izin Cuti — Employee Self-Service (Nuxt 3)

User-facing frontend for the **Izin Cuti** app. Employees log in, submit leave
requests, and track their status. It is a thin SPA that talks to the **CMS Core**
API (`/auth/*`, `/leave-type`, `/my-leave`) — no auth logic of its own.

> The CMS Core admin panel is the **master/HR** side (manage leave types,
> approve/reject requests). This Nuxt app is the **employee** side.

## Architecture

```
CMS Core (NestJS, :3000)            izin-cuti (Nuxt 3, :3001)
  /api/auth/login   <───── login ──────  pages/login.vue
  /api/auth/me                            composables/useAuth.ts
  /api/leave-type   <── pick jenis ─────  pages/apply.vue
  /api/my-leave (GET/POST) <─ list/submit (own only, scoped by persnum)
```

Auth = JWT from CMS Core, kept in localStorage. The `EMPLOYEE` role grants
`leave-request:create/read` + `leave-type:read` only.

## Run

```bash
# 1) start the backend (CMS Core) first — in ../CMS
cd ../CMS && npm run start:dev      # http://localhost:3000

# 2) start this app
npm install
npm run dev                         # http://localhost:3001
```

Demo login: **karyawan@cms.local / Password123!**

Point at a different API with `NUXT_PUBLIC_API_BASE` (default
`http://localhost:3000/api`).

> Note: the folder must NOT contain spaces in its path — Nuxt/Vite fail to
> resolve the build entry otherwise (that's why this is `izin-cuti`, not
> `izin cuti`). Nuxt is pinned to 3.13.2 (Vite 6); newer 3.21 + Vite 7 has a
> regression with `ssr: false`.
