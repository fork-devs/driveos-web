import { describe, expect, it } from 'vitest';
import { WorkOrderDetailDto, WorkOrderDto, WorkOrderTaskDto } from './backend';
import { toTaskView } from './mappers';

const task: WorkOrderTaskDto = {
  id: 'task-1', serviceId: 'service-1', assignedMechanicId: 'mechanic-1', status: 'DOING',
  description: 'Revisar motor', price: 30, startedAt: null, completedAt: null, products: [], createdAt: '',
};

describe('toTaskView', () => {
  it('keeps the persisted work order diagnosis separate from the vehicle identity on the technician card', () => {
    const order: WorkOrderDetailDto = {
      orderId: 'order-1', number: 'OT-01', vehicleId: 'vehicle-1', diagnosis: 'Inspección registrada', tasks: [task],
    };
    expect(toTaskView(task, order, {})).toMatchObject({
      orderCode: 'OT-01', orderDiagnosis: 'Inspección registrada', vehicleId: 'vehicle-1', status: 'IN_PROGRESS',
    });
  });

  it('still maps the original work order contract when no diagnosis is recorded', () => {
    const order: WorkOrderDto = {
      id: 'order-1', appointmentId: null, branchId: 'branch-1', vehicleId: 'vehicle-1', customerId: 'customer-1',
      internalNumber: 7, formattedNumber: null, status: 'PENDING', diagnosticSummary: null, mileageIn: null,
      totalAmount: 0, tasks: [task], createdAt: '', updatedAt: '',
    };
    expect(toTaskView(task, order, {})).toMatchObject({ orderCode: 'OT-7', vehicleId: 'vehicle-1' });
    expect(toTaskView(task, order, {}).orderDiagnosis).toBeUndefined();
  });
});
