# 獵魔倖存者 (Demon Hunter Survivors) - 開發驗證

已完成 **MVP (Minimum Viable Product)** 開發，包含核心戰鬥、成長系統與敵人波次。

## 已實作功能 (Features Implemented)

### 1. 核心機制
- **Input System**: 支援 WASD / 方向鍵移動。
- **Camera**: 鏡頭平滑跟隨玩家。
- **Quadtree Collision**: 使用四元樹優化碰撞檢測。

### 2. 戰鬥系統
- **Whip (皮鞭)**: 週期性向左右橫掃，造成範圍傷害。
- **Magic Wand (魔杖)**: 自動射擊最近的敵人，支援穿透與數值升級。
- **Floating Numbers**: 傷害跳字特效。

### 3. 成長系統
- **Gem Pickup**: 敵人死亡掉落經驗寶石，支援磁鐵吸取效果。
- **HUD**: 顯示等級、經驗條、擊殺數、生存時間、HP。
- **Level Up**: 升級時遊戲暫停，顯示 (模擬的) 升級卡片選單。

### 4. 敵人與波次
- **Wave Manager**: 隨時間推進的波次管理 (蝙蝠 -> 骷髏 -> 殭屍)。
- **Object Pooling (Mock)**: 基礎的實體管理 (尚未完全實作 Pool，依賴 JS GC)。

### 5. 遊戲狀態
- **Game Over**: 死亡檢測與重啟機制。
- **Pause**: 升級時自動暫停。

## 如何執行 (How to Run)

1. 開啟終端機進入專案目錄：
   ```bash
   cd f:/0_CODE/Vampire
   ```
2. 安裝相依套件：
   ```bash
   npm install
   ```
3. 啟動開發伺服器：
   ```bash
   npm run dev
   ```
4. 開啟瀏覽器訪問顯示的網址 (通常是 `http://localhost:5173`)。

## 下一步 (Next Steps)
- 實作真正的 Object Pool 以優化效能。
- 完善 Level Up 選單的實際升級邏輯 (目前僅為 UI 演示)。
- 新增更多武器與被動道具。
- 新增音效與音樂。
