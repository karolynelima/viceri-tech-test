import { Component, Input, DestroyRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { FloatLabel } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { InputMaskModule } from 'primeng/inputmask';
import { ButtonModule } from 'primeng/button';
import { debounceTime } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Escolas, IEscola } from '../../../../shared/classes/escolas';
import { PeopleFormStateService } from '../../people-form-state.service';
import { Person } from '../../../../shared/classes/person';

@Component({
  selector: 'app-people-form-segment',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FloatLabel,
    InputTextModule,
    SelectModule,
    InputMaskModule,
    ButtonModule
  ],
  templateUrl: './people-form-segment.component.html',
  styleUrl: './people-form-segment.component.scss'
})
export class PeopleFormSegmentComponent {
  @Input() segment: 'gerais' | 'contato' | 'endereco' = 'gerais';
  segmentForm!: FormGroup;
  escolaOptions: IEscola[] = Escolas.escolaList;
  private destroyRef = inject(DestroyRef);

  constructor(private fb: FormBuilder, private formState: PeopleFormStateService) {}

  ngOnInit() {
    this.buildForm();
    // Patch initial values from state
    const person = this.formState.personSig();
    if (person) this.segmentForm.patchValue(person as any, { emitEvent: false });

    this.segmentForm.valueChanges
      .pipe(debounceTime(150), takeUntilDestroyed(this.destroyRef))
      .subscribe(v => this.formState.patch(v));
  }

  buildForm() {
    if (this.segment === 'gerais') {
      this.segmentForm = this.fb.group({
        nome: ['', [Validators.required, Validators.maxLength(100)]],
        nomeSocial: [''],
        cpf: ['', [Validators.required, cpfCnpjValidator]],
        escola: [null, [Validators.required]],
      });
    } else if (this.segment === 'contato') {
      this.segmentForm = this.fb.group({
        email: ['', [Validators.required]],
        celular: [''],
        telefone: [''],
      });
    } else if (this.segment === 'endereco') {
      this.segmentForm = this.fb.group({
        endereco: ['', [Validators.required]],
        cidade: [''],
        cep: [''],
        estado: [''],
        pais: [''],
      });
    }
  }

  submitForm() {
    this.markDirty();
    if (this.segmentForm.invalid) return;
    const partialPerson = this.segmentForm.getRawValue() as Partial<Person>;
    this.formState.patch(partialPerson);
    return partialPerson;
  }

  markDirty() {
    Object.values(this.segmentForm.controls).forEach(control => {
      control.markAsTouched();
      control.markAsDirty();
      control.updateValueAndValidity();
    });
  }

  onCpfCnpjInput(evt: Event) {
    if (this.segment !== 'gerais') return;
    const input = evt.target as HTMLInputElement;
    const digits = (input.value || '').replace(/\D/g, '');
    let formatted = digits;
    if (digits.length <= 11) {
      formatted = digits
        .replace(/^(\d{3})(\d)/, '$1.$2')
        .replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3')
        .replace(/\.(\d{3})(\d{1,2})$/, '.$1-$2');
    } else if (digits.length <= 14) {
      formatted = digits
        .replace(/^(\d{2})(\d)/, '$1.$2')
        .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
        .replace(/\.(\d{3})(\d{3})(\d)/, '.$1.$2/$3')
        .replace(/(\d{4})(\d{1,2})$/, '$1-$2');
    }
    this.segmentForm.get('cpf')?.setValue(formatted, { emitEvent: true, emitModelToViewChange: false });
  }


}

function cpfCnpjValidator(control: AbstractControl): ValidationErrors | null {
  const raw = (control.value || '') + '';
  const digits = raw.replace(/\D/g, '');
  if (!digits) return null;
  if (digits.length !== 11 && digits.length !== 14) return { cpfCnpjLength: true };
  return null;
}
