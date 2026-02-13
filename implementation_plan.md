# 實作計畫 (Implementation Plan) - 獵魔倖存者

## 目標 (Goal)
建立一個基於 HTML5 Canvas 的 Roguelite 生存遊戲，實現核心迴圈：戰鬥、升級、生存。

## 使用者審閱 (User Review Required)
> [!IMPORTANT]
> 本計畫將使用 **Vite** 作為開發伺服器與打包工具，並使用 **Vanilla JavaScript** (不依賴額外遊戲引擎) 以符合 SPEC 的技術要求。請確認這是否符合您的環境需求 (需安裝 Node.js)。

## 擬定變更 (Proposed Changes)

### 專案架構 (Project Structure)
將建立以下檔案結構：
- `index.html`: 遊戲入口與 Canvas 容器。
- `vite.config.js`: Vite 設定 (如果需要特殊配置)。
- `src/`: 原始碼目錄。
  - `main.js`: 程式進入點。
  - `style.css`: 全域樣式。
  - `core/`: 核心系統 (GameLoop, Input, Renderer).
  - `entities/`: 遊戲實體 (Player, Enemy, Weapon).
  - `systems/`: 遊戲系統 (Collision, Damage, WaveManager).
  - `ui/`: 介面管理 (HUD, Menus).
  - `utils/`: 工具函式 (Math, ObjectPool).

### 詳細步驟 (Detailed Steps)

#### Phase 1: 基礎建設 (Infrastructure)
1.  **專案初始化**: 建立 `package.json`, 安裝 `vite`。
2.  **HTML/CSS**: 建立 Canvas 與基本 UI 層。
3.  **Core Loop**: 實作 `Game` 類別與 `requestAnimationFrame` 迴圈。

#### Phase 2: 核心機制 (Core Mechanics)
1.  **Player**: 實作玩家移動與邊界限制。
2.  **Renderer**: 實作 `Camera` 跟隨玩家。
3.  **Enemy**: 實作基本怪物與簡易追蹤 AI。
4.  **Collision**: 實作 `Quadtree` 與碰撞檢測。

#### Phase 3: 戰鬥與成長 (Combat & Progression)
1.  **Weapon System**: 實作武器基類與 `Whip` (鞭子)。
2.  **Damage**: 實作傷害判定與跳字特效。
3.  **Level Up**: 實作經驗值掉落與升級選單。
4.  **Wave Manager**: 實作波次生成邏輯。

#### Phase 4: UI 與 優化 (UI & Polish)
1.  **HUD**: 顯示血條、經驗、時間。
2.  **Optimization**: 實作物件池 (Object Pool)。

## 驗證計畫 (Verification Plan)

### 自動化測試 (Automated Tests)
- 無 (本專案主要依賴手動測試遊戲機制)。

### 手動驗證 (Manual Verification)
1.  **啟動測試**: 執行 `npm run dev`，確認瀏覽器能開啟並顯示 Canvas。
2.  **移動測試**: 使用 WASD 確認角色能移動且不超出邊界。
3.  **戰鬥測試**: 確認武器能自動攻擊敵人，且敵人受傷消失。
4.  **升級測試**: 殺死敵人 -> 撿取寶石 -> 經驗條滿 -> 暫停並顯示升級選單。
5.  **效能測試**: 確認在 100+ 敵人同屏時 FPS 保持穩定 (目標 60fps)。
