import { ChangeDetectionStrategy, Component, EventEmitter, Output } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { DropdownModule } from 'primeng/dropdown';
import { FormsModule } from '@angular/forms';

interface ViewOption { label: string; value: 'month' | 'week' | 'day'; }

@Component({
  selector: 'agenda-header',
  standalone: true,
  imports: [ButtonModule, DropdownModule, FormsModule],
  templateUrl: './agenda-header.component.html',
  styleUrls: ['./agenda-header.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AgendaHeaderComponent {
  @Output() changeMonth = new EventEmitter<Date>();
  @Output() openCreate = new EventEmitter<void>();
  @Output() changeView = new EventEmitter<ViewOption['value']>();

  monthSelector: Date = new Date();
  viewOptions: ViewOption[] = [
    { label: 'Mês', value: 'month' },
    {label: 'Semana', value: 'week' },
    { label: 'Dia', value: 'day' },
  ];
  currentView: ViewOption = this.viewOptions[0]; // default month view

  get monthYearLabel(): string {
    const formatter = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' });
    const txt = formatter.format(this.monthSelector);
    // Capitalizar primeira letra (alguns navegadores já fazem)
    return txt.charAt(0).toUpperCase() + txt.slice(1);
  }

  // Permite futura navegação de meses (ex: setas) sem datepicker
  addMonths(delta: number) {
    const d = new Date(this.monthSelector);
    d.setMonth(d.getMonth() + delta);
    this.monthSelector = d;
    this.changeMonth.emit(d);
  }

  onChangeView(v: ViewOption) {
    this.currentView = v;
    this.changeView.emit(v.value);
  }
}
