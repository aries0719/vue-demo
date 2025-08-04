import { defineStore } from 'pinia'
import { ref } from 'vue'

interface FormData {
  age: number | null
  gender: string
  weight: number | null
  height: number | null
  activityLevel: string
  goal: string
}

interface Results {
  bmr: number
  tdee: number
  recommended: number
  macros: {
    protein: number
    carbs: number
    fat: number
  }
}

interface Record {
  id: number
  date: string
  formData: FormData
  results: Results
}

export const useCaloriesStore = defineStore('calories', () => {
  const records = ref<Record[]>([])

  // 從 localStorage 載入記錄
  function loadRecords() {
    const savedRecords = localStorage.getItem('calories-records')
    if (savedRecords) {
      records.value = JSON.parse(savedRecords)
    }
  }

  // 儲存記錄到 localStorage
  function saveRecords() {
    localStorage.setItem('calories-records', JSON.stringify(records.value))
  }

  // 新增記錄
  function addRecord(record: Record) {
    records.value.push(record)
    saveRecords()
  }

  // 刪除記錄
  function deleteRecord(id: number) {
    records.value = records.value.filter(record => record.id !== id)
    saveRecords()
  }

  // 清除所有記錄
  function clearAllRecords() {
    records.value = []
    saveRecords()
  }

  // 初始化時載入記錄
  loadRecords()

  return {
    records,
    addRecord,
    deleteRecord,
    clearAllRecords
  }
}) 