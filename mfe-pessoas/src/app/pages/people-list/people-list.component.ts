import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PanelModule } from 'primeng/panel';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PeopleSharedService } from '../../shared/people-shared.service';
import { PeopleTableComponent } from './components/people-table/people-table.component';
import { PageHeaderHostComponent } from '../../shared/page-header-host/page-header-host.component';
import { Subscription } from 'rxjs';
import { Person } from '../../shared/classes/person';

@Component({
  selector: 'app-people-list',
  standalone: true,
  imports: [PanelModule, ButtonModule, InputTextModule, FormsModule, PeopleTableComponent, PageHeaderHostComponent],
  templateUrl: './people-list.component.html',
  styleUrl: './people-list.component.scss',
})
export class PeopleListComponent implements OnInit, OnDestroy {

  private subscription!: Subscription;

  tableCols: { field: string; header: string }[] = [
    { field: 'nome', header: 'Nome' },
    { field: 'nomeSocial', header: 'Nome Social' },
    { field: 'cpf', header: 'CPF' },
    { field: 'email', header: 'E-mail' },
    { field: 'escolaName', header: 'Escola' },
    { field: 'endereco', header: 'Endereço' },
  ];
  tableData: Person[] = [];
  searchTerm = '';
  /** Handler para mudança de busca vindo do header compartilhado */
  onSearchChange(term: string) { this.searchTerm = term; }
  /** Handler para ação primária (Adicionar) */
  onAddPerson() { this.router.navigate(['/pessoas/pessoa/cadastro']); }
  get filteredTableData(): Person[] {
    const t = this.searchTerm.trim().toLowerCase();
    if (!t) return this.tableData;
    const match = (v?: string) => (v ?? '').toLowerCase().includes(t);
    return this.tableData.filter(p =>
      match(p.nome) ||
      match(p.nomeSocial) ||
      match(p.cpf) ||
      match(p.email) ||
      match(p.escolaName) ||
      match(p.getEnderecoFormatado?.())
    );
  }

  constructor(private peopleService: PeopleSharedService, private router: Router) {}

  ngOnInit(): void {
    this.subscription = this.peopleService.getPeopleListState().subscribe((list)=>{
      this.tableData = list;
    });
  }

  onEdit(person: Person) {
    if (!person) return;
    this.peopleService.setState(person);
    this.router.navigate(['/pessoas/pessoa/edicao', person.id]);
  }

  onRemove(person: Person) {
    if (!person) return;
    this.peopleService.deleteById(person.id);
  }


  ngOnDestroy(): void {

  }






}
