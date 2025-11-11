import { Injectable } from '@angular/core';
import { MessageService } from 'primeng/api';

@Injectable({ providedIn: 'root' })
export class SharedSnackbarService {
  private defaultKey = 'snackbar';

  constructor(private messages: MessageService) {}

  show(message: { detail: string; severity?: 'success'|'info'|'warn'|'error'; summary?: string; life?: number; key?: string }) {
    const { key, life, ...rest } = message;
    this.messages.add({ key: key ?? this.defaultKey, life: life ?? 3000, ...rest });
  }

  success(detail: string, summary = 'Sucesso', life = 3000) { this.show({ severity: 'success', summary, detail, life }); }
  info(detail: string, summary = 'Info', life = 3000) { this.show({ severity: 'info', summary, detail, life }); }
  warn(detail: string, summary = 'Atenção', life = 3000) { this.show({ severity: 'warn', summary, detail, life }); }
  error(detail: string, summary = 'Erro', life = 4000) { this.show({ severity: 'error', summary, detail, life }); }
  clear(key = this.defaultKey) { this.messages.clear(key); }
}
