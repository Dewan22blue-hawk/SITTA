import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import initialData from '../data/dataBahanAjar.json'

const STORAGE_KEY = 'sitta-stok-data'

export const useStockStore = defineStore('stock', () => {
  // --- State ---
  const stok = ref([])
  const isLoading = ref(false)

  const filters = ref({
    upbjj: '',
    kategori: '',
    stokMenipis: false,
    stokKosong: false,
  })

  const sort = ref({
    by: 'judul',
    order: 'asc',
  })
  
  // --- LocalStorage Persistence ---
  function loadFromStorage() {
    try {
      const savedData = localStorage.getItem(STORAGE_KEY)
      if (savedData) {
        stok.value = JSON.parse(savedData)
      } else {
        // Fallback to initial data if nothing in storage
        stok.value = initialData.stok.map(item => ({ ...item, id: item.kode })); // Add id to initial data
      }
    } catch (e) {
      console.error("Failed to load or parse stock data from localStorage, falling back to initial data.", e);
      localStorage.removeItem(STORAGE_KEY);
      stok.value = initialData.stok.map(item => ({ ...item, id: item.kode })); // Add id to initial data
    }
  }
  
  // Load initial data
  loadFromStorage()

  // Watch for changes and save to localStorage
  watch(stok, (newStok) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newStok))
  }, { deep: true })


  // --- Getters ---
  const upbjjList = computed(() => [...new Set(initialData.stok.map(item => item.upbjj))].sort())
  const kategoriList = computed(() => [...new Set(initialData.stok.map(item => item.kategori))].sort())

  const availableKategori = computed(() => {
    if (!filters.value.upbjj) return kategoriList.value;
    const kategoriInUpbjj = new Set(
      stok.value
        .filter(item => item.upbjj === filters.value.upbjj)
        .map(item => item.kategori)
    );
    return [...kategoriInUpbjj];
  })

  const filteredAndSortedItems = computed(() => {
    let result = [...stok.value];

    // Filtering
    if (filters.value.upbjj) {
      result = result.filter(item => item.upbjj === filters.value.upbjj);
    }
    if (filters.value.kategori) {
      result = result.filter(item => item.kategori === filters.value.kategori);
    }
    if (filters.value.stokMenipis || filters.value.stokKosong) {
      result = result.filter(item => {
        const isMenipis = filters.value.stokMenipis && item.qty < item.safety && item.qty > 0;
        const isKosong = filters.value.stokKosong && item.qty === 0;
        return isMenipis || isKosong;
      });
    }

    // Sorting
    result.sort((a, b) => {
      let valA = a[sort.value.by];
      let valB = b[sort.value.by];
      if (typeof valA === 'string') {
        valA = valA.toLowerCase();
        valB = valB.toLowerCase();
      }
      if (valA < valB) return sort.value.order === 'asc' ? -1 : 1;
      if (valA > valB) return sort.value.order === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  })

  // --- Actions ---
  function addStock(newItem) {
    stok.value.push({ ...newItem, id: newItem.kode });
  }

  function updateStock(updatedItem) {
    const index = stok.value.findIndex(s => s.kode === updatedItem.kode)
    if (index !== -1) {
      stok.value[index] = { ...updatedItem, id: updatedItem.kode };
    }
  }
  
  function deleteStock(kode) {
    stok.value = stok.value.filter(s => s.kode !== kode)
  }

  function applySort(field) {
    if (sort.value.by === field) {
      sort.value.order = sort.value.order === 'asc' ? 'desc' : 'asc';
    } else {
      sort.value.by = field;
      sort.value.order = 'asc';
    }
  }
  
  function resetFilters() {
    filters.value.upbjj = ''
    filters.value.kategori = ''
    filters.value.stokMenipis = false
    filters.value.stokKosong = false
  }




  function getStockByKode(kode) {
    return stok.value.find(s => s.kode === kode)
  }
  
  // ... (inside the return object)
  return { 
    stok, 
    isLoading,
    filters,
    sort,
    upbjjList,
    kategoriList,
    availableKategori,
    filteredAndSortedItems,
    addStock, 
    updateStock,
    deleteStock,
    getStockByKode,
    applySort,
    resetFilters
  }
})