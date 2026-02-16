import * as jsondiffpatch from 'jsondiffpatch';
import { formatDiffToLines } from './format';

// Configure jsondiffpatch
const differ = jsondiffpatch.create({
  objectHash: (obj: any) => obj.id || obj._id || JSON.stringify(obj),
});

export interface DiffResult {
  delta: any;
  stats: {
    added: number;
    removed: number;
    modified: number;
  };
}

export function compareJson(jsonA: any, jsonB: any): DiffResult {
  try {
    const delta = jsondiffpatch.diff(jsonA, jsonB);

    if (!delta) {
      return {
        delta: null,
        stats: { added: 0, removed: 0, modified: 0 },
      };
    }

    const stats = calculateStats(delta);

    return {
      delta,
      stats,
    };
  } catch (error) {
    console.error('Error comparing JSON:', error);
    throw new Error('Failed to compare JSON');
  }
}

function calculateStats(delta: any): { added: number; removed: number; modified: number } {
  // Use formatDiffToLines to ensure stats match what's displayed
  const lines = formatDiffToLines(delta);

  let added = 0;
  let removed = 0;
  let modified = 0;

  lines.forEach((line) => {
    if (line.type === 'added') added++;
    else if (line.type === 'removed') removed++;
    else if (line.type === 'modified') modified++;
  });

  return { added, removed, modified };
}

export function formatDelta(delta: any): string {
  return JSON.stringify(delta, null, 2);
}

export function validateJson(jsonString: string): { valid: boolean; error?: string; data?: any } {
  try {
    const data = JSON.parse(jsonString);
    return { valid: true, data };
  } catch (error) {
    return {
      valid: false,
      error: error instanceof Error ? error.message : 'Invalid JSON',
    };
  }
}

export function formatJson(obj: any): string {
  return JSON.stringify(obj, null, 2);
}

export function downloadDiff(diff: any, filename: string = 'diff.json') {
  const blob = new Blob([JSON.stringify(diff, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    return false;
  }
}
