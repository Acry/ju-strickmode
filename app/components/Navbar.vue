<template>
  <div class="logo-nav-row">
    <nav class="nav-links">
      <a href="#" class="nav-link">Wolle</a>
      <a href="#" class="nav-link">Strick- & Häkelsets</a>
      <a href="#" class="nav-link">Zubehör</a>
      <a href="#" class="nav-link">Anleitungen</a>
    </nav>
    <div class="logo-marke">
      <div class="logo-circle">
        <img src="/logo.jpg" alt="Logo" class="logo-img" />
      </div>
      <span class="markenname">JU Strickmode</span>
    </div>
    <nav class="nav-links">
      <a href="#" class="nav-link">Events</a>
      <a href="#" class="nav-link">Gutschein</a>
      <a href="#" class="nav-link">Strickwissen</a>
      <a href="#" class="nav-link">Blog</a>
    </nav>
  </div>
</template>

<style scoped>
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
  font-weight: bold;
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
.logo-circle {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  overflow: hidden;
  margin-bottom: 0.3rem;
}
.logo-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1.12); /* zoomt nur das Bild im Kreis */
}
.markenname {
  font-family: 'Boston Regular', sans-serif;
  font-size: 1.2rem;
  color: #3f5060;
  text-align: center;
}
</style>
