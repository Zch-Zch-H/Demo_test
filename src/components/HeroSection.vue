<template>
  <section id="hero" class="hero-block reveal">
    <div class="hero-copy">
      <p class="eyebrow">iPhone 15 Pro</p>
      <h1>让每一次触摸，<br />都更接近想象。</h1>
      <p class="hero-desc">超视网膜 XDR 显示屏、专业级摄像头以及更强大的处理性能，带来旗舰级移动体验。</p>
      <div class="hero-actions">
        <router-link class="btn btn-primary" to="/buy">立即购买</router-link>
        <router-link class="btn btn-secondary" to="/product">查看规格</router-link>
      </div>
    </div>
    <div class="hero-media reveal">
      <div class="hero-media-inner"></div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'HeroSection'
}
</script>

<style scoped>
.hero-block {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 40px;
  align-items: center;
  min-height: 70vh;
  margin: 20px 0 40px;
}

.hero-copy {
  max-width: 500px;
}

.eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.24em;
  font-size: 0.82rem;
  color: #6b7280;
  margin-bottom: 16px;
}

.hero-copy h1 {
  font-size: clamp(3rem, 5vw, 4.8rem);
  line-height: 1.05;
  margin: 18px 0 24px;
  font-weight: 700;
  letter-spacing: -0.015em;
}

.hero-desc {
  font-size: 1.05rem;
  color: #4b5563;
  margin-bottom: 32px;
  line-height: 1.85;
}

.hero-actions {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.btn {
  border: none;
  border-radius: 999px;
  cursor: pointer;
  font-weight: 600;
  padding: 14px 28px;
  transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease;
  text-decoration: none;
  display: inline-block;
}

.btn:hover {
  transform: translateY(-1px);
}

.btn-primary {
  background: #111827;
  color: #ffffff;
}

.btn-secondary {
  background: rgba(17, 24, 39, 0.08);
  color: #111827;
}

.hero-media {
  min-height: 440px;
  border-radius: 32px;
  background: linear-gradient(135deg, #e2e8f0 0%, #f8fafc 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.35s ease, box-shadow 0.35s ease;
}

.hero-media:hover {
  transform: translateY(-6px) scale(1.006);
  box-shadow: 0 34px 100px rgba(15, 23, 42, 0.14);
}

.hero-media-inner {
  width: 80%;
  height: 300px;
  border-radius: 24px;
  background: linear-gradient(135deg, #cbd5e1 0%, #f1f5f9 100%);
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

@media (max-width: 1100px) { 
  .hero-block {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .hero-copy h1 {
    font-size: 2.8rem;
  }

  .hero-media {
    min-height: 320px;
  }
}
</style>
