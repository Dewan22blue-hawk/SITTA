<template>
  <div class="bg-card rounded-lg shadow-sm overflow-hidden">
    <div v-if="Object.keys(list).length === 0" class="p-8 text-center text-text-muted">
      <p>Belum ada Delivery Order yang dibuat.</p>
    </div>
    <ul v-else class="divide-y divide-border">
      <li v-for="(d, k) in list" :key="k">
        <router-link :to="{ name: 'do-detail', params: { do_number: k } }" class="block p-4 hover:bg-base-200/50">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div class="flex-1 min-w-0">
              <p class="text-sm font-semibold text-primary truncate">{{ k }}</p>
              <p class="text-sm text-text-base mt-1">{{ d.nama }} ({{ d.nim }})</p>
              <p class="text-xs text-text-muted mt-1">
                {{ d.ekspedisi }} &middot; {{ d.tanggalKirim }}
              </p>
            </div>
            <div class="flex items-center gap-4">
              <div class="text-right">
                <p class="text-sm font-medium">Rp {{ d.total.toLocaleString() }}</p>
                <span :class="statusClass(d.status)" class="px-2 py-1 rounded-full text-xs font-medium mt-1 inline-block">
                  {{ d.status }}
                </span>
              </div>
              <div class="text-text-muted">
                <i class="ri-arrow-right-s-line text-xl"></i>
              </div>
            </div>
          </div>
        </router-link>
      </li>
    </ul>
  </div>
</template>

<script setup>
defineProps({
  list: {
    type: Object,
    required: true,
  },
});

function statusClass(status) {
  switch (status) {
    case 'Pesanan Dibuat':
      return 'bg-blue-500/10 text-blue-500';
    case 'Dalam Perjalanan':
      return 'bg-primary/10 text-primary';
    case 'Tiba di Tujuan':
    case 'Selesai':
      return 'bg-success/10 text-success';
    default:
      return 'bg-base-200 text-text-muted';
  }
}
</script>
