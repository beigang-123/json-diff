<template>
  <div v-if="diffResult" class="space-y-6 animate-fade-in">
    <!-- Stats -->
    <div class="card">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
          {{ t.results.title }}
        </h3>
        <div class="flex flex-wrap gap-3">
          <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
            🟢 {{ t.stats.added }}: {{ stats.added }}
          </span>
          <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400">
            🔴 {{ t.stats.removed }}: {{ stats.removed }}
          </span>
          <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400">
            🟡 {{ t.stats.modified }}: {{ stats.modified }}
          </span>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex flex-wrap gap-2 mt-4">
        <button
          @click="$emit('copy')"
          class="btn btn-secondary text-sm"
        >
          <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          {{ t.buttons.copyDiff }}
        </button>
        <button
          @click="$emit('download')"
          class="btn btn-secondary text-sm"
        >
          <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          {{ t.buttons.downloadDiff }}
        </button>
      </div>
    </div>

    <!-- Diff View -->
    <div v-if="diffLines.length > 0" class="card">
      <div class="diff-view max-h-[600px] overflow-y-auto">
        <div
          v-for="line in diffLines"
          :key="line.lineNumber"
          :class="[
            'diff-line',
            {
              'diff-line-added': line.type === 'added',
              'diff-line-removed': line.type === 'removed',
              'diff-line-modified': line.type === 'modified',
              'diff-line-unchanged': line.type === 'unchanged',
            }
          ]"
        >
          <span class="line-number text-gray-400 dark:text-gray-600 mr-4 select-none">
            {{ line.lineNumber }}
          </span>
          <span class="content flex-1 break-all">{{ line.content }}</span>
        </div>
      </div>
    </div>

    <!-- No Differences -->
    <div v-else class="card text-center py-12">
      <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <h3 class="mt-4 text-lg font-medium text-gray-900 dark:text-white">
        {{ t.results.identical }}
      </h3>
    </div>
  </div>

  <!-- Empty State -->
  <div v-else class="card text-center py-16">
    <svg class="mx-auto h-16 w-16 text-gray-300 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
    <h3 class="mt-4 text-lg font-medium text-gray-900 dark:text-white">
      {{ t.results.noDifferences }}
    </h3>
    <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">
      Enter two JSON documents to start comparing
    </p>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from '../composables/useI18n';

defineProps<{
  diffResult: any;
  diffLines: Array<{
    lineNumber: number;
    type: 'added' | 'removed' | 'modified' | 'unchanged';
    content: string;
    path?: string;
  }>;
  stats: {
    added: number;
    removed: number;
    modified: number;
  };
}>();

defineEmits<{
  'copy': [];
  'download': [];
}>();

const { t } = useI18n();
</script>
