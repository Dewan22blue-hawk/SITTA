import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import { load, save, KEYS } from '../utils/storage'

export const useDOStore = defineStore('do', () => {
  const allDOs = ref({})

  // Load initial data
  const saved = load(KEYS.DO, {})
  allDOs.value = saved || {}

  // Watch for changes and save to localStorage
  watch(allDOs, (val) => {
    save(KEYS.DO, val)
  }, { deep: true })

  function saveDO(newDO) {
    allDOs.value = { ...newDO }
  }
  
  // Actions
  function addDO (nomor, data) {
    // Replace the whole object to ensure reactivity triggers watchers
    allDOs.value = {
      ...allDOs.value,
      [nomor]: data
    };
  }

  return { allDOs, saveDO, addDO }
})