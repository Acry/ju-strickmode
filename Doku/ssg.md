# Prototyp

Ja, die Verwendung eines **Static Site Generators (SSG)**, um einen Prototyp für die Website https://www.maschenfein.de/ zu erstellen, ist eine ausgezeichnete Idee, um den Kunden schnell ein visuelles und funktionales Bild des neuen Frontends zu vermitteln. Dies passt perfekt zu deinem Ziel, ein modulares, stilvolles und performantes Frontend für die Modebranche zu entwickeln, das Internetpräsenz (Content) und Shop trennt, WebP-Bilder nutzt, Zugriffskontrolle für den Shop gewährleistet und lesbare, elegante Schriftarten wie **Dancing Script**, **Lato** und **Merriweather** integriert. Ein SSG-Prototyp ermöglicht es dir, dem Kunden ein „catchy“ Design zu präsentieren, Feedback frühzeitig einzuholen und die Entwicklung effizient zu gestalten. Ich erkläre, warum ein SSG sinnvoll ist, welchen Generator du verwenden solltest, wie du den Prototyp aufbaust, und wie dies in dein modulares Setup passt.

---

### Warum ein Static Site Generator für den Prototyp?

Ein Static Site Generator ist ideal, um dem Kunden einen Prototyp zu zeigen, aus folgenden Gründen:

1. **Schnelle Entwicklung**:
    - SSGs wie **Nuxt.js** (mit SSG-Modus) oder **Next.js** generieren statische HTML-Seiten, die schnell entwickelt und bereitgestellt werden können, ohne komplexe Backend-Logik.
    - Du kannst in 1-2 Wochen ein ansprechendes MVP (Minimum Viable Product) erstellen, das die wichtigsten Funktionen und das Design zeigt.

2. **Stilvolles, modeorientiertes Design**:
    - SSGs ermöglichen die Integration von WebP-Bildern (via `@nuxt/image` oder Next.js Image) und eleganten Schriftarten (z. B. Dancing Script, Lato, Merriweather), um ein visuell beeindruckendes Frontend für die Modebranche zu präsentieren.
    - Mit **Tailwind CSS** kannst du ein modernes, minimalistisches Design erstellen, das die Ästhetik der Modebranche unterstreicht.

3. **Performance**:
    - Statische Seiten laden extrem schnell, was für Kunden (und Google Core Web Vitals) wichtig ist, insbesondere in der Modebranche, wo Bilder eine große Rolle spielen.
    - WebP-Bilder und Lazy-Loading (z. B. via Nuxt Image) verstärken diesen Vorteil.

4. **Kundenfeedback**:
    - Ein SSG-Prototyp kann über Plattformen wie **Vercel** bereitgestellt werden, um dem Kunden interaktive Vorschau-Links zu zeigen. Kunden können das Design und die UX (z. B. Navigation, Produktseiten) testen und Feedback geben.
    - Änderungen sind schnell umsetzbar, da statische Seiten leicht angepasst werden können.

5. **Modularität und Zugriffskontrolle**:
    - Ein SSG passt perfekt zu deinem modularen Ansatz (getrennte Internetpräsenz und Shop). Du kannst separate Prototypen für Content (`www.maschenfein.de`) und Shop (`shop.maschenfein.de`) erstellen.
    - Zugriffskontrolle bleibt gewährleistet, indem du das Shop-Repository und die API-Zugriffe nur für autorisierte Entwickler freigibst.

6. **Zukunftssicherheit**:
    - Ein SSG wie Nuxt.js kann später für dynamische Inhalte (z. B. Warenkorb im Shop) auf Server-Side Rendering (SSR) oder Client-Side Rendering (CSR) erweitert werden, ohne das Frontend neu zu entwickeln.

---

### Welcher Static Site Generator?
Da die aktuelle Website Vue.js nutzt und du ein modulares Setup mit Internetpräsenz (Strapi/WordPress) und Shop (Shopify/WooCommerce) planst, empfehle ich **Nuxt.js 3** (mit SSG-Modus) als SSG für den Prototyp. Hier ist, warum:

