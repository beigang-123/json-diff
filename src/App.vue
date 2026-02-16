<template>
  <div id="app" class="min-h-screen flex flex-col">
    <Header />

    <main class="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
      <!-- JSON Input Section -->
      <section class="mb-8">
        <JsonInput
          v-model:modelValueA="jsonA"
          v-model:modelValueB="jsonB"
          :errorA="errorA"
          :errorB="errorB"
          :canCompare="canCompare"
          :isComparing="isComparing"
          :sizeA="sizeA"
          :sizeB="sizeB"
          @validate="validateInput"
          @compare="compare"
          @swap="swap"
          @clear="clear"
          @format="handleFormat"
          @upload="handleUpload"
          @loadSample="loadSample"
        />
      </section>

      <!-- Diff Results Section -->
      <section>
        <DiffResult
          :diffResult="diffResult"
          :diffLines="diffLines"
          :stats="stats"
          @copy="handleCopy"
          @download="handleDownload"
        />
      </section>

      <!-- Toast Notification -->
      <transition
        enter-active-class="transition ease-out duration-300"
        enter-from-class="transform opacity-0 translate-y-2"
        enter-to-class="transform opacity-100 translate-y-0"
        leave-active-class="transition ease-in duration-200"
        leave-from-class="transform opacity-100 translate-y-0"
        leave-to-class="transform opacity-0 translate-y-2"
      >
        <div
          v-if="toast.show"
          class="fixed bottom-4 right-4 px-4 py-3 rounded-xl shadow-lg z-50"
          :class="toast.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'"
        >
          {{ toast.message }}
        </div>
      </transition>
    </main>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import Header from './components/Header.vue';
import JsonInput from './components/JsonInput.vue';
import DiffResult from './components/DiffResult.vue';
import Footer from './components/Footer.vue';
import { useDiff } from './composables/useDiff';
import { validateJson } from './utils/diff';
import { formatFileSize } from './utils/format';
import { sampleJsonA, sampleJsonB } from './utils/samples';
import { useI18n } from './composables/useI18n';

const {
  jsonA,
  jsonB,
  errorA,
  errorB,
  diffResult,
  isComparing,
  canCompare: canCompareRef,
  diffLines,
  stats,
  validateInput,
  compare,
  swap,
  clear,
  formatJsonA,
  formatJsonB,
  copyDiff,
  downloadResult,
} = useDiff();

// 确保 canCompare 总是布尔值
const canCompare = computed(() => Boolean(canCompareRef.value));

const { t } = useI18n();

const sizeA = computed(() => {
  if (!jsonA.value) return '';
  const bytes = new Blob([jsonA.value]).size;
  return formatFileSize(bytes);
});

const sizeB = computed(() => {
  if (!jsonB.value) return '';
  const bytes = new Blob([jsonB.value]).size;
  return formatFileSize(bytes);
});

const toast = ref({
  show: false,
  message: '',
  type: 'success' as 'success' | 'error',
});

function showToast(message: string, type: 'success' | 'error' = 'success') {
  toast.value = { show: true, message, type };
  setTimeout(() => {
    toast.value.show = false;
  }, 3000);
}

function handleFormat(type: 'A' | 'B') {
  if (type === 'A') {
    formatJsonA();
  } else {
    formatJsonB();
  }
  showToast(t.value.toasts.formatted);
}

function handleUpload(event: Event, type: 'A' | 'B') {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0];

  if (!file) return;

  // Check file size (100KB limit)
  if (file.size > 100 * 1024) {
    showToast(t.value.toasts.fileSizeError, 'error');
    return;
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    const content = e.target?.result as string;

    // Validate JSON
    const result = validateJson(content);
    if (!result.valid) {
      showToast(result.error || t.value.errors.invalidJson, 'error');
      return;
    }

    if (type === 'A') {
      jsonA.value = JSON.stringify(result.data, null, 2);
      validateInput('A');
    } else {
      jsonB.value = JSON.stringify(result.data, null, 2);
      validateInput('B');
    }

    showToast(t.value.toasts.fileLoaded);
  };

  reader.readAsText(file);
  target.value = ''; // Reset file input
}

function loadSample() {
  jsonA.value = JSON.stringify(sampleJsonA, null, 2);
  jsonB.value = JSON.stringify(sampleJsonB, null, 2);
  errorA.value = '';
  errorB.value = '';
  diffResult.value = null;
  showToast(t.value.toasts.sampleLoaded);
}

async function handleCopy() {
  const success = await copyDiff();
  if (success) {
    showToast(t.value.toasts.copied);
  } else {
    showToast(t.value.toasts.copyFailed, 'error');
  }
}

function handleDownload() {
  downloadResult();
  showToast(t.value.toasts.downloadStarted);
}
</script>
