import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild, ElementRef, inject, NgZone, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil, debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { GoogleIconComponent } from '../../../../shared/components/icons/google-icon.component';
import { PasswordVisibilityIconComponent } from '../../../../shared/components/icons/password-visibility-icon.component';
import { SnackbarService } from '../../../../shared/ui/snackbar/snackbar.service';
import { MockAuthService } from '../../../../shared/services/mock-auth.service';

@Component({
  selector: 'app-login-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    GoogleIconComponent,
    PasswordVisibilityIconComponent,
  ],
  // Sem providers globais: reCAPTCHA carregado via script em index.html.
  templateUrl: './login-form.component.html',
  styleUrl: './login-form.component.scss',
})
export class LoginFormComponent implements OnInit, OnDestroy, AfterViewInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private breakpointObserver = inject(BreakpointObserver);
  private destroy$ = new Subject<void>();
  private snackbar = inject(SnackbarService);
  private ngZone = inject(NgZone);
  private auth = inject(MockAuthService);

  loginForm!: FormGroup;
  submitted = false;
  isLoading = false;
  showPassword = false;
  rememberMe = false;
  isDesktop = false;
  // Token retornado pelo reCAPTCHA v2
  recaptchaToken: string | null = null;
  // Chave de teste pública do Google reCAPTCHA v2 (para desenvolvimento)
  // Fonte: https://developers.google.com/recaptcha/docs/faq
  recaptchaSiteKey = '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI';
  @ViewChild('recaptchaElem') recaptchaElem!: ElementRef<HTMLDivElement>;
  private captchaWidgetId: number | null = null;

  @Output() mfaRequired = new EventEmitter<{ email: string }>();
  @Output() esqueciSenha = new EventEmitter<void>();

  ngOnInit(): void {
    this.initializeForm();
    this.setupFormValueChanges();
    this.detectScreenSize();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private detectScreenSize(): void {
    this.breakpointObserver
      .observe([Breakpoints.Large, Breakpoints.XLarge])
      .pipe(takeUntil(this.destroy$))
      .subscribe((result) => {
        this.isDesktop = result.matches;
      });
  }

  private initializeForm(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  ngAfterViewInit(): void {
    // Carrega dinamicamente o script (o MFE não injeta seu próprio index.html no host)
    this.loadRecaptchaScript()
      .then(() => this.ensureRecaptchaRendered())
      .catch(() => {
        // fallback: tenta recaptcha.net
        this.loadRecaptchaScript(true).then(() => this.ensureRecaptchaRendered());
      });
  }

  private setupFormValueChanges(): void {
    // Monitora mudanças no formulário com debounce
    this.loginForm.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        takeUntil(this.destroy$)
      )
      .subscribe(() => {
        // Aqui você pode adicionar lógica adicional se necessário
      });
  }

  get emailControl() {
    return this.loginForm.get('email');
  }

  get passwordControl() {
    return this.loginForm.get('password');
  }

  get isEmailInvalid(): boolean {
    const control = this.emailControl;
    return !!(control && control.invalid && (control.dirty || control.touched || this.submitted));
  }

  get isPasswordInvalid(): boolean {
    const control = this.passwordControl;
    return !!(control && control.invalid && (control.dirty || control.touched || this.submitted));
  }

  getEmailErrorMessage(): string {
    const control = this.emailControl;
    if (control?.hasError('required')) {
      return 'E-mail é obrigatório';
    }
    if (control?.hasError('email')) {
      return 'E-mail inválido';
    }
    return '';
  }

  getPasswordErrorMessage(): string {
    const control = this.passwordControl;
    if (control?.hasError('required')) {
      return 'Senha é obrigatória';
    }
    if (control?.hasError('minlength')) {
      return 'Senha deve ter no mínimo 6 caracteres';
    }
    return '';
  }

  onRecaptchaResolved(token: string | null): void {
    // Apenas armazenar o token para uso futuro; não participa da validação agora
    this.recaptchaToken = token;
  }

  private ensureRecaptchaRendered(): void {
    if (!this.recaptchaElem) return;
    const gre = (window as any).grecaptcha;
    if (gre && typeof gre.render === 'function') {
      this.ngZone.runOutsideAngular(() => {
        this.captchaWidgetId = gre.render(this.recaptchaElem.nativeElement, {
          sitekey: this.recaptchaSiteKey,
          callback: (token: string) => this.ngZone.run(() => this.onRecaptchaResolved(token)),
          'expired-callback': () => this.ngZone.run(() => this.onRecaptchaResolved(null)),
        });
      });
    }
  }

  private loadRecaptchaScript(useAlternateHost = false): Promise<void> {
    return new Promise((resolve, reject) => {
      const w = window as any;
      // Já disponível
      if (w.grecaptcha && typeof w.grecaptcha.render === 'function') {
        resolve();
        return;
      }

      const existing = document.getElementById('recaptcha-api-script') as HTMLScriptElement | null;
      if (existing) {
        existing.addEventListener('load', () => resolve());
        existing.addEventListener('error', () => reject());
        // Se já carregou mas grecaptcha ainda não apareceu, aguarda um pouco
        setTimeout(() => (w.grecaptcha ? resolve() : reject()), 1500);
        return;
      }

      const script = document.createElement('script');
      script.id = 'recaptcha-api-script';
      const host = useAlternateHost ? 'https://www.recaptcha.net' : 'https://www.google.com';
      script.src = `${host}/recaptcha/api.js?render=explicit`;
      script.async = true;
      script.defer = true;
      script.onload = () => {
        // aguarda grecaptcha ficar disponível
        let tries = 0;
        const check = () => {
          if (w.grecaptcha && typeof w.grecaptcha.render === 'function') {
            resolve();
          } else if (tries++ < 20) {
            setTimeout(check, 100);
          } else {
            reject();
          }
        };
        check();
      };
      script.onerror = () => reject();
      document.head.appendChild(script);
    });
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  toggleRememberMe(): void {
    this.rememberMe = !this.rememberMe;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.loginForm.invalid) {
      return;
    }

    this.isLoading = true;
    const { email, password } = this.loginForm.value;
    this.auth.login(email, password).then((res) => {
      this.isLoading = false;
      if (res.requiresMfa) {
        this.snackbar.info('Código de verificação enviado');
        this.mfaRequired.emit({ email });
      } else {
        this.snackbar.success('Login realizado com sucesso!');
        this.router.navigate(['/home']);
      }
    });
  }

  onForgotPassword(): void {
    // Dispara evento para o container abrir o diálogo de recuperação
    this.esqueciSenha.emit();
  }

  onGoogleLogin(): void {
    console.log('Logar com Google');
    // Aqui você integraria com o serviço de autenticação do Google
  }
}