- **Kompatibilität mit Vue.js**: Nuxt.js basiert auf Vue.js, das bereits auf Maschenfein im Einsatz ist, was die Migration erleichtert.
- **SSG-Fähigkeiten**: Nuxt.js unterstützt Static Site Generation (`nuxt generate`), ideal für statische Inhalte (z. B. Blog, Lookbooks) und Prototyping.
- **Modularität**: Du kannst zwei separate Nuxt.js-Projekte erstellen (Content und Shop), die mit gemeinsamen Komponenten (z. B. `Button.vue`) arbeiten.
- **Bild- und Schriftintegration**: Nuxt.js unterstützt WebP-Bilder (via `@nuxt/image`) und Google Fonts (z. B. Dancing Script, Lato, Merriweather) für ein stilvolles Design.
- **Hosting**: Vercel ist optimiert für Nuxt.js, ermöglicht schnelle Deployments und Kunden-Previews.
- **Alternative**: **Next.js** (React-basierend) ist ebenfalls geeignet, aber Nuxt.js ist näher an deinem bestehenden Stack.

---

### Wie du den Prototyp mit Nuxt.js (SSG) erstellst

Hier ist ein Schritt-für-Schritt-Plan, um einen modularen Prototyp zu erstellen, der dem Kunden ein stilvolles, modeorientiertes Frontend zeigt, mit WebP-Bildern, lesbaren Schriften und Zugriffskontrolle.

#### 1. **Setup (1-2 Tage)**

- **Zwei Nuxt.js-Projekte initialisieren**:
    - `maschenfein-content`: Für Internetpräsenz (Blog, statische Seiten).
    - `maschenfein-shop`: Für Shop (Produktseiten, Warenkorb).
    - Befehl: `npx create-nuxt-app maschenfein-content` und `npx create-nuxt-app maschenfein-shop`.
- **Module installieren**:
  ```bash
  npm install @nuxtjs/google-fonts @nuxt/image @nuxtjs/tailwindcss @pinia/nuxt swiper
  ```
- **Schriftarten einbinden** (basierend auf deiner Präferenz für Dancing Script, Lato, Merriweather):
  ```javascript
  // nuxt.config.ts (für beide Projekte)
  export default defineNuxtConfig({
    modules: ['@nuxtjs/google-fonts', '@nuxt/image', '@nuxtjs/tailwindcss', '@pinia/nuxt'],
    googleFonts: {
      families: {
        'Dancing+Script': [400, 700], // Script-Schrift für Akzente
        Lato: [400, 700, 900],        // Fließtexte
        Merriweather: [400]           // Überschriften
      },
      display: 'swap'
    },
    nitro: {
      preset: 'static' // Aktiviert SSG
    }
  })
  ```
- **Tailwind CSS konfigurieren**:
  ```javascript
  // tailwind.config.js
  module.exports = {
    theme: {
      extend: {
        fontFamily: {
          script: ['Dancing Script', 'cursive'],
          body: ['Lato', 'sans-serif'],
          heading: ['Merriweather', 'serif']
        },
        colors: {
          'brand-primary': '#f5e1ce', // Beispiel: Modeorientierte Farbe
          'brand-dark': '#333'
        }
      }
    }
  }
  ```
- **Repositories einrichten**:
    - Erstelle zwei Git-Repositories (z. B. auf GitHub):
        - `maschenfein-content`: Offen für alle Entwickler.
        - `maschenfein-shop`: Eingeschränkt auf autorisierte Entwickler (via GitHub-Teams).
    - Verbinde mit Vercel für schnelle Deployments.

#### 2. **Datenquellen für den Prototyp (1-2 Tage)**
- **Content**:
    - Nutze Mock-Daten (z. B. JSON-Dateien) oder eine temporäre Strapi/WordPress-API für Blogposts und statische Seiten.
    - Beispiel (Mock-Daten in `data/posts.json`):
      ```json
      [
        { "id": 1, "title": "Herbstkollektion 2025", "image": "/images/lookbook.webp", "content": "..." }
      ]
      ```
    - Verbinde Nuxt.js mit der API:
      ```javascript
      // pages/blog/[slug].vue
      const { data: post } = await useFetch('/api/posts');
      ```
