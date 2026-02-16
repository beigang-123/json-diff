<template>
  <footer class="border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 mt-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Copyright -->
      <div class="text-center text-xs text-gray-400 dark:text-gray-500">
        © {{ new Date().getFullYear() }} JSON Diff Tool. All rights reserved.
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { useI18n } from '../composables/useI18n';

const { t } = useI18n();
</script>
