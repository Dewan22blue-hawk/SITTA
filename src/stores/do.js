import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import initialData from '../data/dataBahanAjar.json'
import { useStockStore } from './stock'

const STORAGE_KEY = 'sitta-do-data'

// --- Data Normalization ---
// This function converts the complex data structure from the JSON file
// into a simple, flat array of objects that the application can easily use.
function normalizeInitialData(data) {
  const tracking = data.tracking.map(item => {
    const doNumber = Object.keys(item)[0];
    const details = item[doNumber];
    return {
      doNumber: doNumber,
      nim: details.nim,
      nama: details.nama,
      status: details.status,
      ekspedisi: details.ekspedisi,
      tanggalKirim: details.tanggalKirim,
      paket: details.paket,
      total: details.total,
      // Also normalize the history structure
      history: details.perjalanan.map(p => ({
        timestamp: new Date(p.waktu).toISOString(),
        status: p.keterangan,
      }))
    };
  });

  return {
    trackingList: tracking,
    paketList: data.paket,
  }
}


export const useDOStore = defineStore('do', () => {
  // --- State ---
  const trackingList = ref([])
  const paketList = ref([])
  const isLoading = ref(false)

  // --- LocalStorage Persistence ---
  function loadFromStorage() {
    try {
      const savedData = localStorage.getItem(STORAGE_KEY)
      if (savedData) {
        const parsed = JSON.parse(savedData)
        trackingList.value = parsed.trackingList || []
        paketList.value = parsed.paketList || []
      } else {
        // Fallback to initial data if nothing in storage
        const normalized = normalizeInitialData(initialData)
        trackingList.value = normalized.trackingList
        paketList.value = normalized.paketList
      }
    } catch (e) {
      console.error("Failed to load or parse DO data from localStorage, falling back to initial data.", e);
      localStorage.removeItem(STORAGE_KEY);
      const normalized = normalizeInitialData(initialData);
      trackingList.value = normalized.trackingList;
      paketList.value = normalized.paketList;
    }
  }
  
  // Load initial data
  loadFromStorage()

  // Watch for changes and save to localStorage
  watch([trackingList, paketList], (newData) => {
    const [newTracking, newPaket] = newData
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      trackingList: newTracking,
      paketList: newPaket,
    }))
  }, { deep: true })


  // --- Actions ---
  function addDO(orderData) {
    const newTrackingInfo = {
      doNumber: orderData.doNumber,
      nim: orderData.nim,
      nama: orderData.nama,
      ekspedisi: orderData.ekspedisi,
      tanggalKirim: orderData.tanggalKirim,
      paket: orderData.paket, // This is now the package CODE (string)
      total: orderData.total,
      status: "Pesanan Dibuat",
      history: [
        {
          timestamp: new Date().toISOString(),
          status: "Pesanan Dibuat"
        }
      ]
    }
    trackingList.value.push(newTrackingInfo)
  }
  
  function addTrackingStatus({ doNumber, status }) {
    const doItem = trackingList.value.find(t => t.doNumber === doNumber)
    if (doItem) {
      doItem.history.push(status)
      // Also update the main status
      doItem.status = status.status
    }
  }

  // --- Getters ---
  const getPaketDetails = computed(() => {
    const stockStore = useStockStore()
    if (!stockStore.stok || stockStore.stok.length === 0) return []
    
    return paketList.value.map(paket => {
      const itemDetails = paket.isi
        .map(itemKode => stockStore.stok.find(s => s.kode === itemKode))
        .filter(Boolean)
      return {
        ...paket,
        itemDetails
      }
    })
  })

  function findDO(query) {
    if (!query) return null
    const lowerQuery = query.toLowerCase()
    return trackingList.value.find(
      item => item.doNumber.toLowerCase() === lowerQuery || item.nim === lowerQuery
    ) || null
  }
  
  const newDoNumber = computed(() => {
    const year = new Date().getFullYear();
    const prefix = `DO${year}-`;

    const currentYearDos = trackingList.value.filter(t => t.doNumber.startsWith(prefix));

    const lastNum = currentYearDos.length > 0
      ? Math.max(...currentYearDos.map(t => {
          const numPart = t.doNumber.split('-')[1] || '0';
          return parseInt(numPart, 10);
        }))
      : 0;
      
    const sequence = String(lastNum + 1).padStart(4, '0');
    return `${prefix}${sequence}`;
  })

  return { 
    trackingList, 
    paketList,
    isLoading,
    addDO,
    addTrackingStatus,
    getPaketDetails,
    findDO,
    newDoNumber
  }
})