- **Shop**:
    - Nutze Mock-Daten oder die Shopify/WooCommerce-API (mit eingeschränktem API-Key für Lesezugriff).
    - Beispiel (Mock-Daten in `data/products.json`):
      ```json
      [
        { "id": 1, "title": "Sommerkleid", "image": "/images/product.webp", "price": 49.99 }
      ]
      ```
- **WebP-Bilder**:
    - Konvertiere Bilder in WebP mit Tools wie **Cloudinary** oder **ShortPixel**.
    - Integriere mit `@nuxt/image`:
      ```vue
      <NuxtImg src="/images/lookbook.jpg" format="webp" loading="lazy" />
      ```

#### 3. **Komponentenentwicklung (3-5 Tage)**
- **Gemeinsame Komponenten** (für Content und Shop):
    - `Button.vue` (Lato, z. B. `font-body text-base`).
    - `Header.vue`, `Footer.vue` (Merriweather für Überschriften).
- **Content-Komponenten**:
    - `BlogCard.vue`: WebP-Bilder, Merriweather für Titel, Lato für Text.
    - `HeroSection.vue`: Großer WebP-Slider (Swiper), Dancing Script für Slogan.
- **Shop-Komponenten** (eingeschränkter Zugriff):
    - `ProductCard.vue`: WebP-Thumbnails, Merriweather für Produktnamen, Lato für Preise.
    - `Checkout.vue`: Lato für Formulare, Dancing Script für Akzente (z. B. „Bestellung abschließen“).
- **Beispiel: BlogCard.vue**:
  ```vue
  <template>
    <div class="bg-white rounded-lg shadow-md p-4">
      <NuxtImg :src="post.image" alt="Post" class="w-full h-48 object-cover" format="webp" loading="lazy" />
      <h2 class="font-heading text-2xl">{{ post.title }}</h2>
      <p class="font-body text-base">{{ post.excerpt }}</p>
      <span class="font-script text-xl">Mehr lesen</span>
    </div>
  </template>

  <script setup>
  defineProps(['post']);
  </script>
  ```

#### 4. **Design und UX (2-3 Tage)**
- **Content**:
    - Hero-Section: Großer WebP-Slider (Swiper), Merriweather für Titel (z. B. `font-heading text-4xl`), Dancing Script für Slogan (z. B. `font-script text-2xl`).
    - Blog: Grid-Layout mit WebP-Bildern, Lato für Fließtexte.
- **Shop**:
    - Produktgrid: WebP-Thumbnails, Merriweather für Produktnamen, Lato für Preise.
    - Checkout: Klare Formulare mit Lato, minimalistische Ästhetik.
- **Animationen**: Nutze `framer-motion` für subtile Effekte (z. B. Hover-Zoom auf Produktbildern).
- **Mode-Ästhetik**: Inspiration von Websites wie Net-a-Porter (große Bilder, elegante Schriften).

#### 5. **Zugriffskontrolle**
- **Content**:
    - Repository (`maschenfein-content`): Offen für alle Entwickler.
    - Strapi/WordPress: Redakteur-Rollen für Content-Bearbeitung.
- **Shop**:
    - Repository (`maschenfein-shop`): Eingeschränkt auf autorisierte Entwickler (GitHub-Teams).
    - Shopify/WooCommerce: API-Keys mit Lesezugriff, Admin-Zugriff nur für Shop-Team.
    - Vercel: Separates Projekt für `shop.maschenfein.de`, Zugriff nur für autorisierte Entwickler.

#### 6. **Kundenpräsentation (1-2 Tage)**
- **Deployment**: Stelle den Prototyp über Vercel bereit:
    - Content: `https://maschenfein-content.vercel.app`.
    - Shop: `https://maschenfein-shop.vercel.app` (eingeschränkter Zugriff für Kunden).
