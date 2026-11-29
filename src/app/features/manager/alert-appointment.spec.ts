import { describe, expect, it } from 'vitest';
import { createAlertAppointmentRequest } from './alert-appointment';

describe('createAlertAppointmentRequest', () => {
  const start = '2026-11-30T10:30:00-05:00';

  it('builds the same booking payload when the same slot is retried', () => {
    const initial = createAlertAppointmentRequest('branch-id', start, 90, '2', 'technician-id');

    expect(initial).toEqual({
      branch_id: 'branch-id',
      scheduled_start: '2026-11-30T15:30:00.000Z',
      scheduled_end: '2026-11-30T17:00:00.000Z',
      bay_number: 2,
      technician_id: 'technician-id',
    });
    expect(createAlertAppointmentRequest('branch-id', start, 90, '2', 'technician-id')).toEqual(initial);
  });

  it('rejects bookings without each resource or with an invalid time', () => {
    expect(createAlertAppointmentRequest('', start, 90, '2', 'technician-id')).toBeNull();
    expect(createAlertAppointmentRequest('branch-id', start, 90, '0', 'technician-id')).toBeNull();
    expect(createAlertAppointmentRequest('branch-id', start, 90, '2', '')).toBeNull();
    expect(createAlertAppointmentRequest('branch-id', 'invalid', 90, '2', 'technician-id')).toBeNull();
    expect(createAlertAppointmentRequest('branch-id', start, 10, '2', 'technician-id')).toBeNull();
  });
});
