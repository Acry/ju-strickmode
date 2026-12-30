# Performance-Optimierung für Nuxt Websites

## ⚡ Warum Performance wichtig ist

### Auswirkung auf:
- **SEO**: Google bestraft langsame Websites
- **Nutzererfahrung**: Schnelle Seiten = bessere Conversions
- **Absprünge**: 53% der mobilen Nutzer springen nach 3 Sekunden ab
- **Konversion**: Jede Sekunde Ladezeit kostet ~7% Konversionen

## 📊 Core Web Vitals (Google-Metriken)

### Wichtige Metriken:
1. **LCP (Largest Contentful Paint)**: < 2.5 Sekunden
   - Wann wird der größte Inhalt geladen?

2. **FID (First Input Delay)**: < 100 Millisekunden
   - Wie schnell reagiert die Seite auf Interaktionen?

3. **CLS (Cumulative Layout Shift)**: < 0.1
   - Wie stabil ist das Layout beim Laden?

## 🚀 Optimierungstechniken für Nuxt

### 1. Bild-Optimierung
```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  image: {
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      xxl: 1536,
    },
    formats: ['webp', 'avif'],
    provider: 'netlify', // oder 'vercel', 'cloudflare'
  }
})
```

**Best Practices:**
- ✅ WebP/AVIF statt JPEG/PNG
- ✅ Responsive images mit srcset
- ✅ Lazy Loading für Bilder unterhalb des Viewports
- ✅ Width/Height Attribute setzen (CLS vermeiden)

### 2. Code-Splitting
```typescript
// Automatisch durch Nuxt
// Manuell für große Komponenten:
const HeavyComponent = defineAsyncComponent(() => import('./HeavyComponent.vue'))
```

### 3. Caching-Strategien
```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  nitro: {
    routeRules: {
      '/api/**': { swr: 3600 }, // 1 Stunde Cache
      '/products/**': { swr: 300 }, // 5 Minuten Cache
    }
  }
})
```

### 4. Font-Optimierung
```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  googleFonts: {
    families: {
      'Lato': [400, 700],
      'Merriweather': [400]
    },
    display: 'swap', // Verhindert FOIT (Flash of Invisible Text)
    preload: true,
  }
})
```

### 5. Critical CSS Inlining
```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  experimental: {
    inlineSSRStyles: true
  }
})
```

## 🔍 Performance-Messung

### Tools:
1. **Google Lighthouse** (in Chrome DevTools)
   - F12 → Lighthouse → Analyze page load

2. **WebPageTest.org**
   - Umfassende Analysen aus verschiedenen Regionen

3. **GTmetrix**
   - Detailed performance reports

4. **Chrome DevTools Network-Tab**
   - Analyse einzelner Ressourcen

### Was messen?
- **First Contentful Paint (FCP)**
- **Largest Contentful Paint (LCP)**
- **Time to Interactive (TTI)**
- **Total Blocking Time (TBT)**
- **Speed Index**

## 📱 Mobile Performance

### Spezielle Optimierungen:
1. **Responsive Images**: Verschiedene Größen für verschiedene Geräte
2. **Touch-friendly**: Größere Buttons, mehr Abstände
3. **Reduced Motion**: `prefers-reduced-motion` respektieren
4. **Offline-fähig**: Service Worker für PWA

### Testen auf:
- Langsamen 3G/4G-Verbindungen
- Älteren Android-Geräten
- Verschiedenen Browsern (Chrome, Safari, Firefox)

## 🛠️ Nuxt-spezifische Optimierungen

### 1. Static Generation (SSG)
```bash
npm run generate
```
- Erzeugt statische HTML-Dateien
- Schnellste Ladezeiten
- Ideal für Landing Pages

### 2. Hybrid Rendering
```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  routeRules: {
    '/': { static: true },        // Statisch generiert
    '/products/**': { ssr: true }, // SSR für dynamische Inhalte
    '/api/**': { cache: { maxAge: 3600 } } // API-Caching
  }
})
```

### 3. Bundle-Size reduzieren
```bash
npm install -D rollup-plugin-visualizer
```

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  build: {
    transpile: ['your-large-dependency']
  },
  vite: {
    plugins: [visualizer()]
  }
})
```

## 📈 Monitoring nach dem Launch

### Continuously überwachen:
1. **Google Search Console**: Core Web Vitals Report
2. **Uptime-Monitoring**: UptimeRobot, Pingdom
3. **Error-Tracking**: Sentry, LogRocket
4. **Analytics**: Google Analytics, Plausible

### Regelmäßige Checks:
- Wöchentlich: Lighthouse-Tests
- Monatlich: Comprehensive performance audit
- Quarterly: Full optimization review

## 💡 Quick Wins für JU Strickmode

1. **Bilder optimiert** mit @nuxt/image
2. **Fonts preloaded** und `font-display: swap`
3. **Critical CSS** inline
4. **Lazy Loading** für nicht-kritische Ressourcen
5. **HTTP/2 Push** für wichtige Ressourcen
6. **CDN** für statische Assets

---
*Stand: Dezember 2024*