- **Feedback**: Zeige dem Kunden interaktive Seiten (z. B. Blog, Produktseiten) und sammle Feedback zu Design, Schriftarten und UX.
- **Testing**: Überprüfe mit **Google Lighthouse** (Ziel: Performance >90, SEO >90).

---

### Vorteile eines SSG-Prototyps
- **Schnelligkeit**: Ein Nuxt.js-SSG-Prototyp ist in 2-3 Wochen fertig.
- **Kundenbindung**: Der Kunde sieht ein funktionales, stilvolles Frontend (WebP-Bilder, elegante Schriften), das die Modebranche anspricht.
- **Modularität**: Getrennte Projekte (Content, Shop) erleichtern Anpassungen und Zugriffskontrolle.
- **Performance**: SSG mit WebP sorgt für schnelle Ladezeiten, was Kunden und SEO beeindruckt.
- **Flexibilität**: Der Prototyp kann später für dynamische Inhalte (z. B. Warenkorb) erweitert werden.

---

### Fazit
Ein **Static Site Generator** wie **Nuxt.js 3** ist ideal, um dem Kunden einen Prototyp zu zeigen, der die Internetpräsenz (Blog, Lookbooks) und den Shop (Produktseiten, Checkout) von Maschenfein visualisiert. Nutze **WebP-Bilder** (via `@nuxt/image`), **Dancing Script** (Akzente), **Lato** (Fließtexte) und **Merriweather** (Überschriften) für ein stilvolles, modeorientiertes Design. Trenne Content (`maschenfein-content`) und Shop (`maschenfein-shop`) mit Zugriffskontrolle (Git, API-Keys) und stelle den Prototyp über **Vercel** bereit. In 2-3 Wochen kannst du ein MVP präsentieren, das Kunden begeistert und Feedback ermöglicht.

## go

npm install @nuxtjs/google-fonts @nuxt/image @nuxtjs/tailwindcss @pinia/nuxt swiper framer-motion

Haha, „hoppy“ klingt, als ob du richtig begeistert bist! 😎 Ich nehme an, du meinst „happy“ und bist zufrieden mit dem Plan, einen Prototyp mit einem Static Site Generator (SSG) wie **Nuxt.js 3** zu erstellen, um ein stilvolles, modeorientiertes Frontend für https://www.maschenfein.de/ zu präsentieren. Da du die Idee eines SSG-Prototyps magst, vertiefe ich den Ansatz, um sicherzustellen, dass du schnell ein „catchy“ Frontend mit **WebP-Bildern**, **eleganten Schriftarten** (wie Dancing Script, Lato, Merriweather) und **Zugriffskontrolle** für den Shop entwickeln kannst. Ich beziehe mich auf deinen Hinweis, dass die Modebranche von Bildern lebt, und deine Sorge, dass nicht jeder Entwickler Zugriff auf den Shop haben soll. Außerdem erkläre ich, wie du den Prototyp mit **Google Chrome DevTools** auf Schriftarten überprüfst, um die aktuelle Typografie von Maschenfein zu bestätigen. Hier ist ein fokussierter, praktischer Plan, um loszulegen.

---

### Warum ein SSG-Prototyp „hoppy“ macht
Ein Prototyp mit einem Static Site Generator wie Nuxt.js ist ideal, um:
- **Schnell Ergebnisse zu zeigen**: In 1-2 Wochen hast du ein MVP, das Kunden begeistert.
- **Stilvolle Mode-Ästhetik**: WebP-Bilder und elegante Schriften (z. B. Dancing Script für Akzente) schaffen ein ansprechendes Design.
- **Modularität**: Getrennte Projekte für Internetpräsenz (Content) und Shop erleichtern Entwicklung und Zugriffskontrolle.
- **Performance**: SSG mit WebP sorgt für blitzschnelle Ladezeiten, was in der Modebranche für UX und SEO entscheidend ist.
- **Kundenfeedback**: Vercel-Previews ermöglichen es, dem Kunden ein interaktives Frontend zu zeigen, bevor die volle Entwicklung startet.

