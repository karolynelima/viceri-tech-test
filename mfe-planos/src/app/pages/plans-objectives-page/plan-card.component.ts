import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { PlanMain } from '../../shared/classes/planMain';

@Component({
  selector: 'app-plan-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './plan-card.component.html',
  styleUrl: './plan-card.component.scss',
})
export class PlanCardComponent {
  @Input() plan!: PlanMain;

  get objectivesCount(): number {
    return this.plan?.objetivos?.length || 0;
  }

  get problemsCount(): number {
    return this.plan?.objetivos?.reduce((sum, o) => sum + (o.problemas?.length || 0), 0) || 0;
  }

  get actionsCount(): number {
    return this.plan?.objetivos?.reduce(
      (sum, o) =>
        sum +
        (o.problemas?.reduce((sumP, p) => sumP + (p.acoes?.length || 0), 0) || 0),
      0
    ) || 0;
  }
}


