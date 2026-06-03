import { Component, Input } from '@angular/core';
import { StatusPipe } from '../pipes/status.pipe';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  imports: [StatusPipe],
  template: `<span [class]="'badge badge--' + status.toLowerCase()">{{status | statusPipe}}</span>`,
  styles: [`
    .badge { padding: 2px 8px; border-radius: 4px; font-size: 0.8rem; }
    .badge--approved { background: #d4edda; color: #155724; }
    .badge--rejected { background: #f8d7da; color: #721c24; }
    .badge--pending_manager_approval,
    .badge--pending_hr_validation,
    .badge--pending_balance_check { background: #fff3cd; color: #856404; }
  `]
})
export class StatusBadgeComponent {
  @Input() status = '';
}
