import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';

@Component({
  selector: 'app-people-table',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, TooltipModule],
  templateUrl: './people-table.component.html',
  styleUrl: './people-table.component.scss'
})
export class PeopleTableComponent {
  @Input() tableCaption = 'Pessoas';
  @Input() tableCols: { field: string; header: string }[] = [];
  @Input() tableData: any[] = [];
  @Input() paginator = true;
  @Input() rows = 10;
  @Input() rowsPerPageOptions: number[] = [5, 10, 20];
  @Output() edit = new EventEmitter<any>();
  @Output() remove = new EventEmitter<any>();
}
