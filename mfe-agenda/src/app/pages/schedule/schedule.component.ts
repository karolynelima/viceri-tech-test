import { AgendaEvento } from '../../shared/classes/agenda-evento';
import { Component, OnDestroy, OnInit, ViewChild, signal, effect } from '@angular/core';
import { AgendaHeaderComponent } from './components/agenda-header/agenda-header.component';
import { AgendaSidebarComponent } from './components/agenda-sidebar/agenda-sidebar.component';
import { AgendaWeekViewComponent } from './components/agenda-week-view/agenda-week-view.component';
import { AgendaMonthViewComponent } from './components/agenda-month-view/agenda-month-view.component';
import { AgendaDayViewComponent } from './components/agenda-day-view/agenda-day-view.component';
import { CommonModule } from '@angular/common';
import { ModalEventComponent } from './components/modals/modal-event/modal-event.component';
import { SplitterModule } from 'primeng/splitter';
import {
  AgendaSharedService,
  IAgendaConfig,
} from '../../shared/services/agenda-shared.service';
import { Subscription } from 'rxjs';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { ButtonModule } from 'primeng/button';
@Component({
  selector: 'app-schedule',
  standalone: true,
  imports: [
    CommonModule,
    AgendaHeaderComponent,
    AgendaSidebarComponent,
    AgendaWeekViewComponent,
  AgendaMonthViewComponent,
  AgendaDayViewComponent,
    ModalEventComponent,
    SplitterModule,
    TableModule,
    ToastModule,
    ButtonModule,
  ],
  templateUrl: './schedule.component.html',
  styleUrl: './schedule.component.scss',
})
export class ScheduleComponent implements OnInit, OnDestroy {
  @ViewChild('modalEvent') modalEvent!: ModalEventComponent;

  private subscriptions = new Subscription();

  agendaList: AgendaEvento[] = [];
  month: Date = new Date();
  currentWeek: number = 1;
  monthWeekDays: (number | null)[] = [];
  todayEvents: string[] = [];
  tomorrowEvents: string[] = [];
  view: 'month' | 'week' | 'day' = 'month';
  // contentHeight não mais usado; layout agora 100% via CSS calc.
  contentHeight: string = 'auto';
  // Responsividade simples: atualiza sinal conforme largura da janela
  isMobileSig = signal<boolean>(false);
  get isMobile() { return this.isMobileSig(); }
  sidebarOpenSig = signal<boolean>(false);
  get sidebarOpen() { return this.sidebarOpenSig(); }
  private resizeListener = () => this.isMobileSig.set(window.innerWidth <= 840);
  private keydownListener = (e: KeyboardEvent) => {
    if (e.altKey && e.key.toLowerCase() === 'n') {
      e.preventDefault();
      this.onOpenModalEvento();
    }
    if (this.isMobile && e.key === 'Escape' && this.sidebarOpen) {
      this.closeSidebar();
    }
  };

  constructor(private stateService: AgendaSharedService) {}

  ngOnInit(): void {
  // Detecta mobile por largura inicial e em resize
    this.resizeListener();
    window.addEventListener('resize', this.resizeListener);
    window.addEventListener('keydown', this.keydownListener);
  // Altura agora depende somente de CSS, nenhuma ação necessária.
    this.subscriptions.add(
      this.stateService.getAgendaConfigState().subscribe((config) => {
        this.setMonthWeekDays(config);
        this.month = config.date;
        this.currentWeek = config.week ?? this.currentWeek;
      })
    );

    this.subscriptions.add(
      this.stateService.getState().subscribe((list) => {

        this.setActualEvents(list)
        this.agendaList = list

      })
    );
  }

  // Mantemos cálculo dos dias exibidos na WeekView (necessário para localizar eventos na semana atual).
  setMonthWeekDays(config: IAgendaConfig) {
    const { date, week } = config;

    const ano = date.getFullYear();
    const mes = date.getMonth();

    const primeiroDia = new Date(ano, mes, 1);
    const primeiroDiaSemana = primeiroDia.getDay();
    const diasNoMes = new Date(ano, mes + 1, 0).getDate();

    const diaInicial = (week - 1) * 7 - primeiroDiaSemana + 1;
    let dias: (number | null)[] = [];

    for (let i = 0; i < 7; i++) {
      let dia = diaInicial + i;
      dias.push(dia > 0 && dia <= diasNoMes ? dia : null);
    }
    this.monthWeekDays = dias;
  }

