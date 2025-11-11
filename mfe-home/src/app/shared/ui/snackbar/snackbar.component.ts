import { Component, Input } from '@angular/core';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-snackbar-host',
  standalone: true,
  imports: [ToastModule],
  template: `
    <p-toast
      [key]="key"
      [position]="position"
      [showTransformOptions]="'translateY(100%)'"
      [hideTransformOptions]="'translateY(100%)'"
      [life]="defaultLife"
    />
  `,
})
export class SnackbarHostComponent {
  @Input() key = 'snackbar';
  @Input() position: 'top-left'|'top-right'|'bottom-left'|'bottom-right' | 'center' = 'bottom-right';
  @Input() defaultLife = 3000;
}
