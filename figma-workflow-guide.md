# 🎨 Figma ワークフロー完全ガイド
## 株式会社旅助 Webサイト → Figma 連携システム

このガイドでは、現在のWebサイトをFigmaで編集可能にするための完全なワークフローを提供します。

---

## 📋 目次

1. [セットアップ手順](#1-セットアップ手順)
2. [デザインシステムのインポート](#2-デザインシステムのインポート)  
3. [コンポーネントライブラリ作成](#3-コンポーネントライブラリ作成)
4. [ページテンプレート構築](#4-ページテンプレート構築)
5. [編集→実装ワークフロー](#5-編集実装ワークフロー)

---

## 1. セットアップ手順

### ステップ1: Figma プロジェクト初期化

```
1. 新しいFigmaファイルを作成
   名前: "株式会社旅助 - Design System & Website"

2. ページ構成を作成:
   📄 Design System (デザインシステム)
   📄 Components (コンポーネントライブラリ)  
   📄 Desktop Templates (デスクトップテンプレート)
   📄 Mobile Templates (モバイルテンプレート)
   📄 Prototypes (プロトタイプ)
```

### ステップ2: Design Tokens 設定

`figma-design-system.json`を参照して以下をセットアップ：

#### カラーパレット
```
🎨 Primary Colors:
   • primary-50: #e8f2ff
   • primary-500: #2c5aa0 (メインブランドカラー)
   • primary-700: #152954

🔴 Secondary Colors: 
   • secondary-500: #e8443a (CTA・アクセント)
   • secondary-700: #b91c1c

🟡 Accent Colors:
   • accent-500: #ffa500 (ハイライト)
   • accent-700: #b45309

⚫ Neutral Colors:
   • neutral-50: #f8f9fa (背景)
   • neutral-500: #7f8c8d (テキスト補助)
   • neutral-700: #2c3e50 (メインテキスト)
```

#### タイポグラフィシステム
```
📝 Font Family:
Primary: "Hiragino Kaku Gothic ProN"
Fallback: "Yu Gothic, YuGothic, Meiryo, sans-serif"

📏 Font Sizes:
   • Heading 1: 60px (hero)
   • Heading 2: 48px (セクションタイトル)  
   • Heading 3: 36px (カードタイトル)
   • Body Large: 20px (サブタイトル)
   • Body: 16px (本文)
   • Caption: 14px (補助テキスト)

🏋️ Font Weights:
   • Regular: 400
   • Medium: 500  
   • SemiBold: 600
   • Bold: 700
   • ExtraBold: 800
```

---

## 2. デザインシステムのインポート

### Figma Tokens Plugin を使用

1. **プラグインインストール**
   ```
   Figma → Plugins → Browse all plugins → "Figma Tokens"
   ```

2. **トークンファイルインポート**
   ```json
   // figma-design-system.json の内容をコピー
   Figma Tokens Plugin → Import → JSON選択
   ```

3. **Auto Layout & Grid システム**
   ```
   デスクトップ Grid: 12カラム、24px gap、max-width: 1400px
   タブレット Grid: 8カラム、20px gap、max-width: 768px  
   モバイル Grid: 4カラム、16px gap、max-width: 100%
   ```

---

## 3. コンポーネントライブラリ作成

### 基本コンポーネント

#### 3.1 Header Component
```
🔧 Component Specs:
   • Size: 1400px × 140px
   • Background: rgba(255,255,255,0.95) + blur(20px)
   • Shadow: 0 4px 20px rgba(0,0,0,0.1)

📊 Variants:
   ✅ Default State (通常状態)
   ✅ Scrolled State (スクロール時)
   ✅ Mobile State (モバイル)

🎛️ Properties:
   • Alert Text (String): "重要なお知らせテキスト"
   • Logo Text (String): "株式会社旅助"  
   • Show Mobile Menu (Boolean): true/false
```

**Figma実装手順:**
1. Rectangle作成 (1400×140px)
2. Background効果: rgba(255,255,255,0.95)
3. Effect追加: Drop Shadow (0,4,20,rgba(0,0,0,0.1))
4. Component化: Create Component
5. Variant追加: Add Variant

#### 3.2 Hero Component
```
🔧 Component Specs:
   • Size: 1400px × 90vh (min 800px)
   • Background: Gradient + Image overlay
   • Content: Auto Layout (vertical)

📊 Variants:
   ✅ Default (標準版)
   ✅ Event Focus (イベント特化版)
   ✅ Mobile (モバイル版)

🎛️ Properties:
   • Title (String): "心に刻まれる特別な旅体験を"
   • Subtitle (String): "大分県別府市を拠点とする..."  
   • CTA Primary (String): "今すぐ相談する"
   • CTA Secondary (String): "特別ツアーを見る"
   • Background Image (String): URL
```

#### 3.3 Tour Card Component
```
🔧 Component Specs:
   • Size: 400px × 600px (min-height)
   • Border Radius: 12px
   • Shadow: 0 8px 30px rgba(0,0,0,0.1)

📊 Variants:
   ✅ Featured (注目ツアー)
   ✅ Standard (通常ツアー)
   ✅ Compact (コンパクト版)

🎛️ Properties:
   • Tour Image (String): 画像URL
   • Badge Text (String): "人気No.1"
   • Title (String): "ハウステンボス花火大会バスツアー"
   • Description (String): "九州最大級の花火大会に..."
   • Feature List (String): "特徴1,特徴2,特徴3"
```

---

## 4. ページテンプレート構築

### Desktop Template (1400px)

#### レイアウト構造:
```
┌─────────────────────────────────┐
│ Header Alert Bar                │
├─────────────────────────────────┤  
│ Navigation Header               │
├─────────────────────────────────┤
│ Hero Section                    │
│ (90vh height)                   │
├─────────────────────────────────┤
│ Credibility Section             │
│ (4-column grid)                 │
├─────────────────────────────────┤  
│ Specialized Tours Section       │
│ (3-column grid)                 │
├─────────────────────────────────┤
│ Competitive Advantage           │
│ (2-column grid)                 │  
├─────────────────────────────────┤
│ Brand Differentiation           │
│ (3-column grid)                 │
├─────────────────────────────────┤
│ Contact Section                 │
│ (2-column grid)                 │
├─────────────────────────────────┤
│ Footer                          │
│ (4-column grid)                 │
└─────────────────────────────────┘
```

### Mobile Template (375px)

#### レスポンシブレイアウト:
```
┌─────────────┐
│ Header      │
├─────────────┤
│ Hero        │
│ (70vh)      │
├─────────────┤
│ Credibility │
│ (1-col)     │
├─────────────┤
│ Tours       │
│ (1-col)     │
├─────────────┤
│ Advantage   │
│ (1-col)     │
├─────────────┤
│ Contact     │
│ (1-col)     │
├─────────────┤
│ Footer      │
└─────────────┘
```

---

## 5. 編集→実装ワークフロー

### Phase 1: Figmaでの編集

1. **コンテンツ編集**
   ```
   Components → Text Properties 変更
   例: Hero Title "心に刻まれる特別な旅体験を" → "新しいタイトル"
   ```

2. **デザイン調整**
   ```
   Colors → Primary Color変更
   Typography → Font Size調整  
   Layout → Spacing微調整
   ```

3. **新しいセクション追加**
   ```
   Existing Components組み合わせ
   または New Component作成
   ```

### Phase 2: 開発への反映

#### 方法A: CSS Variables 更新
```css
/* 色の変更例 */
:root {
  --primary-color: #新しい色;  /* Figmaで変更した色 */
  --secondary-color: #新しい色;
}
```

#### 方法B: Component-Based 更新
```html
<!-- テキスト変更例 -->
<h1 class="hero-title">
  新しいFigmaで設定したタイトル
</h1>
```

#### 方法C: Auto Export (推奨)
Figma Plugin開発により自動化:
```javascript
// Figma Plugin (概念)
figma.exportCSS({
  components: ['Header', 'Hero', 'TourCard'],
  format: 'css-variables'
});
```

---

## 🔄 継続的デザイン・開発サイクル

### デザイナーワークフロー:
```
1. Figma でデザイン変更
   ↓
2. Component Properties更新  
   ↓
3. Developer Handoff (開発者への引き継ぎ)
   ↓
4. CSS/HTML更新
   ↓  
5. 本番環境反映
```

### 開発者ワークフロー:
```
1. Figmaデザイン確認
   ↓
2. Design Tokens抽出
   ↓
3. CSS Variables更新
   ↓
4. Component HTML調整
   ↓
5. テスト・デプロイ
```

---

## 🛠️ 実装支援ツール

### 推奨 Figma Plugins:
```
🔧 Figma Tokens - デザインシステム管理
🔧 Figma to HTML/CSS - コード生成
🔧 Auto Layout - レスポンシブ対応
🔧 Figma Inspector - CSS抽出
🔧 Component Inspector - Properties確認
```

### VS Code Extensions:
```
🔧 Figma for VS Code - デザイン確認
🔧 CSS Variables Autocomplete - 変数補完
🔧 Live Server - リアルタイムプレビュー
```

---

## ✅ チェックリスト

### Figmaセットアップ完了確認:
- [ ] デザインシステムページ作成
- [ ] カラーパレット設定完了  
- [ ] タイポグラフィシステム構築
- [ ] 基本コンポーネント作成 (Header, Hero, Cards)
- [ ] レスポンシブテンプレート構築
- [ ] プロトタイプ動作確認

### 開発連携確認:
- [ ] CSS Variables抽出完了
- [ ] Component HTML対応確認
- [ ] レスポンシブブレークポイント一致
- [ ] デザイントークン同期確認

このワークフローにより、Figmaでのデザイン編集が実際のWebサイトに効率的に反映される体制が整います。