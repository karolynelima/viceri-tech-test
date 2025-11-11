import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgendaEvento } from '../../../../shared/classes/agenda-evento';

@Component({
  selector: 'agenda-event-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './agenda-event-card.component.html',
  styleUrls: ['./agenda-event-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AgendaEventCardComponent {
  @Input() evento!: AgendaEvento;
}
