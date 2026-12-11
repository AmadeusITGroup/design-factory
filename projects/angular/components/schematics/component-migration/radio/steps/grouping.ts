import { LegacyValueBinding } from '../../shared/legacy-value-binding';
import { NameBinding } from '../../shared/legacy-item-attributes';

export function getRadioChannelKeys(nameBinding: NameBinding | null, binding: LegacyValueBinding | null): string[] {
  const keys: string[] = [];
  if (nameBinding) {
    keys.push(`name:${nameBinding.kind}:${nameBinding.value}`);
  }
  if (binding) {
    switch (binding.kind) {
      case 'formField':
        keys.push(`formField:${binding.modelExpression}`);
        break;
      case 'formControl':
        keys.push(`formControl:${binding.modelExpression}`);
        break;
      case 'formControlName':
        keys.push(`formControlName:${binding.syntax ?? 'static'}:${binding.modelExpression}`);
        break;
      case 'ngModel':
        keys.push(`ngModel:${binding.modelExpression}`);
        break;
      case 'checkedComparison':
        keys.push(`checkedOperand:${binding.leftExpression}`);
        keys.push(`checkedOperand:${binding.rightExpression}`);
        break;
    }
  }
  return keys;
}

/** Partitions values into groups whose channel keys have a transitive match. */
export function groupBySharedChannel<T>(values: T[], getKeys: (value: T) => string[]): T[][] {
  const parents = values.map((_, index) => index);

  function find(index: number): number {
    if (parents[index] === index) {
      return index;
    }
    parents[index] = find(parents[index]);
    return parents[index];
  }

  function union(left: number, right: number) {
    const leftRoot = find(left);
    const rightRoot = find(right);
    if (leftRoot !== rightRoot) {
      parents[leftRoot] = rightRoot;
    }
  }

  const firstByKey = new Map<string, number>();
  values.forEach((value, index) => {
    for (const key of getKeys(value)) {
      const firstIndex = firstByKey.get(key);
      if (firstIndex === undefined) {
        firstByKey.set(key, index);
      } else {
        union(firstIndex, index);
      }
    }
  });

  const groups = new Map<number, T[]>();
  values.forEach((value, index) => {
    const root = find(index);
    const group = groups.get(root) ?? [];
    group.push(value);
    groups.set(root, group);
  });
  return [...groups.values()];
}
