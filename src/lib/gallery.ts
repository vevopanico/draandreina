export const INITIAL_RESULT_COUNT = 6;
export function visibleResultCount(total: number, expanded: boolean) {
  return expanded ? total : Math.min(total, INITIAL_RESULT_COUNT);
}