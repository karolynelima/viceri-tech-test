import { Component, Input } from '@angular/core';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'mfe-shared-snackbar-host',
  standalone: true,
  imports: [ToastModule],
  template: `<p-toast [position]="position" [key]="key"></p-toast>`
})
export class SharedSnackbarHostComponent {
  @Input() position: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center' = 'bottom-right';
  @Input() key = 'snackbar';
}
