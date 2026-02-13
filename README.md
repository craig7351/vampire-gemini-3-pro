# 獵魔倖存者 (Demon Hunter Survivors)

這是一個致敬《吸血鬼倖存者 (Vampire Survivors)》的 Roguelite 網頁遊戲專案。玩家需要在無盡的怪物潮中生存，透過自動攻擊、收集經驗、升級武器與技能來強化自己。

## 🎮 遊戲特色

- **自動戰鬥**: 角色自動攻擊最近的敵人，玩家只需專注於走位。
- **Roguelite 成長**: 每次升級隨機獲得 3 個強化選項，每局遊戲體驗皆不同。
- **多樣武器**: 包含鞭子、魔杖、飛斧、聖經等多種經典武器。
- **海量敵人**: 運用空間分割技術 (Quadtree) 實現流暢的百怪同屏。

## 🛠️ 技術棧

- **語言**: JavaScript (ES6+)
- **渲染**: HTML5 Canvas API
- **建置工具**: Vite
- **架構**: Component-Entity-System (CES) 簡易實作

## 🚀 快速開始

### 前置需求
- Node.js (建議 v16+)
- npm 或 yarn

### 安裝依賴
```bash
npm install
```

### 啟動開發伺服器
```bash
npm run dev
```

開啟瀏覽器訪問 `http://localhost:5173` 即可開始遊戲。

## 📝 開發計畫

請參閱 [SPEC.md](./spec.md) 查看詳細遊戲規格，或 [task.md](./task.md) 查看開發進度。

## 📄 授權

MIT License
