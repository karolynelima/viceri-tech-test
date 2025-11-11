import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgendaEvento } from '../../../../shared/classes/agenda-evento';
import { AgendaEventCardComponent } from '../agenda-event-card/agenda-event-card.component';

@Component({
  selector: 'agenda-day-view',
  standalone: true,
  imports: [CommonModule, AgendaEventCardComponent],
  templateUrl: './agenda-day-view.component.html',
  styleUrls: ['./agenda-day-view.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AgendaDayViewComponent {
  @Input() agendaList: AgendaEvento[] = [];
  @Input() day: Date = new Date();
  // Altura controlada pelo wrapper usando CSS.

  hours = Array.from({ length: 24 }, (_, i) => i);
  now = new Date();
  get showNowLine(): boolean {
    return this.isSameDay(this.now, this.day);
  }
  get currentHour(): number { return this.now.getHours(); }

  get dayLabel(): string {
    return this.day.toLocaleDateString(undefined, {
      weekday: 'long',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  }

  eventAt(hour: number): AgendaEvento | undefined {
    return this.agendaList.find(
      (e) =>
        e.hora === hour &&
        e.data.getDate() === this.day.getDate() &&
        e.data.getMonth() === this.day.getMonth() &&
        e.data.getFullYear() === this.day.getFullYear()
    );
  }

  isSameDay(a: Date, b: Date) {
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  }
}
