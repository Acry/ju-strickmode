# Testing für Nuxt Websites

## 🧪 Warum Testing wichtig ist

### Vorteile:
- **Frühzeitige Fehlererkennung**: Bugs werden vor dem Deployment gefunden
- **Qualitätssicherung**: Änderungen brechen nicht bestehende Funktionalität
- **Vertrauen in Code**: Refactoring wird sicherer
- **Dokumentation**: Tests zeigen, wie der Code verwendet wird

## 📋 Test-Pyramide für Nuxt

### 1. Unit-Tests (schnell, viele)
```bash
npm install -D vitest @vue/test-utils
```

**Beispiel:**
```typescript
// tests/components/Button.test.ts
import { mount } from '@vue/test-utils'
import Button from '~/components/Button.vue'

describe('Button', () => {
  it('renders correctly', () => {
    const wrapper = mount(Button, {
      props: { label: 'Klick mich' }
    })
    expect(wrapper.text()).toContain('Klick mich')
  })
})
```

### 2. Integration-Tests (mittlere Geschwindigkeit)
Testen das Zusammenspiel von Komponenten:

```typescript
// tests/integration/Navigation.test.ts
import { mount } from '@vue/test-utils'
import Navigation from '~/components/Navigation.vue'

describe('Navigation', () => {
  it('navigates to correct pages', async () => {
    const wrapper = mount(Navigation)
    await wrapper.find('[data-testid="about-link"]').trigger('click')
    expect(wrapper.vm.currentRoute).toBe('/about')
  })
})
```

### 3. E2E-Tests (langsam, wenige)
Testen die gesamte Anwendung wie ein echter Nutzer:

```bash
npm install -D @playwright/test
```

**Beispiel:**
```typescript
// tests/e2e/homepage.spec.ts
import { test, expect } from '@playwright/test'

test('homepage loads correctly', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('h1')).toContainText('JU Strickmode')
})
```

## ⚙️ Konfiguration in nuxt.config.ts

```typescript
export default defineNuxtConfig({
  // Für Test-Dateien
  build: {
    transpile: ['vitest']
  }
})
```

## 📊 Empfohlene Test-Strategie für JU Strickmode

### Was testen?
1. **Komponenten**: Header, Footer, Navbar
2. **Seiten**: LandingPage, About
3. **Navigation**: Links funktionieren korrekt
4. **Formulare**: Validierung und Submit
5. **Responsive Design**: Auf verschiedenen Bildschirmgrößen

### Test-Tools:
- **Vitest**: Für Unit- und Integration-Tests
- **Playwright**: Für E2E-Tests
- **Cypress**: Alternative zu Playwright (einfacher zu lernen)

## 🚀 CI/CD Integration

```yaml
# .github/workflows/test.yml
name: Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run test:unit
      - run: npm run test:e2e
```

## 📝 Test-Befehle in package.json

```json
{
  "scripts": {
    "test": "vitest",
    "test:unit": "vitest run",
    "test:e2e": "playwright test",
    "test:coverage": "vitest run --coverage"
  }
}
```

---
*Stand: Dezember 2024*