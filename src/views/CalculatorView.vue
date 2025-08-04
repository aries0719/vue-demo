<template>
  <div class="calculator">
    <div class="calculator-container">
      <h2>熱量計算機</h2>
      
      <form @submit.prevent="calculateCalories" class="calculator-form">
        <div class="form-section">
          <h3>基本資訊</h3>
          <div class="form-grid">
            <div class="form-group">
              <label for="age">年齡</label>
              <input 
                type="number" 
                id="age" 
                v-model="formData.age" 
                required 
                min="1" 
                max="120"
                placeholder="請輸入年齡"
              >
            </div>
            
            <div class="form-group">
              <label for="gender">性別</label>
              <select id="gender" v-model="formData.gender" required>
                <option value="">請選擇性別</option>
                <option value="male">男性</option>
                <option value="female">女性</option>
              </select>
            </div>
            
            <div class="form-group">
              <label for="weight">體重 (kg)</label>
              <input 
                type="number" 
                id="weight" 
                v-model="formData.weight" 
                required 
                min="20" 
                max="300"
                step="0.1"
                placeholder="請輸入體重"
              >
            </div>
            
            <div class="form-group">
              <label for="height">身高 (cm)</label>
              <input 
                type="number" 
                id="height" 
                v-model="formData.height" 
                required 
                min="100" 
                max="250"
                placeholder="請輸入身高"
              >
            </div>
          </div>
        </div>

        <div class="form-section">
          <h3>活動水平</h3>
          <div class="activity-options">
            <div 
              v-for="activity in activityLevels" 
              :key="activity.value"
              class="activity-option"
              :class="{ active: formData.activityLevel === activity.value }"
              @click="formData.activityLevel = activity.value"
            >
              <div class="activity-icon">{{ activity.icon }}</div>
              <div class="activity-info">
                <h4>{{ activity.label }}</h4>
                <p>{{ activity.description }}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="form-section">
          <h3>目標</h3>
          <div class="goal-options">
            <div 
              v-for="goal in goals" 
              :key="goal.value"
              class="goal-option"
              :class="{ active: formData.goal === goal.value }"
              @click="formData.goal = goal.value"
            >
              <div class="goal-icon">{{ goal.icon }}</div>
              <div class="goal-info">
                <h4>{{ goal.label }}</h4>
                <p>{{ goal.description }}</p>
              </div>
            </div>
          </div>
        </div>

        <button type="submit" class="calculate-btn">
          計算熱量需求
        </button>
      </form>

      <div v-if="results" class="results-section">
        <h3>計算結果</h3>
        <div class="results-grid">
          <div class="result-card">
            <div class="result-icon">🔥</div>
            <h4>基礎代謝率 (BMR)</h4>
            <p class="result-value">{{ results.bmr.toFixed(0) }} 卡路里/天</p>
            <p class="result-description">身體在完全休息狀態下消耗的熱量</p>
          </div>
          
          <div class="result-card">
            <div class="result-icon">⚡</div>
            <h4>總每日能量消耗 (TDEE)</h4>
            <p class="result-value">{{ results.tdee.toFixed(0) }} 卡路里/天</p>
            <p class="result-description">考慮活動水平後的每日總熱量需求</p>
          </div>
          
          <div class="result-card">
            <div class="result-icon">🎯</div>
            <h4>建議熱量攝取</h4>
            <p class="result-value">{{ results.recommended.toFixed(0) }} 卡路里/天</p>
            <p class="result-description">根據您的目標調整的建議熱量</p>
          </div>
        </div>
        
        <div class="macros-section">
          <h4>營養素分配建議</h4>
          <div class="macros-grid">
            <div class="macro-item">
              <span class="macro-label">蛋白質</span>
              <span class="macro-value">{{ results.macros.protein }}g</span>
            </div>
            <div class="macro-item">
              <span class="macro-label">碳水化合物</span>
              <span class="macro-value">{{ results.macros.carbs }}g</span>
            </div>
            <div class="macro-item">
              <span class="macro-label">脂肪</span>
              <span class="macro-value">{{ results.macros.fat }}g</span>
            </div>
          </div>
        </div>
        
        <button @click="saveResults" class="save-btn">
          儲存結果
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useCaloriesStore } from '@/stores/calories'

const caloriesStore = useCaloriesStore()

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

const formData = reactive<FormData>({
  age: null,
  gender: '',
  weight: null,
  height: null,
  activityLevel: '',
  goal: ''
})

const results = ref<Results | null>(null)

const activityLevels = [
  {
    value: 'sedentary',
    label: '久坐不動',
    description: '幾乎不運動，辦公室工作',
    icon: '🪑'
  },
  {
    value: 'light',
    label: '輕度活動',
    description: '每週運動 1-3 次',
    icon: '🚶'
  },
  {
    value: 'moderate',
    label: '中度活動',
    description: '每週運動 3-5 次',
    icon: '🏃'
  },
  {
    value: 'active',
    label: '高度活動',
    description: '每週運動 6-7 次',
    icon: '🏋️'
  },
  {
    value: 'very_active',
    label: '極度活動',
    description: '每天運動或體力勞動',
    icon: '🔥'
  }
]

const goals = [
  {
    value: 'lose',
    label: '減重',
    description: '每週減重 0.5-1 公斤',
    icon: '📉'
  },
  {
    value: 'maintain',
    label: '維持體重',
    description: '保持當前體重',
    icon: '⚖️'
  },
  {
    value: 'gain',
    label: '增重',
    description: '每週增重 0.5-1 公斤',
    icon: '📈'
  }
]

const activityMultipliers = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9
}

const goalAdjustments = {
  lose: -500,
  maintain: 0,
  gain: 500
}

