import { ToastModule } from 'primeng/toast';
import { TableModule } from 'primeng/table';
import { loadRemoteModule } from '@angular-architects/module-federation';
import {
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild,
  ViewContainerRef,
  inject,
} from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { StepperModule } from 'primeng/stepper';
import { PeopleCardComponent } from './components/people-card/people-card.component';
import { PeopleFormSegmentComponent } from './components/people-form-segment/people-form-segment.component';
import { Person } from '../../shared/classes/person';
import { PeopleSharedService } from '../../shared/people-shared.service';
import { Router } from '@angular/router';
import { PeopleFormStateService } from './people-form-state.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { SharedSnackbarService } from 'mfeShared/SharedSnackbarService';

@Component({
  selector: 'app-people-form-page',
  standalone: true,
  imports: [
    StepperModule,
    ButtonModule,
    TableModule,
    ToastModule,
    PeopleCardComponent,
  PeopleFormSegmentComponent,
  ],
  templateUrl: './people-form-page.component.html',
  styleUrl: './people-form-page.component.scss',
})
export class PeopleFormPageComponent implements OnInit, OnDestroy {
  @ViewChild('formGerais') formGerais!: PeopleFormSegmentComponent;
  @ViewChild('formContato') formContato!: PeopleFormSegmentComponent;
  @ViewChild('formEndereco') formEndereco!: PeopleFormSegmentComponent;
  // Removido subscription não utilizado após migração para signals

  formState!: PeopleFormStateService;
  person!: Person; // will assign from state service signal
  step!: number;   // numeric snapshot; template can use formState.stepSig() directly if migrated

  private snackbar = inject(SharedSnackbarService) as any;

  constructor(private stateService: PeopleSharedService,
              private router:Router,
              formState: PeopleFormStateService
              ){
    this.formState = formState;
    this.person = this.formState.personSig();
    this.step = this.formState.stepSig();
  }



  ngOnInit(): void {

   // No need to subscribe manually; person signal stays in sync via service



  }



updateState($event: Partial<Person>) { this.formState.patch($event); }

updateListState() {
  // Valida todos os passos antes de concluir
  this.formGerais?.submitForm();
  this.formContato?.submitForm();
  const finalPartial = this.formEndereco?.submitForm();
  if (this.formGerais?.segmentForm.invalid || this.formContato?.segmentForm.invalid || this.formEndereco?.segmentForm.invalid) {
    return; // impede cadastro se algo inválido
  }
  if (finalPartial) this.formState.patch(finalPartial);
  this.formState.submit();
  (this.snackbar as any)?.success?.('Pessoa cadastrada com sucesso!');
  this.router.navigate(['/pessoas/listagem']);
}

goTo(step: number, activate: (n:number)=>void) {
  this.formState.setStep(step);
  activate(step);
}

// Avança garantindo persistência dos dados do formulário atual
onAdvance(targetStep: number, activate: (n:number)=>void) {
  const current = this.formState.stepSig();
  if (current === 1 && this.formGerais?.segmentForm) {
    this.formGerais.submitForm();
    if (this.formGerais.segmentForm.invalid) return;
  }
  if (current === 2 && this.formContato?.segmentForm) {
    this.formContato.submitForm();
    if (this.formContato.segmentForm.invalid) return;
  }
  this.goTo(targetStep, activate);
}



 ngOnDestroy(): void {
  // Nada a limpar: subscriptions reativos usam takeUntilDestroyed nos subforms.
 }


}
