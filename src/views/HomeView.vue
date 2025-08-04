<template>
  <div class="home">
    <div class="hero-section">
      <div class="hero-content">
        <h2>歡迎使用熱量計算機</h2>
        <p>科學計算您的每日熱量需求，幫助您達到健康目標</p>
        <div class="hero-buttons">
          <router-link to="/calculator" class="btn btn-primary">
            開始計算
          </router-link>
          <router-link to="/history" class="btn btn-secondary">
            查看歷史
          </router-link>
        </div>
      </div>
    </div>

    <div class="features-section">
      <h3>功能特色</h3>
      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon">📊</div>
          <h4>精確計算</h4>
          <p>使用最新的 BMR 和 TDEE 公式，提供準確的熱量建議</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🎯</div>
          <h4>目標導向</h4>
          <p>根據您的減重、增重或維持目標，提供個性化建議</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">📱</div>
          <h4>響應式設計</h4>
          <p>在任何設備上都能完美使用，隨時隨地計算熱量</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">💾</div>
          <h4>歷史記錄</h4>
          <p>保存您的計算記錄，追蹤健康進度</p>
        </div>
      </div>
    </div>

    <div class="info-section">
      <h3>關於熱量計算</h3>
      <div class="info-content">
        <p>
          熱量計算機使用基礎代謝率（BMR）和總每日能量消耗（TDEE）來計算您的熱量需求。
          BMR 是身體在完全休息狀態下消耗的熱量，而 TDEE 則考慮了您的活動水平。
        </p>
        <p>
          根據您的目標（減重、增重或維持體重），我們會調整建議的熱量攝取量，
          幫助您安全有效地達到健康目標。
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// 首頁元件
</script>

<style scoped>
.home {
  max-width: 1000px;
  margin: 0 auto;
}

.hero-section {
  text-align: center;
  padding: 3rem 1rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  margin-bottom: 3rem;
  backdrop-filter: blur(10px);
}

.hero-content h2 {
  color: white;
  font-size: 2.5rem;
  margin-bottom: 1rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.hero-content p {
  color: white;
  font-size: 1.2rem;
  margin-bottom: 2rem;
  opacity: 0.9;
}

.hero-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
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

.btn-secondary {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.3);
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
}

.features-section {
  margin-bottom: 3rem;
}

.features-section h3 {
  color: white;
  text-align: center;
  font-size: 2rem;
  margin-bottom: 2rem;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.feature-card {
  background: rgba(255, 255, 255, 0.1);
  padding: 2rem;
  border-radius: 15px;
  text-align: center;
  backdrop-filter: blur(10px);
  transition: transform 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.feature-card h4 {
  color: white;
  font-size: 1.3rem;
  margin-bottom: 1rem;
}

.feature-card p {
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.6;
}

.info-section {
  background: rgba(255, 255, 255, 0.1);
  padding: 2rem;
  border-radius: 15px;
  backdrop-filter: blur(10px);
}

.info-section h3 {
  color: white;
  font-size: 1.8rem;
  margin-bottom: 1.5rem;
  text-align: center;
}

.info-content p {
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.8;
  margin-bottom: 1rem;
  text-align: justify;
}

@media (max-width: 768px) {
  .hero-content h2 {
    font-size: 2rem;
  }
  
  .hero-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .btn {
    width: 100%;
    max-width: 300px;
  }
  
  .features-grid {
    grid-template-columns: 1fr;
  }
}
</style> 