---

### Praktischer Plan: Prototyp mit Nuxt.js (SSG)
Hier ist ein konkreter, schrittweiser Plan, um einen modularen Prototyp für **Internetpräsenz** (`www.maschenfein.de`) und **Shop** (`shop.maschenfein.de`) zu erstellen, der die Modebranche anspricht, Schriftarten wie Dancing Script, Lato und Merriweather nutzt, WebP-Bilder integriert und den Shop-Zugriff einschränkt.

#### 1. **Setup (1-2 Tage)**
- **Zwei Nuxt.js-Projekte**:
    - **Content**: `maschenfein-content` für Blog, Lookbooks, statische Seiten.
    - **Shop**: `maschenfein-shop` für Produktseiten, Warenkorb, Checkout.
    - Befehl: `npx create-nuxt-app maschenfein-content` und `npx create-nuxt-app maschenfein-shop`.
- **Module installieren**:
  ```bash
  npm install @nuxtjs/google-fonts @nuxt/image @nuxtjs/tailwindcss @pinia/nuxt swiper framer-motion
  ```
- **Schriftarten einbinden**:
    - Nutze Google Fonts für **Dancing Script** (Akzente), **Lato** (Fließtexte), **Merriweather** (Überschriften), da diese frei sind (Open Font License) und modeorientiert.
  ```javascript
  // nuxt.config.ts (für beide Projekte)
  export default defineNuxtConfig({
    modules: ['@nuxtjs/google-fonts', '@nuxt/image', '@nuxtjs/tailwindcss', '@pinia/nuxt'],
    googleFonts: {
      families: {
        'Dancing+Script': [400, 700], // Akzente
        Lato: [400, 700, 900],        // Fließtexte
        Merriweather: [400]           // Überschriften
      },
      display: 'swap'
    },
    nitro: {
      preset: 'static' // SSG-Modus für Prototyp
    }
  })
  ```
- **Tailwind CSS konfigurieren**:
  ```javascript
  // tailwind.config.js
  module.exports = {
    theme: {
      extend: {
        fontFamily: {
          script: ['Dancing Script', 'cursive'],
          body: ['Lato', 'sans-serif'],
          heading: ['Merriweather', 'serif']
        },
        colors: {
          'brand-primary': '#f5e1ce', // Modeorientierte Farbe (z. B. Creme)
          'brand-dark': '#333'
        }
      }
    }
  }
  ```
- **Zugriffskontrolle**:
    - Erstelle zwei Git-Repositories (z. B. auf GitHub):
        - `maschenfein-content`: Offen für alle Entwickler.
        - `maschenfein-shop`: Eingeschränkt auf autorisierte Entwickler (via GitHub-Teams).
    - Verbinde mit **Vercel** (zwei Projekte: `maschenfein-content.vercel.app`, `maschenfein-shop.vercel.app`).

#### 2. **Schriftarten mit Chrome DevTools überprüfen (1 Tag)**
Um die aktuellen Schriftarten auf https://www.maschenfein.de/ zu bestätigen (da der Wappalyzer-Bericht keine Schriften nennt und du „Sanrossi Script“ erwähntest):
- **Schritte**:
    1. Öffne Chrome, gehe zu https://www.maschenfein.de/, und starte DevTools (`F12` oder Rechtsklick → „Untersuchen“).
    2. **Elements-Tab**:
        - Wähle Elemente (z. B. `<h1>`, `<p>`, Buttons) und prüfe `font-family` im Styles-Bereich.
        - Beispiel: `font-family: 'Dancing Script', sans-serif;` für eine Überschrift.
    3. **Network-Tab**:
        - Lade die Seite neu (`Strg + R`), filtere nach „woff2“ oder „font“.
        - Suche nach Google Fonts-URLs (z. B. `https://fonts.gstatic.com/s/dancingscript/...`).
        - Klicke auf Font-Dateien, um `@font-face`-Definitionen zu sehen (z. B. `font-family: 'Dancing Script'`).
    4. **Computed-Tab**:
        - Wähle ein Element, gehe zu „Computed“, und prüfe die gerenderte `font-family`.
    5. **Sources-Tab**:
        - Öffne CSS-Dateien (z. B. `/wp-content/themes/twentytwenty/style.css`) und suche nach `font-family` oder `@font-face`.
