# 獵魔倖存者 (Vampire Survivors Clone) 開發任務列表

- [x] **規劃階段 (Planning)**
  - [x] 建立詳細遊戲規格書 (SPEC) <!-- id: 0 -->
  - [x] 確認技術棧與架構設計 (Vite + Canvas + Vanilla JS) <!-- id: 1 -->

- [x] **基礎建設 (Infrastructure)**
  - [x] 專案初始化 (HTML/CSS/JS 結構, .gitignore, README) <!-- id: 2 -->
  - [x] 實現遊戲主迴圈 (Game Loop) <!-- id: 3 -->
  - [x] 建立 Canvas 渲染系統 <!-- id: 4 -->
  - [x] 建立輸入控制系統 (鍵盤/觸控) <!-- id: 5 -->

- [x] **核心機制 (Core Mechanics)**
  - [x] 玩家移動與邊界限制 <!-- id: 6 -->
  - [x] 敵人生成系統 (波次管理) <!-- id: 7 -->
  - [x] 敵人追蹤 AI (簡單路徑追蹤) <!-- id: 8 -->
  - [x] 碰撞檢測系統 (空間分割優化) <!-- id: 9 -->
  - [x] 傷害數值判定與血量系統 <!-- id: 10 -->

- [x] **戰鬥系統 (Combat System)**
  - [x] 武器系統架構 (Weapon Base Class) <!-- id: 11 -->
  - [x] 實作基礎武器: 鞭子 (近戰橫掃) <!-- id: 12 -->
  - [x] 實作投射武器: 魔杖 (最近敵人) <!-- id: 13 -->
  - [ ] 實作範圍武器: 聖經 (環繞護盾) <!-- id: 14 -->

- [x] **成長系統 (Progression)**
  - [x] 經驗值寶石掉落與收集 <!-- id: 15 -->
  - [x] 升級機制與隨機升級選項 UI <!-- id: 16 -->
  - [x] 數值成長 (冷卻縮減、傷害提升等) <!-- id: 17 -->

- [x] **UI 與 視覺效果 (UI & Polish)**
  - [x] HUD (血條、經驗條、計時器) <!-- id: 18 -->
  - [x] 傷害數字跳字效果 (Floating Text) <!-- id: 19 -->
  - [ ] 簡單粒子效果 (死亡、升級) <!-- id: 20 -->
  - [x] 遊戲結束與重試畫面 <!-- id: 21 -->

- [/] **優化與發布 (Optimization & Release)**
  - [/] 效能優化 (Object Pooling for projectiles/enemies) <!-- id: 22 -->
  - [x] README 文檔撰寫 <!-- id: 23 -->
