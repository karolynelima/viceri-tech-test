import { Component, Input } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { CommonModule } from '@angular/common';
import { Person } from '../../../../shared/classes/person';
@Component({
  selector: 'app-people-card',
  standalone: true,
  imports: [CommonModule, CardModule, ButtonModule],
  templateUrl: './people-card.component.html',
  styleUrl: './people-card.component.scss'
})
export class PeopleCardComponent {
  @Input() person:Person = new Person()

  get avatarUrl(): string {
    const name = this.person?.nome || this.person?.email || 'Pessoa';
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=8b6cff&color=fff&size=128`;
  }


constructor(){}

}
