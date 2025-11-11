import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { DatePicker } from 'primeng/datepicker';
import { PanelModule } from 'primeng/panel';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AgendaSharedService } from '../../../../shared/services/agenda-shared.service';
import { DateUtils } from '../../../../shared/utils/date-util';

@Component({
  selector: 'agenda-sidebar',
  standalone: true,
  imports: [DatePicker, PanelModule, CommonModule, FormsModule],
  templateUrl: './agenda-sidebar.component.html',
  styleUrls: ['./agenda-sidebar.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AgendaSidebarComponent  {
  // Mantemos apenas eventos; simplificamos o datepicker para seleção única.
  @Input() todayEvents: string[] = [];
  @Input() tomorrowEvents: string[] = [];
  selectedDate: Date | null = null;

  constructor(private stateService: AgendaSharedService) {}

  onDateSelect(date: Date) {
    if (!date) return;
    const week = DateUtils.getWeekNumber(date);
    this.stateService.setAgendaConfigState({ date, week });
  }
}
