import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { TranslocoPipe } from '@jsverse/transloco';
import { TelemetryApi } from '../../domain/api';
import { AsyncStateComponent } from '../../shared/async-state.component';

@Component({
  selector: 'app-task-diagnostics',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AsyncStateComponent, DatePipe, TranslocoPipe],
  styles: `
    :host { display: grid; gap: 12px; border-top: 1px solid var(--line); padding-block: 16px; }
    h2, h3, p, ul { margin-block: 0 8px; }
    .scroll { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; text-align: left; white-space: nowrap; }
    th, td { padding: .5rem; border-block-end: 1px solid var(--line); }
  `,
  template: `
    <app-async-state [loading]="source.isLoading()" [error]="!!source.error()" (retry)="source.reload()">
      @if (source.hasValue()) {
        @let result = source.value();
        <h2>{{ 'app.tasks.diagnostics.automatic' | transloco }}</h2>
        @if (result.diagnostic; as diagnostic) {
          <p>{{ 'app.tasks.diagnostics.health' | transloco }} <strong>{{ diagnostic.overall_status }}</strong></p>
          @if (diagnostic.active_dtcs.length) {
            <p>DTC: {{ diagnostic.active_dtcs.join(', ') }}</p>
          }
          @if (diagnostic.active_alerts.length) {
            <ul>
              @for (alert of diagnostic.active_alerts; track alert.id) {
                <li>{{ alert.code }} ({{ alert.severity }}) · {{ alert.description }}</li>
              }
            </ul>
          }
        } @else {
          <p>{{ 'app.tasks.diagnostics.noDiagnosis' | transloco }}</p>
        }

        <h3>{{ 'app.tasks.diagnostics.order' | transloco }}</h3>
        <p>{{ orderDiagnosis() || ('app.tasks.diagnostics.noOrderDiagnosis' | transloco) }}</p>
        <p>{{ 'app.tasks.diagnostics.readOnly' | transloco }}</p>

        <h3>{{ 'app.tasks.diagnostics.history' | transloco }}</h3>
        @if (result.snapshots.length) {
          <div class="scroll">
            <table>
              <thead><tr>
                <th scope="col">{{ 'app.tasks.diagnostics.time' | transloco }}</th>
                <th scope="col">RPM</th>
                <th scope="col">km/h</th>
                <th scope="col">{{ 'app.tasks.diagnostics.coolant' | transloco }} (°C)</th>
                <th scope="col">{{ 'app.tasks.diagnostics.voltage' | transloco }} (V)</th>
              </tr></thead>
              <tbody>
                @for (snapshot of result.snapshots; track $index) {
                  <tr>
                    <td>{{ snapshot.time | date:'yyyy-MM-dd HH:mm:ss' }}</td>
                    <td>{{ snapshot.engine_rpm }}</td>
                    <td>{{ snapshot.speed_kmh }}</td>
                    <td>{{ snapshot.coolant_temp_c ?? '—' }}</td>
                    <td>{{ snapshot.battery_voltage ?? '—' }}</td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        } @else {
          <p>{{ 'app.tasks.diagnostics.noHistory' | transloco }}</p>
        }
      }
    </app-async-state>
  `,
})
export class TaskDiagnosticsComponent {
  private readonly api = inject(TelemetryApi);
  readonly vehicleId = input.required<string>();
  readonly orderDiagnosis = input<string>();

  protected readonly source = rxResource({
    params: () => this.vehicleId(),
    stream: ({ params }) => this.api.vehicleDiagnostics(params),
  });
}
