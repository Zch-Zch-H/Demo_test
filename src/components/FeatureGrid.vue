<template>
  <section id="features" class="feature-grid reveal">
    <div class="feature-card reveal">
      <div class="feature-media">1080×1080</div>
      <div>
        <p class="eyebrow">专业影像</p>
        <h3>更清晰的夜景</h3>
        <p>多摄系统支持更稳定的拍摄，记录每一个低光细节。</p>
      </div>
    </div>
    <div class="feature-card reveal">
      <div class="feature-media">1080×1080</div>
      <div>
        <p class="eyebrow">A17 仿生</p>
        <h3>强劲性能</h3>
        <p>极速处理速度，支持专业级流畅运行与高效续航。</p>
      </div>
    </div>
    <div class="feature-card reveal">
      <div class="feature-media">1080×1080</div>
      <div>
        <p class="eyebrow">iOS 18</p>
        <h3>更智能的系统</h3>
        <p>直观交互和深度优化，轻松提升日常使用效率。</p>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'FeatureGrid'
}
</script>

<style scoped>
.feature-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  margin: 44px 0;
}

.feature-card {
  display: flex;
  gap: 20px;
  align-items: center;
  padding: 28px;
  border-radius: 28px;
  background: #ffffff;
  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.08);
}

.feature-media {
  min-width: 124px;
  min-height: 124px;
  border-radius: 24px;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
  color: #475569;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
}

.eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.24em;
  font-size: 0.82rem;
  color: #6b7280;
  margin-bottom: 12px;
}

.feature-card h3 {
  font-size: 1.35rem;
  color: #111827;
}

.feature-card p {
  margin: 12px 0 0;
  color: #475569;
  line-height: 1.7;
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
  .feature-grid {
    grid-template-columns: 1fr;
  }
}
</style>
