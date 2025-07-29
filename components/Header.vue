<script setup lang="ts">

</script>

<template>
  <header class="flex items-center justify-center space-x-4 p-4 custom-header-bg">
    <h1>JU Strickmode die anspricht</h1>
  </header>
  <div class="logo-nav-row">
    <nav class="nav-links">
      <a href="#" class="nav-link">Wolle</a>
      <a href="#" class="nav-link">Strick- & Häkelsets</a>
      <a href="#" class="nav-link">Zubehör</a>
      <a href="#" class="nav-link">Anleitungen</a>
    </nav>
    <div class="logo-marke">
      <img src="/logo.webp" alt="Logo" class="logo-img" />
      <span class="markenname">JU Strickmode</span>
    </div>
    <nav class="nav-links">
      <a href="#" class="nav-link">Events</a>
      <a href="#" class="nav-link">Gutschein</a>
      <a href="#" class="nav-link">Strickwissen</a>
      <a href="#" class="nav-link">Blog</a>
    </nav>
  </div>
  <h2 class="bilder-ueberschrift">Exponate</h2>
    <ImageCarousel />
  <div class="willkommen-text">
    <h3>Herzlich Willkommen</h3>
    <p>… bei JU, deinem Onlineshop rund ums Stricken!</p>
    <p>
      Bei uns findest du ein sorgfältig kuratiertes Angebot nachhaltiger Garne, ein breites Sortiment an Strickzubehör und -anleitungen sowie laufend frische Inspirationen rund um das schönste Hobby der Welt – weil wir selbst das Stricken lieben!
    </p>
    <p>Wir wünschen dir viel Freude beim Stöbern!</p>
    <button class="ueber-uns-btn">Mehr über uns</button>
  </div>
</template>

<style scoped>
@font-face {
  font-family: 'Boston Regular';
  src: url('fonts/BostonRegular.woff2') format('woff2');
  font-weight: normal;
  font-style: normal;
}
.custom-header-bg {
  background-color: #e2c6bb;
  color: #3f5060;
  font-family: 'Boston Regular', sans-serif;
  font-size: 14px;
}

@font-face {
  font-family: 'SanrossiScriptItalic';
  src: url('/fonts/SanrossiScriptItalic.woff2') format('woff2');
  font-weight: normal;
  font-style: italic;
}

.bilder-ueberschrift {
  font-family: 'SanrossiScriptItalic', cursive;
  color: #3f5060;
  text-align: center;
  font-size: 2rem;
  margin-bottom: 1rem;
}

.logo-nav-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  margin: 1rem 0;
}
.nav-links {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}
.nav-link {
  font-family: 'Boston Regular';
  font-size: 14px;
  color: #3f5060;
  text-decoration: none;
  transition: color 0.2s;
}
.nav-link:hover {
  color: #e2c6bb;
}
.logo-marke {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.logo-img {
  width: 60px;
  height: 60px;
  margin-bottom: 0.3rem;
  display: block;
  border-radius: 50%;
  object-fit: cover;
}
.markenname {
  font-family: 'Boston Regular', sans-serif;
  font-size: 1.2rem;
  color: #3f5060;
  text-align: center;
}

.willkommen-text {
  max-width: 600px;
  margin: 2rem auto 0 auto;
  text-align: center;
  color: #3f5060;
  font-family: 'Boston Regular', sans-serif;
  background: #f8f4f2;
  padding: 2rem 1rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
}
.willkommen-text h3 {
  font-family: 'SanrossiScriptItalic', cursive;
  font-size: 2rem;
  margin-bottom: 0.5rem;
}
.ueber-uns-btn {
  margin-top: 1.5rem;
  background: #e2c6bb;
  color: #3f5060;
  border: none;
  border-radius: 24px;
  padding: 0.7rem 2rem;
  font-size: 1rem;
  font-family: 'Boston Regular', sans-serif;
  cursor: pointer;
  transition: background 0.2s;
}
.ueber-uns-btn:hover {
  background: #d1b0a2;
}
</style>

<script setup lang="ts">
import ImageCarousel from './ImageCarousel.vue'
</script>
