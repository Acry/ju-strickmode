<template>
  <div class="carousel-wrapper">
    <button
        v-if="images.length > visibleCount"
        class="carousel-arrow left"
        @click="prevImage"
        aria-label="Zurück"
></button>
    <div class="carousel-images">
      <img
          v-for="(img, idx) in visibleImages"
          :key="idx"
          :src="img.src"
          :srcset="img.srcset"
          :sizes="img.sizes"
          class="carousel-image"
          alt=""
      />
    </div>
    <button
        v-if="images.length > visibleCount"
        class="carousel-arrow right"
        @click="nextImage"
        aria-label="Weiter"
></button>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'



const images = [
  { src: '/images/bild1.jpg', srcset: '/images/bild1-small.jpg 600w, /images/bild1.jpg 1200w', sizes: '(max-width: 600px) 100vw, 600px' },
  { src: '/images/bild2.jpg', srcset: '/images/bild2-small.jpg 600w, /images/bild2.jpg 1200w', sizes: '(max-width: 600px) 100vw, 600px' },
  { src: '/images/bild3.jpg', srcset: '/images/bild3-small.jpg 600w, /images/bild3.jpg 1200w', sizes: '(max-width: 600px) 100vw, 600px' },
  { src: '/images/bild4.jpg', srcset: '/images/bild4-small.jpg 600w, /images/bild4.jpg 1200w', sizes: '(max-width: 600px) 100vw, 600px' },
  { src: '/images/bild5.jpg', srcset: '/images/bild5-small.jpg 600w, /images/bild5.jpg 1200w', sizes: '(max-width: 600px) 100vw, 600px' },
  { src: '/images/bild6.jpg', srcset: '/images/bild6-small.jpg 600w, /images/bild6.jpg 1200w', sizes: '(max-width: 600px) 100vw, 600px' },
  { src: '/images/bild7.jpg', srcset: '/images/bild7-small.jpg 600w, /images/bild7.jpg 1200w', sizes: '(max-width: 600px) 100vw, 600px' },
  { src: '/images/bild8.jpg', srcset: '/images/bild8-small.jpg 600w, /images/bild8.jpg 1200w', sizes: '(max-width: 600px) 100vw, 600px' },
]

const current = ref(0)
const visibleCount = ref(3)

function updateVisibleCount() {
  if (window.innerWidth < 640) {
    visibleCount.value = 1
  } else if (window.innerWidth < 1024) {
    visibleCount.value = 2
  } else {
    visibleCount.value = 3
  }
}

onMounted(() => {
  updateVisibleCount()
  window.addEventListener('resize', updateVisibleCount)
})
onUnmounted(() => {
  window.removeEventListener('resize', updateVisibleCount)
})

const visibleImages = computed(() => {
  return Array.from({ length: visibleCount.value }, (_, i) =>
      images[(current.value + i) % images.length]
  )
})

function nextImage() {
  current.value = (current.value + 1) % images.length
}
function prevImage() {
  current.value = (current.value - 1 + images.length) % images.length
}
</script>

<style scoped>
.carousel-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  max-width: 1000px;
  margin: 0 auto;
  min-height: 360px; /* Bildhöhe + etwas Puffer */
}
.carousel {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 2rem 0;
  max-width: 1000px; /* oder passend zu deinen Bildern */
  margin-left: auto;
  margin-right: auto;
}
.carousel-images {
  display: flex;
  gap: 1rem;
  overflow: hidden;
  max-width: 900px; /* passend zur .carousel */
  align-items: center;
  justify-content: center;
}
.carousel-image {
  width: 280px;
  height: 350px;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
.carousel-arrow {
  align-self: center;
  background: #f8f4f2; /* gleiche Farbe wie Willkommen-Hintergrund */
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  z-index: 2;
  transition: transform 0.2s;
  border-radius: 8px;
  height: 350px; /* gleiche Höhe wie Carousel-Bilder */
}
.carousel-arrow.left {
  left: 0.5rem;
}
.carousel-arrow.right {
  right: 0.5rem;
}
.carousel-arrow:hover {
  transform: scale(1.1);
}

/* Dreiecke in Rosa */
.carousel-arrow::before {
  content: '';
  display: block;
  width: 0;
  height: 0;
  border-style: solid;
}
.carousel-arrow.left::before {
  border-width: 24px 36px 24px 0;
  border-color: transparent #e2c6bb transparent transparent;
}
.carousel-arrow.right::before {
  border-width: 24px 0 24px 36px;
  border-color: transparent transparent transparent #e2c6bb;
}

.carousel-image {
  width: 280px;
  height: 350px;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  transition: transform 0.25s cubic-bezier(.4,1.5,.5,1);
}
.carousel-image:hover {
  transform: scale(1.06);
  z-index: 1;
}
</style>