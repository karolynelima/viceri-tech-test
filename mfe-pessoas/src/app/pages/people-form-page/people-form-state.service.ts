import { Injectable, signal, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { PeopleSharedService } from '../../shared/people-shared.service';
import { Person } from '../../shared/classes/person';

@Injectable({ providedIn: 'root' })
export class PeopleFormStateService {
  // Person vem do estado compartilhado como signal
  private shared = inject(PeopleSharedService);
  readonly personSig = toSignal(this.shared.getState(), { initialValue: new Person() });
  // Passo atual do stepper
  readonly stepSig = signal<number>(1);

  constructor() {}

  setStep(step: number) {
    const s = Math.max(1, Math.min(3, Math.trunc(step)));
    this.stepSig.set(s);
  }

  next() { this.setStep(this.stepSig() + 1); }
  prev() { this.setStep(this.stepSig() - 1); }

  // Atualiza a pessoa parcialmente
  patch(partial: Partial<Person>) {
    if (!partial) return;
    this.shared.setState(partial);
  }

  // Finaliza cadastro adicionando a pessoa na lista
  submit() {
    this.shared.setPeopleListState();
    this.setStep(1);
  }
}
