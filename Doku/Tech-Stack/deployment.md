# Deployment für Nuxt Websites

## 🚀 Deployment-Optionen

### 1. Statische Generierung (SSG)
**Ideal für:** Landing Pages, Blogs, kleine Websites

```bash
npm run generate
```

**Vorteile:**
- ✅ Sehr schnell (reine HTML/CSS/JS Dateien)
- ✅ Kostengünstig (kann auf jedem Webspace gehostet werden)
- ✅ Einfach zu hosten (GitHub Pages, Netlify, Vercel)

**Nachteile:**
- ❌ Keine serverseitige Logik
- ❌ Keine dynamischen Inhalte in Echtzeit

### 2. Server-Side Rendering (SSR)
**Ideal für:** Websites mit vielen dynamischen Inhalten

```bash
npm run build
npm start
```

**Vorteile:**
- ✅ Dynamische Inhalte möglich
- ✅ Bessere SEO-Unterstützung
- ✅ Vollständige Kontrolle über Server

**Nachteile:**
- ❌ Höherer Server-Aufwand
- ❌ Teurer als statisches Hosting

### 3. Edge Computing (wie in edge-computing.md)
**Ideal für:** Globale Reichweite, schnelle Ladezeiten

## 🌐 Beliebte Hosting-Plattformen

### Kostenloser/ billiger Start:
1. **Vercel** (kostenlos bis bestimmte Limits)
   - Automatisches Deployment bei Git-Push
   - Edge Functions verfügbar
   - Guter Support für Nuxt

2. **Netlify** (kostenlos bis bestimmte Limits)
   - Ähnlich wie Vercel
   - Gute Form-Funktionalitäten
   - A/B Testing integriert

3. **GitHub Pages** (kostenlos)
   - Nur für statische Seiten
   - Einfach mit GitHub zu integrieren

### Professionell:
1. **AWS Amplify**
2. **Google Cloud Run**
3. **DigitalOcean App Platform**

## ⚙️ Konfiguration für verschiedene Plattformen

### Vercel:
```json
// vercel.json
{
  "buildCommand": "npm run generate",
  "outputDirectory": ".output/public"
}
```

### Netlify:
```toml
# netlify.toml
[build]
  command = "npm run generate"
  publish = ".output/public"
```

### GitHub Pages:
```yaml
# .github/workflows/deploy.yml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run generate
      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./.output/public
```

## 🔄 Automatisches Deployment

### Bei jedem Git-Push:
1. **Verbinde GitHub mit Vercel/Netlify**
2. **Push zu main-Branch** → automatisches Deployment
3. **Pull Requests** → Preview-Deployments

### Branch-Strategie:
- `main` → Production
- `develop` → Staging
- Feature-Branches → Preview

## 📊 Performance-Messung nach Deployment

### Tools:
- **Google PageSpeed Insights**: Ladezeit und SEO
- **GTmetrix**: Detailed performance analysis
- **WebPageTest**: Umfassende Tests
- **Lighthouse**: Integriert in Chrome DevTools

### Wichtige Metriken:
- **First Contentful Paint (FCP)**
- **Largest Contentful Paint (LCP)**
- **Cumulative Layout Shift (CLS)**
- **First Input Delay (FID)**

## 🛡️ Sicherheits-Checkliste

### Vor dem Deployment:
- ✅ HTTPS erzwungen
- ✅ Security Headers gesetzt
- ✅ Environment Variables geschützt
- ✅ API-Raten begrenzt
- ✅ CORS richtig konfiguriert

### Nach dem Deployment:
- ✅ SSL-Zertifikat gültig
- ✅ Fehler-Monitoring aktiviert
- ✅ Backup-Strategie vorhanden
- ✅ Monitoring für Uptime

## 💰 Kosten-Nutzen-Analyse

### Für JU Strickmode empfohlen:
1. **Startphase**: Vercel oder Netlify (kostenlos)
2. **Erweiterung**: Edge Computing für bessere Performance
3. **Backup**: Regelmäßige Backups der Datenbank/Dateien

---
*Stand: Dezember 2024*