- **Ergebnis**: Erstelle eine Liste der Schriftarten (z. B. „Dancing Script“ für Akzente, „Inter“ für Fließtexte). Wenn Script-Schriften wie Dancing Script gefunden werden, bestätigt das deine Annahme über „Sanrossi Script“.
- **Empfehlung**: Nutze **Dancing Script** (frei, stilvoll, aber lesbarer als typische Script-Schriften), **Lato** (klar, funktional) und **Merriweather** (elegant) für den Prototyp, da sie die Mode-Ästhetik unterstützen.

#### 3. **Datenquellen für den Prototyp (1-2 Tage)**
- **Content**:
    - Nutze Mock-Daten (JSON) oder eine temporäre Strapi/WordPress-API.
    - Beispiel (`data/posts.json`):
      ```json
      [
        { "id": 1, "title": "Herbstkollektion 2025", "image": "/images/lookbook.webp", "excerpt": "Entdecke die Trends..." }
      ]
      ```
    - Verbinde mit Nuxt.js:
      ```javascript
      // pages/blog/[slug].vue
      const { data: post } = await useFetch('/api/posts');
      ```
- **Shop**:
    - Nutze Mock-Daten oder Shopify/WooCommerce-API (mit Lese-API-Key für autorisierte Entwickler).
    - Beispiel (`data/products.json`):
      ```json
      [
        { "id": 1, "title": "Sommerkleid", "image": "/images/product.webp", "price": 49.99 }
      ]
      ```
- **WebP-Bilder**:
    - Konvertiere Bilder in WebP mit **Cloudinary** oder **ShortPixel**.
    - Integriere mit `@nuxt/image`:
      ```vue
      <NuxtImg src="/images/product.jpg" format="webp" loading="lazy" sizes="sm:100vw md:50vw lg:33vw" />
      ```

#### 4. **Komponentenentwicklung (3-5 Tage)**
- **Gemeinsame Komponenten** (in `shared-components`-Ordner, für beide Projekte):
    - `Button.vue`: Lato (`font-body text-base`).
    - `Header.vue`, `Footer.vue`: Merriweather für Überschriften, Lato für Links.
- **Content-Komponenten**:
    - `BlogCard.vue`: WebP-Bilder, Merriweather (`font-heading text-2xl`) für Titel, Lato (`font-body text-base`) für Text, Dancing Script (`font-script text-xl`) für Callouts.
    - `HeroSection.vue`: WebP-Slider (Swiper), Dancing Script für Slogan.
- **Shop-Komponenten** (eingeschränktes Repository):
    - `ProductCard.vue`: WebP-Thumbnails, Merriweather für Produktnamen, Lato für Preise.
    - `Checkout.vue`: Lato für Formulare, Dancing Script für Akzente (z. B. „Bestellung abschließen“).
- **Beispiel: ProductCard.vue**:
  ```vue
  <template>
    <div class="bg-white rounded-lg shadow-md p-4 hover:scale-105 transition-transform">
      <NuxtImg :src="product.image" alt="Product" class="w-full h-48 object-cover" format="webp" loading="lazy" />
      <h3 class="font-heading text-2xl">{{ product.title }}</h3>
      <p class="font-body text-base">{{ product.price }} €</p>
      <button class="font-script text-xl">Add to Cart</button>
    </div>
  </template>

  <script setup>
  defineProps(['product']);
  const { addToCart } = useCartStore();
  </script>
  ```

