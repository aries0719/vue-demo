<template>
  <div class="history">
    <div class="history-container">
      <h2>計算歷史記錄</h2>
      
      <div v-if="records.length === 0" class="empty-state">
        <div class="empty-icon">📊</div>
        <h3>尚無計算記錄</h3>
        <p>開始使用熱量計算機來建立您的第一筆記錄吧！</p>
        <router-link to="/calculator" class="btn btn-primary">
          開始計算
        </router-link>
      </div>
      
      <div v-else class="records-section">
        <div class="records-header">
          <h3>共 {{ records.length }} 筆記錄</h3>
          <button @click="clearAllRecords" class="clear-btn">
            清除所有記錄
          </button>
        </div>
        
        <div class="records-list">
          <div 
            v-for="record in sortedRecords" 
            :key="record.id"
            class="record-card"
          >
            <div class="record-header">
              <div class="record-date">
                <span class="date">{{ formatDate(record.date) }}</span>
                <span class="time">{{ formatTime(record.date) }}</span>
              </div>
              <button @click="deleteRecord(record.id)" class="delete-btn">
                🗑️
              </button>
            </div>
            
            <div class="record-info">
              <div class="info-grid">
                <div class="info-item">
                  <span class="label">年齡:</span>
                  <span class="value">{{ record.formData.age }} 歲</span>
                </div>
                <div class="info-item">
                  <span class="label">性別:</span>
                  <span class="value">{{ record.formData.gender === 'male' ? '男性' : '女性' }}</span>
                </div>
                <div class="info-item">
                  <span class="label">體重:</span>
                  <span class="value">{{ record.formData.weight }} kg</span>
                </div>
                <div class="info-item">
                  <span class="label">身高:</span>
                  <span class="value">{{ record.formData.height }} cm</span>
                </div>
              </div>
            </div>
            
            <div class="record-results">
              <div class="results-grid">
                <div class="result-item">
                  <div class="result-icon">🔥</div>
                  <div class="result-info">
                    <span class="result-label">BMR</span>
                    <span class="result-value">{{ record.results.bmr.toFixed(0) }} 卡</span>
                  </div>
                </div>
                <div class="result-item">
                  <div class="result-icon">⚡</div>
                  <div class="result-info">
                    <span class="result-label">TDEE</span>
                    <span class="result-value">{{ record.results.tdee.toFixed(0) }} 卡</span>
                  </div>
                </div>
                <div class="result-item">
                  <div class="result-icon">🎯</div>
                  <div class="result-info">
                    <span class="result-label">建議攝取</span>
                    <span class="result-value">{{ record.results.recommended.toFixed(0) }} 卡</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="record-goal">
              <span class="goal-label">目標:</span>
              <span class="goal-value">{{ getGoalLabel(record.formData.goal) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useCaloriesStore } from '@/stores/calories'

const caloriesStore = useCaloriesStore()

const records = computed(() => caloriesStore.records)

const sortedRecords = computed(() => {
  return [...records.value].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
})

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-TW', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

function formatTime(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleTimeString('zh-TW', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

function getGoalLabel(goal: string): string {
  const goalLabels = {
    lose: '減重',
    maintain: '維持體重',
    gain: '增重'
  }
  return goalLabels[goal as keyof typeof goalLabels] || goal
}

function deleteRecord(id: number) {
  if (confirm('確定要刪除這筆記錄嗎？')) {
    caloriesStore.deleteRecord(id)
  }
}

function clearAllRecords() {
  if (confirm('確定要清除所有記錄嗎？此操作無法復原。')) {
    caloriesStore.clearAllRecords()
  }
}
</script>

<style scoped>
.history {
  max-width: 1000px;
  margin: 0 auto;
}

.history-container h2 {
  color: white;
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 2rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.empty-state {
  text-align: center;
  background: rgba(255, 255, 255, 0.1);
  padding: 4rem 2rem;
  border-radius: 20px;
  backdrop-filter: blur(10px);
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.empty-state h3 {
  color: white;
  font-size: 1.8rem;
  margin-bottom: 1rem;
}

.empty-state p {
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.1rem;
  margin-bottom: 2rem;
}

.btn {
  padding: 1rem 2rem;
  border-radius: 50px;
  text-decoration: none;
  font-weight: bold;
  transition: all 0.3s ease;
  border: none;
  cursor: pointer;
  font-size: 1.1rem;
  display: inline-block;
}

.btn-primary {
  background: linear-gradient(45deg, #ff6b6b, #ee5a24);
  color: white;
  box-shadow: 0 4px 15px rgba(255, 107, 107, 0.4);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(255, 107, 107, 0.6);
}

.records-section {
  background: rgba(255, 255, 255, 0.1);
  padding: 2rem;
  border-radius: 20px;
  backdrop-filter: blur(10px);
}

.records-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid rgba(255, 255, 255, 0.3);
}

.records-header h3 {
  color: white;
  font-size: 1.5rem;
  margin: 0;
}

.clear-btn {
  background: rgba(255, 107, 107, 0.3);
  color: white;
  border: 2px solid #ff6b6b;
  padding: 0.5rem 1rem;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.9rem;
}

.clear-btn:hover {
  background: rgba(255, 107, 107, 0.5);
  transform: translateY(-1px);
}

.records-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.record-card {
  background: rgba(255, 255, 255, 0.1);
  padding: 1.5rem;
  border-radius: 15px;
  border: 2px solid rgba(255, 255, 255, 0.2);
  transition: transform 0.3s ease;
}

.record-card:hover {
  transform: translateY(-2px);
  border-color: rgba(255, 255, 255, 0.4);
}

.record-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}

.record-date {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.date {
  color: white;
  font-weight: bold;
  font-size: 1.1rem;
}

.time {
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
}

.delete-btn {
  background: none;
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 50%;
  transition: all 0.3s ease;
}

.delete-btn:hover {
  background: rgba(255, 107, 107, 0.3);
  transform: scale(1.1);
}

.record-info {
  margin-bottom: 1.5rem;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 8px;
}

.label {
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
}

.value {
  color: white;
  font-weight: bold;
}

.record-results {
  margin-bottom: 1rem;
}

.results-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 1rem;
}

.result-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.8rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
}

.result-icon {
  font-size: 1.5rem;
  flex-shrink: 0;
}

.result-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.result-label {
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.8rem;
}

.result-value {
  color: #ff6b6b;
  font-weight: bold;
  font-size: 1rem;
}

.record-goal {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.8rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
}

.goal-label {
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
}

.goal-value {
  color: white;
  font-weight: bold;
}

@media (max-width: 768px) {
  .history-container h2 {
    font-size: 2rem;
  }
  
  .records-header {
    flex-direction: column;
    gap: 1rem;
    align-items: stretch;
  }
  
  .clear-btn {
    align-self: flex-end;
  }
  
  .info-grid {
    grid-template-columns: 1fr;
  }
  
  .results-grid {
    grid-template-columns: 1fr;
  }
}
</style> 