function calculateBMR(weight: number, height: number, age: number, gender: string): number {
  // 使用 Mifflin-St Jeor 公式
  if (gender === 'male') {
    return 10 * weight + 6.25 * height - 5 * age + 5
  } else {
    return 10 * weight + 6.25 * height - 5 * age - 161
  }
}

function calculateCalories() {
  if (!formData.age || !formData.weight || !formData.height || !formData.gender || !formData.activityLevel || !formData.goal) {
    alert('請填寫所有必要資訊')
    return
  }

  const bmr = calculateBMR(formData.weight, formData.height, formData.age, formData.gender)
  const tdee = bmr * activityMultipliers[formData.activityLevel as keyof typeof activityMultipliers]
  const recommended = tdee + goalAdjustments[formData.goal as keyof typeof goalAdjustments]

  // 計算營養素分配 (蛋白質 25%, 碳水化合物 45%, 脂肪 30%)
  const protein = (recommended * 0.25) / 4 // 1g 蛋白質 = 4 卡路里
  const carbs = (recommended * 0.45) / 4   // 1g 碳水化合物 = 4 卡路里
  const fat = (recommended * 0.30) / 9     // 1g 脂肪 = 9 卡路里

  results.value = {
    bmr,
    tdee,
    recommended,
    macros: {
      protein: Math.round(protein),
      carbs: Math.round(carbs),
      fat: Math.round(fat)
    }
  }
}

function saveResults() {
  if (results.value) {
    const record = {
      id: Date.now(),
      date: new Date().toISOString(),
      formData: { ...formData },
      results: { ...results.value }
    }
    caloriesStore.addRecord(record)
    alert('結果已儲存！')
  }
}
</script>

<style scoped>
.calculator {
  max-width: 800px;
  margin: 0 auto;
}

.calculator-container h2 {
  color: white;
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 2rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.calculator-form {
  background: rgba(255, 255, 255, 0.1);
  padding: 2rem;
  border-radius: 20px;
  backdrop-filter: blur(10px);
  margin-bottom: 2rem;
}

.form-section {
  margin-bottom: 2rem;
}

.form-section h3 {
  color: white;
  font-size: 1.5rem;
  margin-bottom: 1rem;
  border-bottom: 2px solid rgba(255, 255, 255, 0.3);
  padding-bottom: 0.5rem;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  color: white;
  margin-bottom: 0.5rem;
  font-weight: bold;
}

.form-group input,
.form-group select {
  padding: 0.8rem;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.form-group input:focus,
.form-group select:focus {
  outline: none;
  border-color: #ff6b6b;
  background: rgba(255, 255, 255, 0.2);
}

.form-group input::placeholder {
  color: rgba(255, 255, 255, 0.6);
}

.activity-options,
.goal-options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}

.activity-option,
.goal-option {
  background: rgba(255, 255, 255, 0.1);
  padding: 1.5rem;
  border-radius: 15px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.activity-option:hover,
.goal-option:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}

.activity-option.active,
.goal-option.active {
  background: rgba(255, 107, 107, 0.3);
  border-color: #ff6b6b;
}

.activity-option,
.goal-option {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.activity-icon,
.goal-icon {
  font-size: 2rem;
  flex-shrink: 0;
}

.activity-info h4,
.goal-info h4 {
  color: white;
  margin: 0 0 0.5rem 0;
  font-size: 1.1rem;
}

.activity-info p,
.goal-info p {
  color: rgba(255, 255, 255, 0.8);
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.4;
}

.calculate-btn {
  width: 100%;
  padding: 1.2rem;
  background: linear-gradient(45deg, #ff6b6b, #ee5a24);
  color: white;
  border: none;
  border-radius: 15px;
  font-size: 1.2rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 1rem;
}

.calculate-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(255, 107, 107, 0.6);
}

.results-section {
  background: rgba(255, 255, 255, 0.1);
  padding: 2rem;
  border-radius: 20px;
  backdrop-filter: blur(10px);
}

.results-section h3 {
  color: white;
  text-align: center;
  font-size: 2rem;
  margin-bottom: 2rem;
}

.results-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.result-card {
  background: rgba(255, 255, 255, 0.1);
  padding: 1.5rem;
  border-radius: 15px;
  text-align: center;
  border: 2px solid rgba(255, 255, 255, 0.2);
}

.result-icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.result-card h4 {
  color: white;
  margin: 0 0 1rem 0;
  font-size: 1.1rem;
}

.result-value {
  color: #ff6b6b;
  font-size: 1.8rem;
  font-weight: bold;
  margin: 0 0 0.5rem 0;
}

.result-description {
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
  line-height: 1.4;
  margin: 0;
}

.macros-section {
  background: rgba(255, 255, 255, 0.1);
  padding: 1.5rem;
  border-radius: 15px;
  margin-bottom: 1.5rem;
}

.macros-section h4 {
  color: white;
  text-align: center;
  margin: 0 0 1rem 0;
  font-size: 1.3rem;
}

.macros-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.macro-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.8rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
}

.macro-label {
  color: white;
  font-weight: bold;
}

.macro-value {
  color: #ff6b6b;
  font-weight: bold;
  font-size: 1.1rem;
}

.save-btn {
  width: 100%;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 15px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
}

.save-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
}

@media (max-width: 768px) {
  .calculator-container h2 {
    font-size: 2rem;
  }
  
  .form-grid {
    grid-template-columns: 1fr;
  }
  
  .activity-options,
  .goal-options {
    grid-template-columns: 1fr;
  }
  
  .results-grid {
    grid-template-columns: 1fr;
  }
  
  .macros-grid {
    grid-template-columns: 1fr;
  }
}
</style> 