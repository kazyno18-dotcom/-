// 🔄 Figma ↔ Web 同期システム
// 株式会社旅助 WebサイトとFigmaデザインの双方向同期

/**
 * Figma Plugin Code (figma-plugin.ts)
 * Figmaで変更されたデザインをWeb用CSSに自動変換
 */

// Figma Plugin Main Function
async function main() {
  console.log('🎨 旅助 Design Sync Plugin 開始');
  
  // 現在のページから全コンポーネントを取得
  const components = figma.currentPage.findAll(node => node.type === 'COMPONENT');
  const exportData = {
    timestamp: new Date().toISOString(),
    components: [],
    designTokens: {},
    cssVariables: {}
  };
  
  // デザイントークンを抽出
  exportData.designTokens = extractDesignTokens();
  
  // 各コンポーネントの仕様を抽出
  for (const component of components) {
    const componentData = await extractComponentSpecs(component);
    exportData.components.push(componentData);
  }
  
  // CSS Variables生成
  exportData.cssVariables = generateCSSVariables(exportData.designTokens);
  
  // Web開発者向けファイル出力
  figma.showUI(__html__, { width: 400, height: 600 });
  figma.ui.postMessage({ 
    type: 'export-complete',
    data: exportData 
  });
}

/**
 * デザイントークン抽出関数
 */
function extractDesignTokens() {
  const tokens = {
    colors: {},
    typography: {},
    spacing: {},
    effects: {}
  };
  
  // カラーパレット抽出
  const localPaintStyles = figma.getLocalPaintStyles();
  localPaintStyles.forEach(style => {
    if (style.paints.length > 0) {
      const paint = style.paints[0];
      if (paint.type === 'SOLID') {
        tokens.colors[style.name] = rgbToHex(paint.color);
      }
    }
  });
  
  // タイポグラフィ抽出
  const localTextStyles = figma.getLocalTextStyles();
  localTextStyles.forEach(style => {
    tokens.typography[style.name] = {
      fontFamily: style.fontName.family,
      fontSize: style.fontSize,
      fontWeight: style.fontName.style,
      lineHeight: style.lineHeight,
      letterSpacing: style.letterSpacing
    };
  });
  
  // エフェクト抽出
  const localEffectStyles = figma.getLocalEffectStyles();
  localEffectStyles.forEach(style => {
    tokens.effects[style.name] = style.effects.map(effect => ({
      type: effect.type,
      radius: effect.radius,
      color: effect.color,
      offset: effect.offset,
      spread: effect.spread
    }));
  });
  
  return tokens;
}

/**
 * コンポーネント仕様抽出関数
 */
async function extractComponentSpecs(component) {
  const spec = {
    name: component.name,
    id: component.id,
    width: component.width,
    height: component.height,
    constraints: {
      horizontal: component.constraints.horizontal,
      vertical: component.constraints.vertical
    },
    fills: [],
    effects: [],
    children: []
  };
  
  // Fill情報抽出
  if (component.fills && component.fills.length > 0) {
    spec.fills = component.fills.map(fill => ({
      type: fill.type,
      color: fill.type === 'SOLID' ? rgbToHex(fill.color) : null,
      opacity: fill.opacity
    }));
  }
  
  // Effect情報抽出
  if (component.effects && component.effects.length > 0) {
    spec.effects = component.effects.map(effect => ({
      type: effect.type,
      radius: effect.radius,
      offset: effect.offset,
      color: rgbToHex(effect.color),
      spread: effect.spread
    }));
  }
  
  // 子要素の情報を再帰的に抽出
  if (component.children && component.children.length > 0) {
    for (const child of component.children) {
      spec.children.push(await extractNodeSpecs(child));
    }
  }
  
  return spec;
}

/**
 * ノード仕様抽出（再帰用）
 */
async function extractNodeSpecs(node) {
  const nodeSpec = {
    name: node.name,
    type: node.type,
    x: node.x,
    y: node.y,
    width: node.width,
    height: node.height
  };
  
  // テキストノードの場合
  if (node.type === 'TEXT') {
    nodeSpec.characters = node.characters;
    nodeSpec.fontSize = node.fontSize;
    nodeSpec.fontName = node.fontName;
    nodeSpec.fills = node.fills.map(fill => 
      fill.type === 'SOLID' ? rgbToHex(fill.color) : null
    );
  }
  
  // フレーム・グループの場合は子要素も処理
  if (node.children && node.children.length > 0) {
    nodeSpec.children = [];
    for (const child of node.children) {
      nodeSpec.children.push(await extractNodeSpecs(child));
    }
  }
  
  return nodeSpec;
}

