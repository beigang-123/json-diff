<template>
  <div class="space-y-6">
    <!-- Input Panels -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- JSON A Input -->
      <div class="card">
        <div class="flex items-center justify-between mb-4">
          <label class="text-sm font-medium text-gray-700 dark:text-gray-300">
            {{ t.jsonA }}
          </label>
          <div class="flex items-center space-x-2">
            <button
              @click="$emit('format', 'A')"
              class="btn-ghost px-2 py-1 rounded text-xs"
              :title="t.format"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7" />
              </svg>
            </button>
            <label class="btn-ghost px-2 py-1 rounded text-xs cursor-pointer">
              <input
                type="file"
                accept=".json"
                @change="$emit('upload', $event, 'A')"
                class="hidden"
              />
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
            </label>
          </div>
        </div>
        <textarea
          :value="modelValueA"
          @input="handleInputA"
          :placeholder="`${t.paste} ${t.jsonA}`"
          class="input-field min-h-[300px] font-mono text-sm resize-none"
          :class="{ 'border-red-500': errorA }"
        />
        <div v-if="errorA" class="mt-2 text-sm text-red-600 dark:text-red-400">
          {{ errorA }}
        </div>
        <div v-if="sizeA" class="mt-2 text-xs text-gray-500 dark:text-gray-400">
          {{ t.fileSize }}: {{ sizeA }}
        </div>
      </div>

      <!-- JSON B Input -->
      <div class="card">
        <div class="flex items-center justify-between mb-4">
          <label class="text-sm font-medium text-gray-700 dark:text-gray-300">
            {{ t.jsonB }}
          </label>
          <div class="flex items-center space-x-2">
            <button
              @click="$emit('format', 'B')"
              class="btn-ghost px-2 py-1 rounded text-xs"
              :title="t.format"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7" />
              </svg>
            </button>
            <label class="btn-ghost px-2 py-1 rounded text-xs cursor-pointer">
              <input
                type="file"
                accept=".json"
                @change="$emit('upload', $event, 'B')"
                class="hidden"
              />
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
            </label>
          </div>
        </div>
        <textarea
          :value="modelValueB"
          @input="handleInputB"
          :placeholder="`${t.paste} ${t.jsonB}`"
          class="input-field min-h-[300px] font-mono text-sm resize-none"
          :class="{ 'border-red-500': errorB }"
        />
        <div v-if="errorB" class="mt-2 text-sm text-red-600 dark:text-red-400">
          {{ errorB }}
        </div>
        <div v-if="sizeB" class="mt-2 text-xs text-gray-500 dark:text-gray-400">
          {{ t.fileSize }}: {{ sizeB }}
        </div>
      </div>
    </div>

    <!-- Action Buttons -->
    <div class="flex flex-wrap items-center justify-center gap-3">
      <button
        @click="$emit('compare')"
        :disabled="!safeCanCompare"
        class="btn btn-primary px-6 py-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span v-if="isComparing" class="flex items-center">
          <svg class="animate-spin -ml-1 mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          {{ t.compare }}...
        </span>
        <span v-else>{{ t.compare }}</span>
      </button>

      <button
        @click="$emit('swap')"
        :disabled="!modelValueA && !modelValueB"
        class="btn btn-secondary"
        :title="t.swap"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
        </svg>
        <span class="hidden sm:inline ml-2">{{ t.swap }}</span>
      </button>

      <button
        @click="$emit('clear')"
        :disabled="!modelValueA && !modelValueB"
        class="btn btn-secondary"
        :title="t.clear"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
        <span class="hidden sm:inline ml-2">{{ t.clear }}</span>
      </button>

      <button
        @click="$emit('loadSample')"
        class="btn btn-ghost"
        :title="t.loadSample"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <span class="hidden sm:inline ml-2">{{ t.loadSample }}</span>
      </button>
    </div>

    <!-- Upload Limit Notice -->
    <div class="text-center text-xs text-gray-500 dark:text-gray-400">
      {{ t.uploadLimit }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from '../composables/useI18n';

const props = defineProps<{
  modelValueA: string;
  modelValueB: string;
  errorA?: string;
  errorB?: string;
  canCompare: boolean;
  isComparing: boolean;
  sizeA?: string;
  sizeB?: string;
}>();

const emit = defineEmits<{
  'update:modelValueA': [value: string];
  'update:modelValueB': [value: string];
  'validate': [type: 'A' | 'B'];
  'compare': [];
  'swap': [];
  'clear': [];
  'format': [type: 'A' | 'B'];
  'upload': [event: Event, type: 'A' | 'B'];
  'loadSample': [];
}>();

const { t } = useI18n();

// 确保 canCompare 总是布尔值（添加类型安全）
const safeCanCompare = computed(() => {
  return typeof props.canCompare === 'boolean' ? props.canCompare : false;
});

function handleInputA(event: Event) {
  const target = event.target as HTMLTextAreaElement;
  emit('update:modelValueA', target.value);
  emit('validate', 'A');
}

function handleInputB(event: Event) {
  const target = event.target as HTMLTextAreaElement;
  emit('update:modelValueB', target.value);
  emit('validate', 'B');
}
</script>
