<template>
  <div class="container page-dashboard">
    <!-- HERO -->
    <section class="hero card hero--accent mb-16" aria-labelledby="hero-title">
      <AnimatedHeroBackground class="hero__bg" />
      <div class="hero__content">
        <h1 id="hero-title" class="hero__title">Welcome to <span class="brand">SITTA</span></h1>
        <p class="hero__lead">Sistem Informasi Terpadu Bahan Ajar. Here's a summary of the current inventory and delivery orders.</p>
      </div>
    </section>

    <!-- KPI Cards -->
    <section class="kpi-grid mb-12" aria-label="KPI summary">
      <article class="kpi-card" role="group" aria-labelledby="kpi-total-stok">
        <div class="kpi-icon bg-primary-soft" aria-hidden="true">
          <i class="ri-box-3-line"></i>
        </div>
        <div class="kpi-body">
          <h4 id="kpi-total-stok" class="kpi-title">Total Stok Items</h4>
          <div class="kpi-value">{{ stockStore.stok.length }}</div>
        </div>
      </article>

      <article class="kpi-card" role="group" aria-labelledby="kpi-low-stok">
        <div class="kpi-icon bg-warning-soft" aria-hidden="true">
          <i class="ri-alert-line"></i>
        </div>
        <div class="kpi-body">
          <h4 id="kpi-low-stok" class="kpi-title">Stok Menipis</h4>
          <div class="kpi-value kpi-value--warn">{{ lowStockCount }}</div>
        </div>
      </article>

      <article class="kpi-card" role="group" aria-labelledby="kpi-total-do">
        <div class="kpi-icon bg-blue-soft" aria-hidden="true">
          <i class="ri-truck-line"></i>
        </div>
        <div class="kpi-body">
          <h4 id="kpi-total-do" class="kpi-title">Total DO</h4>
          <div class="kpi-value">{{ Object.keys(doStore.allDOs).length }}</div>
        </div>
      </article>

      <article class="kpi-card" role="group" aria-labelledby="kpi-est-rev">
        <div class="kpi-icon bg-success-soft" aria-hidden="true">
          <i class="ri-money-dollar-circle-line"></i>
        </div>
        <div class="kpi-body">
          <h4 id="kpi-est-rev" class="kpi-title">Estimasi Pendapatan</h4>
          <div class="kpi-value kpi-value--accent">Rp {{ estimatedRevenue.toLocaleString() }}</div>
        </div>
      </article>
    </section>

    <!-- Charts -->
    <section class="chart-grid" aria-label="Charts">
      <div class="chart-card card">
        <header class="chart-card__header">
          <h3 class="chart-card__title">Distribusi Status Stok</h3>
        </header>
        <div class="chart-card__body">
          <Doughnut :data="stockStatusData" />
        </div>
      </div>

      <div class="chart-card card">
        <header class="chart-card__header">
          <h3 class="chart-card__title">Top 5 Paket Terlaris</h3>
        </header>
        <div class="chart-card__body">
          <Bar :data="topPackagesData" />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
/* --- script anda tidak diubah (hanya tetap seperti semula) --- */
import { computed } from 'vue';
import { useStockStore } from '../stores/stock';
import { useDOStore } from '../stores/do';
import { paketList } from '../data/dataBahanAjar';

// Components
import AnimatedHeroBackground from '../components/AnimatedHeroBackground.vue';
import { Doughnut, Bar } from 'vue-chartjs';
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale, ArcElement } from 'chart.js';

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale, ArcElement);

const stockStore = useStockStore();
const doStore = useDOStore();

const lowStockCount = computed(() => {
  return stockStore.stok.filter((item) => item.qty > 0 && item.qty < item.safety).length;
});

const estimatedRevenue = computed(() => {
  return Object.values(doStore.allDOs).reduce((total, order) => total + order.total, 0);
});

const stockStatusData = computed(() => {
  const statuses = { aman: 0, menipis: 0, kosong: 0 };
  stockStore.stok.forEach((item) => {
    if (item.qty === 0) statuses.kosong++;
    else if (item.qty < item.safety) statuses.menipis++;
    else statuses.aman++;
  });
  return {
    labels: ['Aman', 'Menipis', 'Kosong'],
    datasets: [
      {
        backgroundColor: ['#16A34A', '#F59E0B', '#EF4444'],
        data: [statuses.aman, statuses.menipis, statuses.kosong],
      },
    ],
  };
});

const topPackagesData = computed(() => {
  const packageCounts = {};
  Object.values(doStore.allDOs).forEach((order) => {
    packageCounts[order.paket] = (packageCounts[order.paket] || 0) + 1;
  });

  const sortedPackages = Object.entries(packageCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  const labels = sortedPackages.map(([paketKode]) => {
    const paket = paketList.find((p) => p.kode === paketKode);
    return paket ? paket.nama : paketKode;
  });
  const data = sortedPackages.map(([, count]) => count);

  return {
    labels,
    datasets: [
      {
        label: 'Jumlah Dipesan',
        backgroundColor: '#6C5CE7',
        data,
      },
    ],
  };
});
</script>
