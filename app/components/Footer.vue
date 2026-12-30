<script setup>
const buildInfo = ref<{ date: string; hash: string } | null>(null)

onMounted(async () => {
  try {
    const res = await fetch('/build-info.json')
    if (res.ok) {
      buildInfo.value = await res.json()
    }
  } catch {
    // Build-Info nicht verfügbar (z.B. im Dev-Modus)
  }
})
</script>

<template>
  <header class="flex items-center justify-center space-x-4 p-4 custom-footer-bg">
    <h1>JU Strickmode {{ new Date().getFullYear() }}</h1>
    <span v-if="buildInfo" class="build-info">
      Build: {{ buildInfo.date }} ({{ buildInfo.hash }})
    </span>
  </header>
</template>

<style scoped>
.custom-footer-bg {
  background-color: #e2c6bb;
  color: #3f5060;
  font-family: 'Boston Regular', sans-serif;
  font-size: 1rem;
}
.build-info {
  font-size: 0.75rem;
  opacity: 0.7;
}
</style>
