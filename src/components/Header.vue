<template>
  <header class="site-header sticky top-0 z-30 backdrop-blur bg-card/95 border-b border-border">
    <div class="container header-inner flex items-center justify-between gap-4 h-16">
      <!-- Left: page title / breadcrumbs -->
      <div class="flex items-center gap-4 min-w-0">
        <button class="btn-ghost-sm md:hidden mr-1" @click="$emit('toggle-sidebar')" aria-label="Toggle sidebar">
          <i class="ri-menu-line text-lg" aria-hidden="true"></i>
        </button>

        <div class="page-title min-w-0">
          <div class="text-xs text-muted">Menu</div>
          <h1 class="text-lg md:text-xl font-semibold truncate" :title="currentRouteName">
            {{ currentRouteName }}
          </h1>
        </div>
      </div>

      <!-- Right: search, notifications, theme, user -->
      <div class="flex items-center gap-3">
        <!-- Search (expandable on focus) -->
        <form @submit.prevent="onSearch" class="relative">
          <label for="header-search" class="sr-only">Cari</label>
          <input
            id="header-search"
            v-model="q"
            type="search"
            placeholder="Cari nomor DO, judul, kode..."
            class="header-search input transition-all"
            :class="{ 'header-search--active': searchActive }"
            @focus="searchActive = true"
            @blur="onSearchBlur"
          />
          <button type="button" class="search-icon btn-ghost-sm" @click="focusSearch" aria-label="Buka pencarian">
            <i class="ri-search-line"></i>
          </button>
        </form>

        <!-- Notifications -->
        <div class="relative">
          <button class="btn-ghost-sm" @click="toggleNotifications" :aria-expanded="notifOpen ? 'true' : 'false'" aria-haspopup="true" aria-label="Notifikasi">
            <i class="ri-notification-line text-lg"></i>
            <span v-if="unreadCount > 0" class="notif-badge" aria-hidden="true">{{ unreadCount }}</span>
          </button>

          <div v-if="notifOpen" class="popover card popover--right" role="menu" @keydown.escape="closeNotifications" tabindex="-1">
            <div class="text-sm font-semibold mb-2">Notifikasi</div>
            <div v-if="notifications.length === 0" class="text-xs text-muted">Tidak ada notifikasi</div>
            <ul class="space-y-2 max-h-48 overflow-auto">
              <li v-for="(n, idx) in notifications" :key="idx" class="text-sm">
                <div class="font-medium">{{ n.title }}</div>
                <div class="text-xs text-muted">{{ n.body }}</div>
              </li>
            </ul>
            <button class="mt-3 btn btn-ghost w-full" @click="markAllRead">Tandai semua dibaca</button>
          </div>
        </div>

        <!-- Theme toggle (use your DarkToggle component if available) -->
        <!-- <div> -->
        <!-- Uncomment to use existing component -->
        <!-- <DarkToggle /> -->
        <!-- <button class="btn-ghost-sm" @click="$emit('toggle-theme')" aria-label="Toggle theme">
            <i class="ri-sun-line" aria-hidden="true"></i>
          </button>
        </div> -->

        <!-- User menu -->
        <div class="relative">
          <button ref="avatarBtn" class="avatar-btn" @click="toggleUserMenu" :aria-expanded="userMenuOpen ? 'true' : 'false'" aria-haspopup="true" aria-label="User menu">
            <span class="avatar-text">UT</span>
          </button>

          <div v-if="userMenuOpen" class="popover card popover--right" role="menu" @keydown.escape="closeUserMenu" tabindex="-1">
            <div class="flex items-center gap-3 mb-3">
              <div class="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold">UT</div>
              <div>
                <div class="font-semibold">Universitas Terbuka</div>
                <div class="text-xs text-muted">Admin</div>
              </div>
            </div>

            <ul class="divide-y divide-slate-100">
              <li>
                <button class="w-full text-left py-2 px-2 hover:bg-surface rounded" @click="goToProfile">Profil</button>
              </li>
              <li>
                <button class="w-full text-left py-2 px-2 hover:bg-surface rounded" @click="logout">Keluar</button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import { useRoute, useRouter } from 'vue-router';
// import DarkToggle from './DarkToggle.vue';

const route = useRoute();
const router = useRouter();

const currentRouteName = computed(() => {
  const name = route.name || 'Dashboard';
  return String(name)
    .toString()
    .replace(/-/g, ' ')
    .replace(/^\w/, (c) => c.toUpperCase());
});

/* Search */
const q = ref('');
const searchActive = ref(false);
const searchInput = ref(null);

function focusSearch() {
  // focus the input programmatically
  const el = document.getElementById('header-search');
  if (el) el.focus();
}

