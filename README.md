# 🔥 熱量計算機 (Calories Calculator)

一個現代化的熱量計算機應用程式，使用 Vue 3 + TypeScript + Vite 建構。

## ✨ 功能特色

- **精確計算**: 使用 Mifflin-St Jeor 公式計算基礎代謝率 (BMR)
- **活動水平**: 考慮不同活動水平的總每日能量消耗 (TDEE)
- **目標導向**: 根據減重、增重或維持目標提供個性化建議
- **營養素分配**: 自動計算蛋白質、碳水化合物和脂肪的建議攝取量
- **歷史記錄**: 儲存和查看過往的計算記錄
- **響應式設計**: 完美支援桌面和行動裝置
- **現代化 UI**: 美觀的漸層背景和毛玻璃效果

## 🚀 快速開始

### 前置需求

- Node.js 18+ 
- npm 或 yarn

### 安裝依賴

```bash
npm install
```

### 開發模式

```bash
npm run dev
```

### 建置生產版本

```bash
npm run build
```

### 預覽生產版本

```bash
npm run preview
```

## 📁 專案結構

```
calories-calc/
├── src/
│   ├── assets/          # 靜態資源
│   ├── components/      # Vue 元件
│   ├── router/          # 路由配置
│   ├── stores/          # Pinia 狀態管理
│   ├── views/           # 頁面元件
│   ├── App.vue          # 主應用程式元件
│   └── main.ts          # 應用程式入口
├── public/              # 公開資源
├── index.html           # HTML 模板
├── package.json         # 專案配置
├── vite.config.ts       # Vite 配置
└── tsconfig.json        # TypeScript 配置
```

## 🎯 使用說明

1. **首頁**: 查看應用程式介紹和功能特色
2. **計算機**: 輸入個人資訊進行熱量計算
3. **歷史記錄**: 查看和管理過往的計算記錄

### 計算公式

- **BMR (基礎代謝率)**: 使用 Mifflin-St Jeor 公式
- **TDEE (總每日能量消耗)**: BMR × 活動係數
- **建議攝取量**: TDEE + 目標調整值

### 活動係數

- 久坐不動: 1.2
- 輕度活動: 1.375
- 中度活動: 1.55
- 高度活動: 1.725
- 極度活動: 1.9

### 目標調整

- 減重: -500 卡路里/天
- 維持體重: 0 卡路里/天
- 增重: +500 卡路里/天

## 🛠️ 技術棧

- **前端框架**: Vue 3
- **語言**: TypeScript
- **建置工具**: Vite
- **狀態管理**: Pinia
- **路由**: Vue Router
- **樣式**: CSS3 (漸層、毛玻璃效果)
- **儲存**: LocalStorage

## 📱 響應式設計

應用程式完全響應式，支援：
- 桌面電腦 (1200px+)
- 平板電腦 (768px - 1199px)
- 手機 (320px - 767px)

## 🔧 開發指令

```bash
# 程式碼檢查
npm run lint

# 格式化程式碼
npm run format

# 類型檢查
npm run type-check
```

## 📄 授權

MIT License

## 🤝 貢獻

歡迎提交 Issue 和 Pull Request！

---

**健康生活，從精確計算開始！** 🎯 