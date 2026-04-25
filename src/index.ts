import { DeepMap } from "deep-equality-data-structures";

export function mergeItems<T1, T2, TKey, TCombined>(
  arr1: T1[],
  arr2: T2[],
  getKey1: (item: NoInfer<T1>) => TKey,
  getKey2: (item: NoInfer<T2>) => NoInfer<TKey>,
  merge: (item1: NoInfer<T1>, item2: NoInfer<T2> | undefined) => TCombined
): TCombined[] {
  const map = new DeepMap<TKey, T2>();

  for (const item of arr2) {
    map.set(getKey2(item), item);
  }

  return arr1.map((item) => merge(item, map.get(getKey1(item))));
}
