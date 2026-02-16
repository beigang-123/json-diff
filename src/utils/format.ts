export interface DiffLine {
  lineNumber: number;
  type: 'added' | 'removed' | 'modified' | 'unchanged';
  content: string;
  path?: string;
}

export function formatDiffToLines(delta: any): DiffLine[] {
  const lines: DiffLine[] = [];
  let lineNumber = 1;

  if (!delta) {
    return lines;
  }

  function formatValue(value: any): string {
    if (value === null) return 'null';
    if (value === undefined) return 'undefined';
    if (typeof value === 'string') return `"${value}"`;
    if (typeof value === 'object') return JSON.stringify(value, null, 2);
    return String(value);
  }

  function traverse(obj: any, path: string = '', depth: number = 0) {
    if (typeof obj !== 'object' || obj === null) {
      lines.push({
        lineNumber: lineNumber++,
        type: 'modified',
        content: `${path}: ${formatValue(obj)}`,
        path,
      });
      return;
    }

    const indent = '  '.repeat(depth);

    if (Array.isArray(obj)) {
      // Handle array changes
      // jsondiffpatch uses special format: [oldValue, 0, 0] = removed, [0, newValue, 0] = added
      obj.forEach((item, index) => {
        if (item && typeof item === 'object' && Array.isArray(item) && item.length === 3) {
          const itemPath = path ? `${path}[${index}]` : `[${index}]`;

          // Check for added item: [0, newValue, 0]
          if (item[0] === 0 && item[1] !== 0 && item[2] === 0) {
            lines.push({
              lineNumber: lineNumber++,
              type: 'added',
              content: `${indent}+ ${itemPath}: ${formatValue(item[1])}`,
              path: itemPath,
            });
          }
          // Check for removed item: [oldValue, 0, 0]
          else if (item[0] !== 0 && item[1] === 0 && item[2] === 0) {
            lines.push({
              lineNumber: lineNumber++,
              type: 'removed',
              content: `${indent}- ${itemPath}: ${formatValue(item[0])}`,
              path: itemPath,
            });
          }
          // Check for moved item: [0, 0, 3]
          else if (item[0] === 0 && item[1] === 0 && item[2] === 3) {
            // Skip moved items
          }
        } else if (item && typeof item === 'object' && !Array.isArray(item)) {
          // Nested object in array
          const itemPath = path ? `${path}[${index}]` : `[${index}]`;
          traverse(item, itemPath, depth);
        } else if (Array.isArray(item) && item.length === 2) {
          // Modified array item - show as modified (yellow)
          const itemPath = path ? `${path}[${index}]` : `[${index}]`;
          lines.push({
            lineNumber: lineNumber++,
            type: 'modified',
            content: `${indent}~ ${itemPath}: ${formatValue(item[0])} → ${formatValue(item[1])}`,
            path: itemPath,
          });
        }
        // Primitive values in array are treated as unchanged context
      });
    } else {
      // Handle object changes
      Object.keys(obj).forEach((key) => {
        const value = obj[key];
        const keyPath = path ? `${path}.${key}` : key;

        if (key.startsWith('_')) {
          // Skip metadata keys
          return;
        }

        if (Array.isArray(value)) {
          if (value.length === 1) {
            // Added value: [newValue] - single element array means added
            lines.push({
              lineNumber: lineNumber++,
              type: 'added',
              content: `${indent}+ ${key}: ${formatValue(value[0])}`,
              path: keyPath,
            });
          } else if (value.length === 2) {
            // Modified value: [oldValue, newValue] - show as modified (yellow)
            lines.push({
              lineNumber: lineNumber++,
              type: 'modified',
              content: `${indent}~ ${key}: ${formatValue(value[0])} → ${formatValue(value[1])}`,
              path: keyPath,
            });
          } else if (value.length === 3) {
            // Deleted value: [oldValue, 0, 0]
            if (value[1] === 0 && value[2] === 0) {
              lines.push({
                lineNumber: lineNumber++,
                type: 'removed',
                content: `${indent}- ${key}: ${formatValue(value[0])}`,
                path: keyPath,
              });
            }
            // Added value: [0, newValue, 0] (for array items)
            else if (value[0] === 0 && value[1] !== 0 && value[2] === 0) {
              lines.push({
                lineNumber: lineNumber++,
                type: 'added',
                content: `${indent}+ ${key}: ${formatValue(value[1])}`,
                path: keyPath,
              });
            }
          }
        } else if (typeof value === 'object' && value !== null) {
          // Check if object is empty or only has metadata keys
          const objectKeys = Object.keys(value).filter(k => !k.startsWith('_'));
          if (objectKeys.length === 0) {
            // Empty object or only metadata - this is an added object
            lines.push({
              lineNumber: lineNumber++,
              type: 'added',
              content: `${indent}+ ${key}: {}`,
              path: keyPath,
            });
          } else {
            lines.push({
              lineNumber: lineNumber++,
              type: 'unchanged',
              content: `${indent}${key}:`,
              path: keyPath,
            });
            traverse(value, keyPath, depth + 1);
          }
        } else {
          // New field (primitive value) - mark as added
          lines.push({
            lineNumber: lineNumber++,
            type: 'added',
            content: `${indent}+ ${key}: ${formatValue(value)}`,
            path: keyPath,
          });
        }
      });
    }
  }

  traverse(delta);

  return lines;
}

export function truncateText(text: string, maxLength: number = 100): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}
