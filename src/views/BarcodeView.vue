<template>
  <section class="page-shell">
    <div class="panel">
      <p class="eyebrow">字母编码转换</p>
      <h1>输入字母后自动生成编码与条形码</h1>
      <p class="intro">字母不区分大小写，按 A=1、B=2、...Z=26 进行转换；数字会原样保留。</p>

      <label class="field-label" for="inputText">待转换内容</label>
      <textarea
        id="inputText"
        v-model="inputText"
        rows="2"
        placeholder="例如：A1b2C"
        aria-describedby="barcode-hint"
      />

      <div class="actions">
        <button
          class="btn btn-primary"
          type="button"
          :disabled="!encodedText.trim()"
          aria-label="复制编码结果"
          @click="copyResult"
        >
          一键复制编码
        </button>
        <button
          class="btn btn-secondary"
          type="button"
          :disabled="!inputText.trim()"
          aria-label="清空输入内容"
          @click="clearInput"
        >
          清空输入
        </button>
      </div>

      <div class="result-card">
        <p class="result-label">转换结果</p>
        <p
          class="result-text"
          :class="{ 'result-text--empty': !encodedText.trim() }"
          role="status"
          aria-live="polite"
        >
          {{ encodedText.trim() || '输入内容后，结果会在这里显示。' }}
        </p>
      </div>

      <div class="barcode-card">
        <p class="result-label">条形码预览</p>
        <div class="barcode-wrapper">
          <svg
            ref="barcodeRef"
            class="barcode-box"
            role="img"
            :aria-label="'条形码：' + (encodedText.trim() || '等待生成')"
          />
          <p v-if="barcodeError" class="barcode-error" role="alert">
            {{ barcodeError }}
          </p>
        </div>
      </div>

      <p id="barcode-hint" class="hint">示例：A1b2C → 11223</p>

      <Transition name="toast">
        <p v-if="toastVisible" class="toast" role="status" aria-live="assertive">
          {{ toastMessage }}
        </p>
      </Transition>
    </div>
  </section>
</template>

<script>
import JsBarcode from 'jsbarcode'

/** 条形码格式 */
const BARCODE_FORMAT = 'CODE128'

/** 条形码渲染配置常量 */
const BARCODE_OPTIONS = {
  format: BARCODE_FORMAT,
  width: 2,
  height: 60,
  displayValue: true,
  fontSize: 14,
  margin: 10
}

/** Toast 显示时长 (ms) */
const TOAST_DURATION = 2000

/**
 * 将单个字符转换为数字编码
 * A-Z → 1-26，a-z → 1-26，数字和其他字符原样保留
 * @param {string} char - 单个字符
 * @returns {string} 转换后的编码
 */
function convertChar(char) {
  const code = char.charCodeAt(0)
  if (code >= 65 && code <= 90) {
    return String(code - 64)
  }
  if (code >= 97 && code <= 122) {
    return String(code - 96)
  }
  return char
}

/**
 * 将输入文本编码为数字串
 * @param {string} text - 输入文本
 * @returns {string} 编码结果
 */
function encodeText(text) {
  return text
    .split('')
    .map(convertChar)
    .join('')
}

/**
 * 将文本复制到剪贴板（含 fallback 兼容 HTTP/旧浏览器）
 * @param {string} text - 要复制的文本
 * @returns {Promise<boolean>} 是否成功
 */
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    try {
      const textarea = document.createElement('textarea')
      textarea.value = text
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      textarea.style.pointerEvents = 'none'
      document.body.appendChild(textarea)
      textarea.select()
      const ok = document.execCommand('copy')
      textarea.remove()
      return ok
    } catch {
      return false
    }
  }
}

