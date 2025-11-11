import { Component } from '@angular/core';
import { LoginFormComponent } from './components/login-form/login-form.component';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SnackbarService } from '../../shared/ui/snackbar/snackbar.service';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { FloatLabelModule } from 'primeng/floatlabel';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    LoginFormComponent,
    ButtonModule,
    DialogModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    FloatLabelModule,
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  esqueciSenhaVisible = false;
  mfaVisible = false;
  emailMfa: string | null = null;
  otpCode = '';
  otpLoading = false;
  resetEmail = '';
  resetLoading = false;

  constructor(private snackbar: SnackbarService) {}

  showEsqueciSenha() { this.esqueciSenhaVisible = true; }
  onCloseReset() { this.esqueciSenhaVisible = false; this.resetEmail=''; }

  onMfaRequired(ev: { email: string }) {
    this.emailMfa = ev.email;
    this.mfaVisible = true;
  }

  submitReset() {
    if (!this.resetEmail) return;
    this.resetLoading = true;
    setTimeout(() => {
      this.resetLoading = false;
      this.snackbar.info('Se existir uma conta, enviamos instruções para o e-mail.');
      this.onCloseReset();
    }, 900);
  }

  confirmOtp() {
    if (this.otpCode.length !== 6) {
      this.snackbar.warn('Código deve ter 6 dígitos');
      return;
    }
    this.otpLoading = true;
    setTimeout(() => {
      this.otpLoading = false;
      if (this.otpCode === '123456') {
        this.snackbar.success('MFA validado!');
        this.mfaVisible = false;
        this.otpCode='';
      } else {
        this.snackbar.error('Código inválido');
      }
    }, 1000);
  }
}

