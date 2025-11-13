import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { load, save, KEYS } from '../utils/storage'
import { defaultStok } from '../data/dataBahanAjar'

export const useStockStore = defineStore('stock', () => {
  const stok = ref([])

  // Load initial data
  const saved = load(KEYS.STOK, null)
  if (saved && Array.isArray(saved)) {
    stok.value = saved
  } else {
    stok.value = defaultStok
    save(KEYS.STOK, stok.value)
  }

  // Watch for changes and save to localStorage
  watch(stok, (val) => {
    console.log('stok changed, saving to localStorage:', val);
    save(KEYS.STOK, val)
  }, { deep: true })

  const codes = computed(() => stok.value.map(s => s.kode))

  function addStock(newItem) {
    console.log('addStock called with:', newItem);
    stok.value.push(newItem)
  }

  function updateStock(updated) {
    const idx = stok.value.findIndex(s => s.kode === updated.kode)
    if (idx >= 0) {
      stok.value.splice(idx, 1, updated)
    }
  }

  function getStockByCode(kode) {
    return stok.value.find(s => s.kode === kode)
  }

  return { stok, codes, addStock, updateStock, getStockByCode }
})