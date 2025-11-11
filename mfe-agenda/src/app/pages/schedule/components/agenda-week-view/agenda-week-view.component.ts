import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { AgendaEvento } from '../../../../shared/classes/agenda-evento';
import { AgendaEventCardComponent } from '../agenda-event-card/agenda-event-card.component';

@Component({
  selector: 'agenda-week-view',
  standalone: true,
  imports: [CommonModule, TableModule, AgendaEventCardComponent],
  templateUrl: './agenda-week-view.component.html',
  styleUrls: ['./agenda-week-view.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AgendaWeekViewComponent {
  @Input() agendaList: AgendaEvento[] = [];
  @Input() monthWeekDays: (number | null)[] = [];

  weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab'];
  dayIndexes = [0, 1, 2, 3, 4, 5, 6];
  hours = Array.from({ length: 24 }, (_, i) => ({ hour: i }));

  getEvento(hora: number, diaSemana: number) {
    return this.agendaList.find(
      (e) =>
        e.hora === hora &&
        e.diaSemana === diaSemana &&
        this.monthWeekDays.some((d) => e.diaMes == d)
    );
  }

  // Acessibilidade: ativa célula com teclado, caso exista evento naquele slot.
  onCellKeyActivate(dayIndex: number, hour: number) {
    const ev = this.getEvento(hour, dayIndex);
    if (!ev) return;
    // No futuro, poderíamos abrir detalhes do evento.
    // Por enquanto, não há ação adicional além de focar o card se existir.
    // Este método existe para satisfazer os bindings (keydown) e manter extensibilidade.
  }
}
