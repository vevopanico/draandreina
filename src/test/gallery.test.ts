import { describe, expect, it } from 'vitest';
import { visibleResultCount } from '@/lib/gallery';

describe('Result gallery', () => {
  it('initially shows six of the eleven results', () => {
    expect(visibleResultCount(11, false)).toBe(6);
  });
  it('expands to all eleven results', () => {
    expect(visibleResultCount(11, true)).toBe(11);
  });
});