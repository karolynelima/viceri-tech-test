import { AgendaEvento } from './../../../../../shared/classes/agenda-evento';
import { Component, EventEmitter, Output, ViewChild, signal } from '@angular/core';
import { MessageService } from 'primeng/api';
import { EventFormComponent } from '../../event-form/event-form.component';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-modal-event',
  standalone: true,
  imports: [EventFormComponent,DialogModule,ButtonModule,CommonModule],
  templateUrl: './modal-event.component.html',
  styleUrl: './modal-event.component.scss'
})
export class ModalEventComponent {
@ViewChild('formEvent') formEvent!: EventFormComponent;
@Output() setEvento: EventEmitter<AgendaEvento> = new EventEmitter()
  // Estado visível do diálogo
  visibleSig = signal(false);


  constructor(private messageService: MessageService){}

  open() { this.visibleSig.set(true); }
  close() { this.visibleSig.set(false); }


    submitForm(){
      this.formEvent.markDirty()
      if(this.formEvent.isInvalid()){
        this.messageService.add({severity:'warn', summary:'Formulário incompleto', detail:'Preencha os campos obrigatórios.'});
        return;
      }
      const evento:AgendaEvento = this.formEvent.submit();
      this.setEvento.emit(evento);
      this.messageService.add({severity:'success', summary:'Evento salvo', detail: evento.titulo});
      this.formEvent.reset()
      this.close();
    }


}
