import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgendaEvento } from '../../../../shared/classes/agenda-evento';

@Component({
  selector: 'agenda-month-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './agenda-month-view.component.html',
  styleUrls: ['./agenda-month-view.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AgendaMonthViewComponent {
  @Input() agendaList: AgendaEvento[] = [];
  @Input() month: Date = new Date();
  // Altura passa a ser controlada pelo container; sem binding.
  @Output() selectDay = new EventEmitter<Date>();

  readonly weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab'];

  // Estrutura de cada célula do calendário
  get monthCells(): { dayNumber: number | null; inMonth: boolean; isToday: boolean; date?: Date }[] {
    const year = this.month.getFullYear();
    const m = this.month.getMonth();
    const firstWeekday = new Date(year, m, 1).getDay(); // 0 = Dom
    const totalDays = new Date(year, m + 1, 0).getDate();
    const today = new Date();

    const cells: { dayNumber: number | null; inMonth: boolean; isToday: boolean; date?: Date }[] = [];

    // Espaços antes do primeiro dia
    for (let i = 0; i < firstWeekday; i++) {
      cells.push({ dayNumber: null, inMonth: false, isToday: false });
    }

    // Dias do mês
    for (let d = 1; d <= totalDays; d++) {
      const date = new Date(year, m, d);
      const isToday =
        date.getDate() === today.getDate() &&
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear();
      cells.push({ dayNumber: d, inMonth: true, isToday, date });
    }

    // Completa a última semana
    const used = cells.length;
    const remainder = used % 7;
    if (remainder !== 0) {
      for (let i = 0; i < 7 - remainder; i++) {
        cells.push({ dayNumber: null, inMonth: false, isToday: false });
      }
    }

    // Garante 6 linhas (42 células) para layout estável
    if (cells.length < 42) {
      const extra = 42 - cells.length;
      for (let i = 0; i < extra; i++) {
        cells.push({ dayNumber: null, inMonth: false, isToday: false });
      }
    }

    return cells;
  }

  eventsForCell(cell: { dayNumber: number | null; inMonth: boolean }): AgendaEvento[] {
    if (!cell.inMonth || !cell.dayNumber) return [];
    return this.agendaList.filter(
      (e) => e.diaMes === cell.dayNumber && e.mes === this.month.getMonth()
    );
  }

  onSelectCell(cell: { dayNumber: number | null; inMonth: boolean; date?: Date }) {
    if (!cell.inMonth || !cell.date) return;
    this.selectDay.emit(cell.date);
  }

  ariaLabelForCell(cell: { dayNumber: number | null; inMonth: boolean; isToday: boolean; date?: Date }): string | null {
    if (!cell.inMonth || !cell.dayNumber) return null;
    const parts: string[] = [];
    if (cell.isToday) parts.push('Hoje');
    // Dia e mês extenso para acessibilidade
    if (cell.date) {
      const formatter = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
      parts.push(formatter.format(cell.date));
    } else {
      parts.push(`Dia ${cell.dayNumber}`);
    }
    const evCount = this.eventsForCell(cell).length;
    if (evCount > 0) parts.push(evCount === 1 ? '1 evento' : `${evCount} eventos`);
    return parts.join(' - ');
  }
}
