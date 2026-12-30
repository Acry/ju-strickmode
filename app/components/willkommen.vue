<!-- pages/willkommen.vue -->
<template>
  <div class="willkommen-text">
    <h3>Herzlich Willkommen</h3>
    <p>… bei JU, deinem Shop rund ums Stricken!</p>
    <p>
      Bei uns findest du ein sorgfältig kuratiertes Angebot nachhaltiger Garne, ein breites Sortiment an Strickzubehör und -anleitungen sowie laufend frische Inspirationen rund um das schönste Hobby der Welt – weil wir selbst das Stricken lieben!
    </p>
    <p>Wir wünschen dir viel Freude beim Stöbern!</p>
    <button class="ueber-uns-btn">Mehr über uns</button>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.willkommen-text {
  max-width: 900px; /* gleiche Breite wie Carousel inkl. Pfeilen */
  margin: 2rem auto 3rem auto;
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