export function createAlertDateRange(since: string, until: string) {
  const start = since ? new Date(since + 'T00:00:00') : null;
  const end = until ? new Date(until + 'T23:59:59.999') : null;

  if ((start && !Number.isFinite(start.getTime())) ||
      (end && !Number.isFinite(end.getTime())) ||
      (start && end && start > end)) {
    return null;
  }

  return {
    since: start?.toISOString() ?? '',
    until: end?.toISOString() ?? '',
  };
}