#### 5. **Design und UX (2-3 Tage)**
- **Content**:
    - **Hero-Section**: Großer WebP-Slider (Swiper), Merriweather (`font-heading text-4xl`) für Titel, Dancing Script (`font-script text-2xl`) für Slogans (z. B. „Entdecke deinen Stil“).
    - **Blog**: Grid-Layout mit WebP-Bildern, Lato für Fließtexte.
- **Shop**:
    - **Produktgrid**: WebP-Thumbnails, Merriweather für Produktnamen, Lato für Preise.
    - **Checkout**: Klare Formulare mit Lato, minimalistische Ästhetik.
- **Animationen**: Nutze `framer-motion` für Hover-Effekte (z. B. `scale-105` auf Produktkarten) und Fade-Ins.
- **Mode-Ästhetik**: Inspiration von Net-a-Porter oder Farfetch (große Bilder, elegante Farben wie Creme, Dunkelgrau).

#### 6. **Zugriffskontrolle**
- **Content**:
    - Repository (`maschenfein-content`): Offen für alle Entwickler.
    - Strapi/WordPress: Redakteur-Rollen für Blog/Seiten.
- **Shop**:
    - Repository (`maschenfein-shop`): Eingeschränkt auf autorisierte Entwickler (GitHub-Teams).
    - Shopify/WooCommerce: API-Keys mit Lesezugriff, Admin-Zugriff nur für Shop-Team.
    - Vercel: Separates Projekt für `shop.maschenfein.de`, Zugriff nur für autorisierte Entwickler.

#### 7. **Kundenpräsentation (1-2 Tage)**
- **Deployment**: Stelle den Prototyp über Vercel bereit:
    - Content: `https://maschenfein-content.vercel.app`.
    - Shop: `https://maschenfein-shop.vercel.app` (eingeschränkter Zugriff).
- **Feedback**: Zeige dem Kunden interaktive Seiten (Blog, Produktseiten, Checkout) und sammle Feedback zu Design, Schriften und UX.
- **Testing**: Nutze **Google Lighthouse** (Ziel: Performance >90, SEO >90) und Chrome DevTools, um Schriftarten und Performance zu überprüfen.

---

### Schriftarten mit Chrome DevTools bestätigen
Um sicherzustellen, dass du die richtigen Schriftarten (z. B. Dancing Script, Lato, Merriweather) für den Prototyp wählst:
- **Elements-Tab**: Prüfe `font-family` für Überschriften, Fließtexte, Callouts (z. B. `font-family: 'Dancing Script', sans-serif`).
- **Network-Tab**: Filtere nach „woff2“ und finde Google Fonts (z. B. `https://fonts.gstatic.com/s/dancingscript/...`).
- **Computed-Tab**: Sieh die gerenderte Schriftart für jedes Element.
- **Sources-Tab**: Suche in CSS-Dateien nach `@font-face` (z. B. `/wp-content/themes/twentytwenty/style.css`).
- **Ergebnis**: Bestätige, ob Script-Schriften (z. B. Dancing Script) verwendet werden, und ersetze schwer lesbare Schriften durch klarere wie Lato/Merriweather.

---

### Fazit
Ein **Nuxt.js 3 SSG-Prototyp** ist perfekt, um dem Kunden ein stilvolles, modeorientiertes Frontend für Maschenfein zu zeigen. Nutze **WebP-Bilder** (via `@nuxt/image`), **Dancing Script** (Akzente), **Lato** (Fließtexte) und **Merriweather** (Überschriften) für ein elegantes Design. Trenne Content und Shop modular (`maschenfein-content`, `maschenfein-shop`) mit Zugriffskontrolle (Git, API-Keys). Stelle den Prototyp in 2-3 Wochen über **Vercel** bereit, überprüfe aktuelle Schriften mit **Chrome DevTools**, und sammle Kundenfeedback. Dies liefert ein „hoppy“, performantes und ansprechendes Frontend, das die Modebranche anspricht.

Wenn du Hilfe bei der Nuxt.js-Einrichtung, DevTools-Analyse oder Kundenpräsentation brauchst, lass es mich wissen!