<template>
  <section id="highlights" class="carousel-section reveal">
    <div class="section-head">
      <div>
        <p class="eyebrow">Apple 精选</p>
        <h2>为你准备的四大亮点</h2>
      </div>
      <div class="carousel-controls">
        <button @click="prevSlide" aria-label="上一张">‹</button>
        <button @click="nextSlide" aria-label="下一张">›</button>
      </div>
    </div>

    <div class="carousel-window" @mouseenter="pauseAutoSlide" @mouseleave="resumeAutoSlide">
      <div class="carousel-track" :style="{ transform: `translateX(-${currentSlide * 100}%)` }">
        <article v-for="(slide, index) in slides" :key="index" class="carousel-card reveal">
          <div class="carousel-info">
            <p class="eyebrow">{{ slide.category }}</p>
            <h3>{{ slide.title }}</h3>
            <p>{{ slide.text }}</p>
            <div class="carousel-links">
              <router-link class="text-link" to="/buy">购买</router-link>
              <router-link class="text-link" to="/product">了解更多</router-link>
            </div>
          </div>
          <div class="carousel-image" :style="{ backgroundImage: slide.bg }"></div>
        </article>
      </div>
    </div>

    <div class="carousel-dots">
      <button
        v-for="(_, index) in slides"
        :key="index"
        :class="{ active: index === currentSlide }"
        @click="currentSlide = index"
        aria-label="切换幻灯片"
      ></button>
    </div>
  </section>
</template>

<script>
export default {
  name: 'CarouselSection',
  data() {
    return {
      currentSlide: 0,
      slideInterval: null,
      slides: [
        {
          category: '专属设计',
          title: '钛金属机身',
          text: '轻盈与坚固兼备，以极简线条呈现精湛质感。',
          bg: "linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%)"
        },
        {
          category: '显示效果',
          title: '超视网膜 XDR',
          text: '让色彩更鲜活，亮度更出众，细节更清晰。',
          bg: "linear-gradient(180deg, #0b1220 0%, #111827 100%)"
        },
        {
          category: '续航升级',
          title: '全天候持久',
          text: '智能能源管理，让你更少充电，更多使用。',
          bg: "linear-gradient(180deg, #1f2937 0%, #f8fafc 100%)"
        },
        {
          category: '安全防护',
          title: '先进的芯片',
          text: '强大的安全芯片保护你的数据隐私与安全。',
          bg: "linear-gradient(180deg, #374151 0%, #9ca3af 100%)"
        }
      ]
    }
  },
  mounted() {
    this.startAutoSlide()
  },
  unmounted() {
    this.clearAutoSlide()
  },
  methods: {
    startAutoSlide() {
      this.clearAutoSlide()
      this.slideInterval = window.setInterval(() => {
        this.nextSlide()
      }, 5200)
    },
    clearAutoSlide() {
      if (this.slideInterval) {
        clearInterval(this.slideInterval)
        this.slideInterval = null
      }
    },
    pauseAutoSlide() {
      this.clearAutoSlide()
    },
    resumeAutoSlide() {
      this.startAutoSlide()
    },
    nextSlide() {
      this.currentSlide = (this.currentSlide + 1) % this.slides.length
      this.startAutoSlide()
    },
    prevSlide() {
      this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length
      this.startAutoSlide()
    }
  }
}
</script>

<style scoped>
.carousel-section {
  margin-top: 16px;
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
  margin-bottom: 24px;
}

.section-head h2 {
  font-size: clamp(2rem, 3vw, 2.8rem);
  font-weight: 700;
  letter-spacing: -0.015em;
}

.carousel-controls {
  display: flex;
  gap: 10px;
}

.carousel-controls button {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 1px solid #d1d5db;
  background: #ffffff;
  color: #111827;
  font-size: 1.4rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.carousel-controls button:hover {
  background: #111827;
  color: #ffffff;
  border-color: #111827;
}

.carousel-window {
  overflow: hidden;
  border-radius: 32px;
  background: #f8fafc;
}

.carousel-track {
  display: flex;
  transition: transform 0.45s ease;
}

.carousel-card {
  min-width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 34px;
  padding: 36px;
  align-items: center;
}

.carousel-info {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.carousel-info h3 {
  font-size: clamp(2rem, 3vw, 2.6rem);
  color: #111827;
  font-weight: 700;
  letter-spacing: -0.015em;
}

.carousel-info p {
  margin: 0;
  color: #4b5563;
  line-height: 1.75;
}

.carousel-links {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
}

.text-link {
  color: #0066cc;
  text-decoration: none;
  font-weight: 600;
}

.carousel-image {
  min-height: 360px;
  border-radius: 28px;
  background-size: cover;
  background-position: center;
}

.carousel-dots {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 22px;
}

.carousel-dots button {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: none;
  background: #d1d5db;
  cursor: pointer;
}

.carousel-dots button.active {
  background: #111827;
}

.reveal {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.85s ease, transform 0.85s ease;
}

.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

@media (max-width: 960px) {
  .carousel-card {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .carousel-image {
    min-height: 240px;
  }
}
</style>
