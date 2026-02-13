# 獵魔倖存者 (Demon Hunter Survivors) - 詳細遊戲規格書 (Detailed SPEC)

## 1. 遊戲概述 (Game Overview)
**類型**: Roguelite 動作生存遊戲 (清版射擊 / Action Survival)
**核心循環**: 
1. **生存**: 躲避大量敵人並自動攻擊。
2. **成長**: 收集經驗寶石 -> 升級 -> 選擇強化 (3選1)。
3. **挑戰**: 隨著時間推進，敵人數量與強度指數級上升，最終面對 BOSS 或死神。
**目標**: 存活 10 分鐘 (MVP 版本)，或直到死亡。

## 2. 數值與機制詳解 (Mechanics & Stats)

### 2.1 玩家基礎數值 (Base Player Stats)
| 屬性 | 基礎值 | 說明 |
| :--- | :--- | :--- |
| **HP (生命)** | 100 | 歸零死亡。 |
| **Move Speed** | 100% | 基礎移動速度 (約 150px/sec)。 |
| **Might (威力)** | 100% | 所有傷害的乘數。 |
| **Area (範圍)** | 100% | 武器攻擊範圍/大小乘數。 |
| **Speed (投射物速度)** | 100% | 子彈飛行速度。 |
| **Duration (持續)** | 100% | 武器效果持續時間 (如聖經、法陣)。 |
| **Cooldown (冷卻)** | 100% | 武器發射間隔時間 (數值越低越快)。 |
| **Magnet (磁鐵)** | 30px | 吸取經驗寶石的半徑。 |
| **Luck (幸運)** | 100% | 影響暴擊率、掉落率 (MVP 可能暫不實裝)。 |

### 2.2 控制 (Controls)
- **鍵盤**: WASD 或 ↑↓←→ 移動。
- **觸控 (Mobile)**: 虛擬搖桿 (Virtual Joystick) 跟隨手指位置。
- **自動攻擊**: 玩家無法控制攻擊方向或時機，全自動。

### 2.3 經驗值與升級 (XP & Leveling)
- **經驗寶石 (Gems)**:
  - 藍色: 1 XP (普通掉落)
  - 綠色: 10 XP (中型怪掉落)
  - 紅色: 100 XP (菁英怪掉落)
- **升級曲線**:
  - Lv 1 -> 2: 5 XP
  - Lv 2 -> 3: 10 XP
  - 之後每級需求增加約 10-20%。

## 3. 武器系統 (Weapon System)
最多同時持有 **3種** 武器 (MVP)。每種武器最高 **8級**。

| 武器名稱 | 攻擊模式 | 優先目標 | Lv1 數值 (參考) | 升級效果 |
| :--- | :--- | :--- | :--- | :--- |
| **皮鞭 (Whip)** | 橫向掃擊，有延遲，可穿透 | 水平前方 | Dmg: 10, CD: 1.5s, Area: 100x50 | 增加傷害、範圍、減少CD |
| **魔杖 (Magic Wand)** | 發射魔法彈，單體 | 最近敵人 | Dmg: 15, CD: 1.0s, Speed: 300 | 增加彈數 (+1 Projectile), 傷害 |
| **飛斧 (Axe)** | 拋物線投擲 (無視障礙)，範圍傷害 | 上方隨機 | Dmg: 20, CD: 1.5s, Area: 30 | 增加彈數 (扇形擴散), 穿透 |
| **聖經 (King Bible)** | 圍繞玩家旋轉，擊退敵人 | 自身圓周 | Dmg: 5, Dur: 3s, CD: 3s | 增加持續時間、範圍、旋轉速度 |
| **火球 (Fire Wand)** | 直線發射，高傷 | 隨機敵人 | Dmg: 30, CD: 1.2s, Speed: 200 | 增加傷害、穿透力 |

## 4. 被動道具 (Passive Items)
最多同時持有 **3種** 被動道具 (MVP)。最高 **5級**。

