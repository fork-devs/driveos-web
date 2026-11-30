import { describe, expect, it } from 'vitest';
import { createAlertDateRange } from './alert-date-range';

describe('createAlertDateRange', () => {
  it('includes the whole selected local day in its UTC range', () => {
    expect(createAlertDateRange('2026-11-30', '2026-11-30')).toEqual({
      since: new Date(2026, 10, 30, 0, 0, 0).toISOString(),
      until: new Date(2026, 10, 30, 23, 59, 59, 999).toISOString(),
    });
  });

  it('supports open-ended ranges', () => {
    expect(createAlertDateRange('', '2026-11-30')).toEqual({
      since: '',
      until: new Date(2026, 10, 30, 23, 59, 59, 999).toISOString(),
    });
    expect(createAlertDateRange('2026-11-30', '')?.until).toBe('');
    expect(createAlertDateRange('', '')).toEqual({ since: '', until: '' });
  });

  it('rejects inverted or malformed ranges', () => {
    expect(createAlertDateRange('2026-12-01', '2026-11-30')).toBeNull();
    expect(createAlertDateRange('invalid', '')).toBeNull();
    expect(createAlertDateRange('', 'invalid')).toBeNull();
  });
});
