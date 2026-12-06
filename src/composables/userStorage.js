import { ref, watch } from 'vue'

export function userStorage(key, defaultVal) {
  let storedValue = localStorage.getItem(key)
  let valueRef = ref(storedValue)

  if (valueRef.value === null) {
    valueRef = ref(defaultVal)
  }

  function write() {
    if (valueRef.value === null || valueRef.value === undefined || valueRef.value === '') {
      localStorage.removeItem(key)
      return
    }
    localStorage.setItem(key, JSON.stringify(valueRef.value))
  }
  watch(valueRef, () => write(), { immediate: true })

  return valueRef
}