/**
 * CSS Variables生成関数
 */
function generateCSSVariables(tokens) {
  let css = ':root {\n';
  
  // カラー変数生成
  Object.entries(tokens.colors).forEach(([name, color]) => {
    const variableName = `--color-${name.toLowerCase().replace(/\s+/g, '-')}`;
    css += `  ${variableName}: ${color};\n`;
  });
  
  // タイポグラフィ変数生成
  Object.entries(tokens.typography).forEach(([name, props]) => {
    const baseName = name.toLowerCase().replace(/\s+/g, '-');
    css += `  --font-size-${baseName}: ${props.fontSize}px;\n`;
    css += `  --font-weight-${baseName}: ${props.fontWeight};\n`;
    if (props.lineHeight && typeof props.lineHeight === 'number') {
      css += `  --line-height-${baseName}: ${props.lineHeight};\n`;
    }
  });
  
  css += '}\n';
  return css;
}

/**
 * RGB→HEX変換ユーティリティ
 */
function rgbToHex(rgb) {
  const r = Math.round(rgb.r * 255);
  const g = Math.round(rgb.g * 255);
  const b = Math.round(rgb.b * 255);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

/**
 * Web Side: Figmaからの更新を受け取る処理
 */
class FigmaWebSync {
  constructor(websiteUrl = 'https://8000-i7w6gnhjmrae9rfsrpd6s-6532622b.e2b.dev') {
    this.websiteUrl = websiteUrl;
    this.components = new Map();
    this.init();
  }
  
  init() {
    console.log('🔄 Figma Web Sync 初期化');
    this.loadCurrentComponents();
    this.setupUpdateListener();
  }
  
  /**
   * 現在のWebサイトコンポーネントを読み込み
   */
  loadCurrentComponents() {
    // Header Component
    this.components.set('Header', {
      selector: 'header',
      properties: ['background', 'height', 'box-shadow'],
      currentValues: this.getComputedStyles('header')
    });
    
    // Hero Component  
    this.components.set('Hero', {
      selector: '.hero',
      properties: ['background', 'min-height', 'padding'],
      currentValues: this.getComputedStyles('.hero')
    });
    
    // Tour Card Component
    this.components.set('TourCard', {
      selector: '.tour-card',
      properties: ['width', 'height', 'border-radius', 'box-shadow'],
      currentValues: this.getComputedStyles('.tour-card')
    });
    
    console.log('📦 Components loaded:', Array.from(this.components.keys()));
  }
  
  /**
   * 要素のComputedStyleを取得
   */
  getComputedStyles(selector) {
    const element = document.querySelector(selector);
    if (!element) return {};
    
    const styles = window.getComputedStyle(element);
    return {
      width: styles.width,
      height: styles.height,
      background: styles.background,
      borderRadius: styles.borderRadius,
      boxShadow: styles.boxShadow,
      padding: styles.padding,
      margin: styles.margin
    };
  }
  
  /**
   * Figmaからの更新データを処理
   */
  applyFigmaUpdates(figmaData) {
    console.log('🎨 Figma更新データを適用中...', figmaData);
    
    // CSS Variables更新
    if (figmaData.cssVariables) {
      this.updateCSSVariables(figmaData.cssVariables);
    }
    
    // 個別コンポーネント更新
    if (figmaData.components) {
      figmaData.components.forEach(component => {
        this.updateComponent(component);
      });
    }
    
    // 変更を保存
    this.saveChanges(figmaData);
  }
  
  /**
   * CSS Variables更新
   */
  updateCSSVariables(cssVars) {
    // 新しいstyle要素を作成
    const styleElement = document.createElement('style');
    styleElement.id = 'figma-sync-vars';
    styleElement.textContent = cssVars;
    
    // 既存のfigma-syncスタイルを削除
    const existing = document.getElementById('figma-sync-vars');
    if (existing) {
      existing.remove();
    }
    
    // 新しいスタイルを追加
    document.head.appendChild(styleElement);
    
    console.log('✅ CSS Variables 更新完了');
  }
  
  /**
   * 個別コンポーネント更新
   */
  updateComponent(figmaComponent) {
    const webComponent = this.components.get(figmaComponent.name);
    if (!webComponent) return;
    
    const elements = document.querySelectorAll(webComponent.selector);
    elements.forEach(element => {
      // サイズ更新
      if (figmaComponent.width) {
        element.style.setProperty('--component-width', `${figmaComponent.width}px`);
      }
      if (figmaComponent.height) {
        element.style.setProperty('--component-height', `${figmaComponent.height}px`);
      }
      
      // 背景色更新
      if (figmaComponent.fills && figmaComponent.fills.length > 0) {
        const fill = figmaComponent.fills[0];
        if (fill.color) {
          element.style.setProperty('--component-background', fill.color);
        }
      }
      
      // エフェクト更新（影など）
      if (figmaComponent.effects && figmaComponent.effects.length > 0) {
        const shadow = figmaComponent.effects.find(e => e.type === 'DROP_SHADOW');
        if (shadow) {
          const shadowValue = `${shadow.offset.x}px ${shadow.offset.y}px ${shadow.radius}px ${shadow.color}`;
          element.style.setProperty('--component-shadow', shadowValue);
        }
      }
    });
    
    console.log(`✅ Component "${figmaComponent.name}" 更新完了`);
  }
  
  /**
   * 変更をファイルシステムに保存
   */
  async saveChanges(figmaData) {
    // 実際のプロジェクトでは、バックエンドAPIを通じて
    // ファイルシステムのCSS/HTMLファイルを更新
    
    const updateData = {
      timestamp: new Date().toISOString(),
      source: 'figma',
      changes: figmaData
    };
    
    // Local Storage に一時保存（開発用）
    localStorage.setItem('figma-sync-changes', JSON.stringify(updateData));
    
    // 本番環境では以下のようなAPI呼び出しを行う
    /*
    try {
      const response = await fetch('/api/sync/figma-updates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updateData)
      });
      
      if (response.ok) {
        console.log('💾 Changes saved to filesystem');
      }
    } catch (error) {
      console.error('❌ Save failed:', error);
    }
    */
  }
  
  /**
   * Figmaからの更新通知をリッスン
   */
  setupUpdateListener() {
    // WebSocket接続（実際のプロジェクトで実装）
    // または定期的なポーリングで Figma API をチェック
    
    // デモ用：手動更新トリガー
    window.addEventListener('figma-update', (event) => {
      this.applyFigmaUpdates(event.detail);
    });
    
    console.log('👂 Figma update listener 設定完了');
  }
}

/**
 * 使用例とテスト
 */
if (typeof window !== 'undefined') {
  // Webサイト側での初期化
  const sync = new FigmaWebSync();
  
  // Figmaからの更新をシミュレート（テスト用）
  window.testFigmaSync = function(mockData = null) {
    const testData = mockData || {
      timestamp: new Date().toISOString(),
      components: [
        {
          name: 'Header',
          width: 1400,
          height: 150, // 変更: 140px → 150px
          fills: [{ type: 'SOLID', color: '#ffffff', opacity: 0.98 }],
          effects: [{ 
            type: 'DROP_SHADOW',
            offset: { x: 0, y: 4 },
            radius: 25, // 変更: 20px → 25px
            color: 'rgba(0,0,0,0.15)' // 変更: 0.1 → 0.15
          }]
        }
      ],
      cssVariables: `
        :root {
          --color-primary-500: #1e40af; /* 変更: より濃い青 */
          --color-secondary-500: #dc2626; /* 変更: より濃い赤 */
        }
      `
    };
    
    // カスタムイベントで更新をトリガー
    window.dispatchEvent(new CustomEvent('figma-update', { 
      detail: testData 
    }));
    
    console.log('🧪 Figma sync test triggered');
  };
  
  // グローバルに公開（デベロッパーツール用）
  window.FigmaWebSync = sync;
  
  console.log('🚀 Figma Web Sync ready! Test with: window.testFigmaSync()');
}

// Figma Plugin側で使用する場合
if (typeof figma !== 'undefined') {
  main();
}

/**
 * 📖 使用ガイド
 * 
 * 1. Figma Plugin として使用:
 *    - このコードをFigma Plugin としてパッケージ化
 *    - Figmaでコンポーネント編集後、プラグイン実行
 *    - 自動的にCSS変数とコンポーネント仕様が抽出される
 * 
 * 2. Webサイト側での使用:
 *    - FigmaWebSync クラスをWebサイトに統合
 *    - Figmaからの更新データを受信して自動適用
 * 
 * 3. テスト:
 *    - ブラウザのコンソールで window.testFigmaSync() を実行
 *    - Figmaからの更新をシミュレートできる
 * 
 * 4. 本番運用:
 *    - Figma Webhook + バックエンドAPIで完全自動化
 *    - ファイルシステムへの直接書き込み機能追加
 */