function onSearch() {
  if (!q.value) return;
  // navigate to tracking with query or trigger search handler
  router.push({ name: 'Tracking', query: { q: q.value } }).catch(() => {});
  searchActive.value = false;
}

function onSearchBlur() {
  // small delay so click on search button/popover possible
  setTimeout(() => {
    searchActive.value = false;
  }, 150);
}

/* Notifications */
const notifOpen = ref(false);
const notifications = ref([
  { title: 'DO #0001 dibuat', body: 'Pesanan baru dibuat oleh admin' },
  { title: 'Stok menipis: MKDU4100', body: 'Qty tersisa 3' },
]);
const unreadCount = computed(() => notifications.value.length);

function toggleNotifications() {
  notifOpen.value = !notifOpen.value;
}
function closeNotifications() {
  notifOpen.value = false;
}
function markAllRead() {
  notifications.value = [];
  closeNotifications();
}

/* User menu */
const userMenuOpen = ref(false);
const avatarBtn = ref(null);

function toggleUserMenu() {
  userMenuOpen.value = !userMenuOpen.value;
}
function closeUserMenu() {
  userMenuOpen.value = false;
}

function handleClickOutside(e) {
  if (avatarBtn.value && !avatarBtn.value.contains(e.target)) {
    userMenuOpen.value = false;
  }
  // close popovers when clicking outside
  const popovers = document.querySelectorAll('.popover');
  popovers.forEach((p) => {
    if (!p.contains(e.target) && !p.previousElementSibling?.contains(e.target)) {
      // close both notifs & user menu if click outside
      notifOpen.value = false;
      // user menu handled above
    }
  });
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
});
onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside);
});

function goToProfile() {
  router.push({ name: 'profile' }).catch(() => {});
}
function logout() {
  /* implement logout flow */ alert('logout (implement)');
}
</script>

<style scoped>
/* Header base */
.site-header {
  backdrop-filter: saturate(120%) blur(6px);
}

/* inner container */
.header-inner {
  padding-left: 12px;
  padding-right: 12px;
}

/* search input */
.header-search {
  width: 42px;
  padding-left: 36px;
  padding-right: 36px;
  border-radius: 9999px;
  background: rgba(250, 250, 252, 0.9);
  border: 1px solid rgba(15, 23, 36, 0.06);
  height: 38px;
  transition: width 200ms ease, box-shadow 200ms ease, background 200ms ease;
  font-size: 0.95rem;
}
.header-search::placeholder {
  color: rgba(15, 23, 36, 0.4);
}
.header-search:focus {
  outline: none;
  box-shadow: 0 8px 20px rgba(43, 108, 176, 0.08);
  background: white;
}

/* when active (expanded) */
.header-search--active {
  width: 340px;
  padding-left: 14px;
  padding-right: 44px;
}

/* search icon button (overlay on left) */
.search-icon {
  position: absolute;
  left: 6px;
  top: 6px;
  width: 28px;
  height: 28px;
  display: grid;
  place-items: center;
  border-radius: 8px;
}

/* small ghost button style */
.btn-ghost-sm {
  display: inline-grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: transparent;
  border: none;
  cursor: pointer;
  transition: background var(--transition);
}
.btn-ghost-sm:hover {
  background: rgba(15, 23, 36, 0.03);
}

/* avatar / user */
.avatar-btn {
  border-radius: 10px;
  border: none;
  background: transparent;
  cursor: pointer;
  padding: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.avatar-text {
  display: inline-flex;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  align-items: center;
  justify-content: center;
  background: linear-gradient(180deg, rgba(43, 108, 176, 0.08), rgba(43, 108, 176, 0.02));
  color: var(--primary-700);
  font-weight: 700;
}

/* notification badge */
.notif-badge {
  position: absolute;
  right: 2px;
  top: 2px;
  transform: translate(50%, -50%);
  background: var(--danger);
  color: white;
  font-size: 0.7rem;
  padding: 2px 6px;
  border-radius: 999px;
  box-shadow: 0 4px 12px rgba(2, 6, 23, 0.12);
}

/* popover panel style */
.popover {
  position: absolute;
  right: 0;
  margin-top: 8px;
  width: 320px;
  z-index: 60;
  padding: 12px;
  border-radius: 10px;
  box-shadow: 0 8px 30px rgba(2, 6, 23, 0.12);
  background: var(--surface);
}

/* small variant for popover when placed right */
.popover--right {
  transform-origin: top right;
}

/* visual helpers */
.text-muted {
  color: var(--muted);
  font-size: 0.75rem;
}

/* responsive tweaks */
@media (max-width: 640px) {
  .header-search--active {
    width: 200px;
  }
  .header-inner {
    padding-left: 8px;
    padding-right: 8px;
  }
}
</style>