  get weekDates(): Date[] {
    const ano = this.month.getFullYear();
    const mes = this.month.getMonth();
    const primeiroDia = new Date(ano, mes, 1);
    const primeiroDiaSemana = primeiroDia.getDay();
    const startDay = (this.currentWeek - 1) * 7 - primeiroDiaSemana + 1;
    const days: Date[] = [];
    for (let i = 0; i < 7; i++) {
      days.push(new Date(ano, mes, startDay + i));
    }
    return days;
  }

  // Lista para o tablist mobile: os próximos 7 dias a partir de hoje
  get mobileWeekDates(): Date[] {
    const start = new Date();
    start.setHours(0,0,0,0);
    const days: Date[] = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      days.push(d);
    }
    return days;
  }

  eventsCountFor(day: Date): number {
    return this.agendaList.filter(e =>
      e.data.getDate() === day.getDate() &&
      e.data.getMonth() === day.getMonth() &&
      e.data.getFullYear() === day.getFullYear()
    ).length;
  }

  isSameDay(a: Date, b: Date) {
    return (
      a.getDate() === b.getDate() &&
      a.getMonth() === b.getMonth() &&
      a.getFullYear() === b.getFullYear()
    );
  }

  onMobileSelectDay(d: Date) {
    this.stateService.setAgendaConfigState({ date: d });
    this.view = 'day';
  }

  setActualEvents(list:AgendaEvento[]){
    // Limpa arrays para recalcular sempre que a lista muda
    this.todayEvents = [];
    this.tomorrowEvents = [];
    const today = new Date();
    today.setHours(0,0,0,0);
    const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);

    list.forEach(e => {
      const d = new Date(e.data.getFullYear(), e.data.getMonth(), e.data.getDate());
      if (d.getTime() === today.getTime()) {
        if (!this.todayEvents.includes(e.titulo)) {
          this.todayEvents.push(e.titulo);
        }
      } else if (d.getTime() === tomorrow.getTime()) {
        if (!this.tomorrowEvents.includes(e.titulo)) {
          this.tomorrowEvents.push(e.titulo);
        }
      }
    });
  }

  onOpenModalEvento() {
    this.modalEvent.open();
  }

  submitEvento(e: AgendaEvento) {
    if (!e) return;
    this.stateService.setState(e);
  }

  ngOnDestroy() {
    this.subscriptions.unsubscribe();
  // remover listeners globais
  window.removeEventListener('resize', this.resizeListener);
  window.removeEventListener('keydown', this.keydownListener);
  }

  // Eventos vindos do novo header
  onHeaderChangeMonth(date: Date) {
    this.stateService.setAgendaConfigState({ date });
  }
  onHeaderChangeView(view: 'month' |'week'| 'day') {
    // Se sair de 'month' para 'day', mantém data atual; se voltar a 'month', nada especial.
    this.view = view;
  }

  onHeaderSearchChange(term: string) {
    this.searchTermSig.set(term);
  }


  // Removido cálculo dinâmico de altura; mantido método vazio se necessário futura lógica.

  onMonthSelectDay(date: Date) {
    // Atualiza data global e muda para a visualização diária
    this.stateService.setAgendaConfigState({ date });
    this.view = 'day';
  }

  // Sidebar mobile controls
  toggleSidebar() { this.sidebarOpenSig.set(!this.sidebarOpen); }
  openSidebar() { this.sidebarOpenSig.set(true); }
  closeSidebar() { this.sidebarOpenSig.set(false); }

  // Busca mobile
  searchTermSig = signal<string>('');
  onSearchChange(v: string) { this.searchTermSig.set(v ?? ''); }
  get filteredAgendaList(): AgendaEvento[] {
    const t = this.searchTermSig().trim().toLowerCase();
    if (!t) return this.agendaList;
    return this.agendaList.filter(e =>
      (e.titulo && e.titulo.toLowerCase().includes(t)) ||
      (e.assunto && e.assunto.toLowerCase().includes(t)) ||
      (e.descricao && e.descricao.toLowerCase().includes(t))
    );
  }

  // Offset agora vem via CSS var --app-header-height aplicado pelo host; nenhum cálculo JS necessário.
}