export default {
  name: 'BarcodeView',

  data() {
    return {
      inputText: 'A1b2C',
      copyStatus: 'idle',
      toastVisible: false,
      toastMessage: '',
      barcodeError: ''
    }
  },

  computed: {
    encodedText() {
      return encodeText(this.inputText)
    }
  },

  watch: {
    encodedText: {
      handler() {
        this.renderBarcode()
      },
      immediate: true
    }
  },

  methods: {
    renderBarcode() {
      const svg = this.$refs.barcodeRef
      if (!svg) return

      svg.innerHTML = ''
      this.barcodeError = ''

      const value = this.encodedText.trim()
      if (!value) return

      try {
        JsBarcode(svg, value, BARCODE_OPTIONS)
      } catch (error) {
        console.error('条形码生成失败:', error)
        this.barcodeError = '条形码生成失败，请检查输入内容。'
      }
    },

    clearInput() {
      this.inputText = ''
      this.copyStatus = 'idle'
    },

    showToast(message) {
      this.toastMessage = message
      this.toastVisible = true
      clearTimeout(this._toastTimer)
      this._toastTimer = setTimeout(() => {
        this.toastVisible = false
      }, TOAST_DURATION)
    },

    async copyResult() {
      const text = this.encodedText.trim()
      if (!text) return

      const ok = await copyToClipboard(text)
      if (ok) {
        this.copyStatus = 'success'
        this.showToast('编码已复制到剪贴板')
      } else {
        this.copyStatus = 'fail'
        this.showToast('复制失败，请手动选择复制')
      }
    }
  },

  beforeUnmount() {
    clearTimeout(this._toastTimer)
  }
}
</script>

<style scoped>
.page-shell {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 32px 20px 60px;
}

.panel {
  width: 100%;
  max-width: 920px;
  background: #ffffff;
  border-radius: 28px;
  padding: 32px;
  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.08);
}

.eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.24em;
  font-size: 0.78rem;
  color: #6b7280;
}

h1 {
  font-size: clamp(2rem, 5vw, 3rem);
  line-height: 1.08;
  margin: 10px 0 12px;
}

.intro {
  color: #4b5563;
  line-height: 1.7;
  margin-bottom: 20px;
}

.field-label,
.result-label {
  display: inline-block;
  font-size: 0.95rem;
  font-weight: 600;
  color: #111827;
  margin-bottom: 8px;
}

textarea {
  width: 100%;
  border: 1px solid #d1d5db;
  border-radius: 18px;
  padding: 14px 16px;
  font-size: 1rem;
  resize: none;
  background: #f9fafb;
  color: #111827;
  box-sizing: border-box;
}

textarea:focus {
  outline: none;
  border-color: #111827;
  box-shadow: 0 0 0 3px rgba(17, 24, 39, 0.12);
}

.actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 16px;
}

.btn {
  border: none;
  border-radius: 999px;
  padding: 12px 18px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.15s ease;
}

.btn:hover { transform: translateY(-1px); }

.btn-primary { background: #2563eb; color: #fff; }
.btn-secondary { background: #e5e7eb; color: #111827; }

.btn:disabled { opacity: 0.45; cursor: not-allowed; }



.result-card,
.barcode-card {
  margin-top: 18px;
  border-radius: 22px;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  padding: 16px;
}

.result-text {
  color: #111827;
  font-size: 1.05rem;
  line-height: 1.7;
  word-break: break-word;
}

.result-text--empty {
  color: #9ca3af;
}

.barcode-wrapper {
  min-height: 90px;
}

.barcode-box {
  width: 100%;
}

.barcode-error {
  color: #dc2626;
  font-size: 0.9rem;
  margin-top: 0.5rem;
}

.hint {
  margin-top: 10px;
  color: #6b7280;
  font-size: 0.95rem;
}

.toast {
  position: fixed;
  bottom: 32px;
  left: 50%;
  transform: translateX(-50%);
  background: #111827;
  color: #fff;
  padding: 12px 24px;
  border-radius: 999px;
  font-size: 0.95rem;
  font-weight: 500;
  box-shadow: 0 8px 24px rgba(0,0,0,0.2);
  z-index: 1000;
  pointer-events: none;
}

.toast-enter-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.toast-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.toast-enter-from {
  opacity: 0;
  transform: translateX(-50%) translateY(12px);
}
.toast-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(12px);
}

@media (max-width: 480px) {
  .page-shell {
    padding: 20px 12px 40px;
  }
  .panel {
    padding: 20px;
    border-radius: 20px;
  }
}
</style>
