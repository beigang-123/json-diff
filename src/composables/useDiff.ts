import { ref, computed } from 'vue';
import { compareJson, validateJson, formatJson, downloadDiff, copyToClipboard } from '../utils/diff';
import { formatDiffToLines } from '../utils/format';

export function useDiff() {
  const jsonA = ref('');
  const jsonB = ref('');
  const errorA = ref('');
  const errorB = ref('');
  const diffResult = ref<any>(null);
  const isComparing = ref(false);

  const isValidA = computed(() => {
    if (!jsonA.value.trim()) return true;
    const result = validateJson(jsonA.value);
    return result.valid;
  });

  const isValidB = computed(() => {
    if (!jsonB.value.trim()) return true;
    const result = validateJson(jsonB.value);
    return result.valid;
  });

  const canCompare = computed(() => {
    const result = Boolean(
      isValidA.value &&
      isValidB.value &&
      jsonA.value.trim() &&
      jsonB.value.trim()
    );
    return result;
  });

  const diffLines = computed(() => {
    if (!diffResult.value?.delta) return [];
    return formatDiffToLines(diffResult.value.delta);
  });

  const stats = computed(() => {
    return diffResult.value?.stats || { added: 0, removed: 0, modified: 0 };
  });

  function validateInput(type: 'A' | 'B') {
    const json = type === 'A' ? jsonA.value : jsonB.value;
    const setError = type === 'A' ? (err: string) => (errorA.value = err) : (err: string) => (errorB.value = err);

    if (!json.trim()) {
      setError('');
      return;
    }

    const result = validateJson(json);
    if (!result.valid) {
      setError(result.error || 'Invalid JSON');
    } else {
      setError('');
    }
  }

  async function compare() {
    if (!canCompare.value) return;

    isComparing.value = true;

    try {
      const parsedA = JSON.parse(jsonA.value);
      const parsedB = JSON.parse(jsonB.value);

      const result = compareJson(parsedA, parsedB);
      diffResult.value = result;
    } catch (error) {
      console.error('Error during comparison:', error);
    } finally {
      isComparing.value = false;
    }
  }

  function swap() {
    const temp = jsonA.value;
    jsonA.value = jsonB.value;
    jsonB.value = temp;

    const tempError = errorA.value;
    errorA.value = errorB.value;
    errorB.value = tempError;

    // Clear diff result
    diffResult.value = null;
  }

  function clear() {
    jsonA.value = '';
    jsonB.value = '';
    errorA.value = '';
    errorB.value = '';
    diffResult.value = null;
  }

  function formatJsonA() {
    if (!jsonA.value.trim()) return;
    try {
      const parsed = JSON.parse(jsonA.value);
      jsonA.value = formatJson(parsed);
      errorA.value = '';
    } catch (error) {
      errorA.value = 'Invalid JSON';
    }
  }

  function formatJsonB() {
    if (!jsonB.value.trim()) return;
    try {
      const parsed = JSON.parse(jsonB.value);
      jsonB.value = formatJson(parsed);
      errorB.value = '';
    } catch (error) {
      errorB.value = 'Invalid JSON';
    }
  }

  async function copyDiff() {
    if (!diffResult.value?.delta) return false;
    return await copyToClipboard(JSON.stringify(diffResult.value.delta, null, 2));
  }

  function downloadResult() {
    if (!diffResult.value?.delta) return;
    downloadDiff(diffResult.value.delta, 'diff-result.json');
  }

  return {
    jsonA,
    jsonB,
    errorA,
    errorB,
    diffResult,
    isComparing,
    isValidA,
    isValidB,
    canCompare,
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
  };
}