| 道具名稱 | 效果 (每級) | 對應強化屬性 |
| :--- | :--- | :--- |
| **波菜 (Spinach)** | 傷害 +10% | Might |
| **空虛之心 (Hollow Heart)** | 最大生命 +20% | Max HP |
| **燭台 (Candelabrador)** | 攻擊範圍 +10% | Area |
| **護腕 (Bracer)** | 投射物速度 +10% | Speed |
| **魔法書 (Empty Tome)** | 冷卻時間 -8% | Cooldown |
| **吸引器 (Attractorb)** | 拾取範圍 +30% | Magnet |

## 5. 敵人與波次設計 (Enemies & Waves)
總時長: 10分鐘 (600秒)。

### 5.1 敵人圖鑑
1.  **蝙蝠 (Bat)**: 弱，快速，成群出現。 HP: 5, Dmg: 2.
2.  **骷髏 (Skeleton)**: 普通，速度中等。 HP: 10, Dmg: 5.
3.  **幽靈 (Ghost)**: 穿牆，抗擊退，移動慢。 HP: 20, Dmg: 5.
4.  **殭屍 (Zombie)**: 血厚，移動慢。 HP: 30, Dmg: 8.
5.  **巨型螳螂 (Boss 1)**: 3分鐘出現，受擊變紅。 HP: 3000, Dmg: 20.
6.  **死神 (Reaper)**: 10分鐘出現，秒殺玩家。 HP: 無限, Dmg: 9999.

### 5.2 波次腳本 (Wave Script)
- **0-1 min**: 蝙蝠 (少量)。
- **1-3 min**: 蝙蝠 + 骷髏 (數量增加)。
- **3 min**: **BOSS - 巨型螳螂** (擊敗掉落寶箱: 隨機獲得1-3個物品/升級)。
- **3-5 min**: 骷髏 + 殭屍 (數量大量增加，包圍圈)。
- **5-8 min**: 幽靈 + 蝙蝠群 (快速衝撞)。
- **8-10 min**: 混合兵種潮水 (Horde)。
- **10 min**: 遊戲通關 (或死神降臨)。

## 6. 技術架構細節 (Technical Architecture)

### 6.1 核心類別設計 (Classes)
- `Game`: 主控類，管理 Loop, State (Playing/Paused/GameOver), Systems。
- `Entity`: 基礎類 (x, y, sprite)。
- `Player (extends Entity)`: 處理輸入、屬性管裡。
- `Enemy (extends Entity)`: 處理簡易尋路 (向玩家座標移動)。
- `Weapon (Base Class)`: 
  - `ProjectileWeapon`: 產生 Bullet 物件。
  - `MeleeWeapon`: 產生 Hitbox 物件。
- `Bullet / Hitbox`: 處理移動與持續時間。
- `Pickup`: 掉落物 (寶石、寶箱、補血)。
- `DamageSystem`: 處理判定 (Quadtree 查詢 -> 矩形/圓形重疊 -> 扣血 -> 顯示跳字)。

### 6.2 優化策略 (Optimization)
1.  **Object Pooling**: 
    - 預先建立 1000 個 `Enemy` 物件。
    - 預先建立 500 個 `Bullet` 物件。
    - 預先建立 500 個 `DamageText` 物件。
    - 停用的物件設為 `active = false`，不進行運算與渲染。
2.  **Quadtree (四元樹)**:
    - 每個 Frame 重建 Quadtree (因為所有單位都在動)。
    - 只檢測「玩家視窗周圍」與「武器攻擊範圍內」的物體。
3.  **Sprite Batching (簡易版)**:
    - 盡量共用同一個 Canvas Context 設定 (如 font, fillStyle) 減少狀態切換。

## 7. UI 介面流程 (UI Flow)
1.  **Title Screen**: 
    - [開始遊戲] 按鈕
2.  **HUD (遊戲中)**:
    - 上方: 經驗條 (填滿時暫停並彈出升級選單)
    - 左上: HP 條
    - 右上: 擊殺數, 時間 (MM:SS)
3.  **Level Up Screen (模態視窗)**:
    - 標題: "Level Up!"
    - 內容: 3 張卡片 (隨機 武器/被動)，顯示名稱、圖示、描述 (Lv1 -> Lv2)。
    - 互動: 點擊卡片 -> 關閉視窗 -> 恢復遊戲。
4.  **Game Over Screen**:
    - 標題: "Game Over"
    - 統計: 存活時間、總擊殺、達到等級。
    - 按鈕: [重新開始]

