<template>
  <section id="buy" class="cta-strip reveal">
    <div>
      <h2>选择你的下一部 iPhone</h2>
      <p>立即选购并享受 Apple 旗舰体验。</p>
    </div>
    <router-link class="btn" to="/buy">购买 iPhone</router-link>
  </section>
</template>

<script>
export default {
  name: 'CtaStrip'
}
</script>

<style scoped>
.cta-strip {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  padding: 38px 36px;
  border-radius: 28px;
  background: #111827;
  color: #f8fafc;
}

.cta-strip h2 {
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: -0.015em;
}

.cta-strip p {
  margin-top: 10px;
  color: #cbd5e1;
  max-width: 520px;
  line-height: 1.75;
}

.btn {
  border: none;
  border-radius: 999px;
  cursor: pointer;
  font-weight: 600;
  padding: 14px 28px;
  transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease;
  text-decoration: none;
  color: #111827;
  background: #ffffff;
  display: inline-block;
}

.btn:hover {
  transform: translateY(-1px);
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
  .cta-strip {
    flex-direction: column;
    text-align: center;
  }
}
</style>
