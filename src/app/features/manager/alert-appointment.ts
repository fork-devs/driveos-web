export function createAlertAppointmentRequest(
  branchId: string,
  start: string,
  minutes: number,
  bay: string,
  technician: string,
) {
  const startTime = new Date(start).getTime();
  const bayNumber = Number(bay);
  if (!branchId || !Number.isFinite(startTime) || !Number.isInteger(minutes) || minutes < 15 ||
      minutes > 480 || !Number.isInteger(bayNumber) || bayNumber < 1 || !technician) {
    return null;
  }

  return {
    branch_id: branchId,
    scheduled_start: new Date(startTime).toISOString(),
    scheduled_end: new Date(startTime + minutes * 60_000).toISOString(),
    bay_number: bayNumber,
    technician_id: technician,
  };
}
