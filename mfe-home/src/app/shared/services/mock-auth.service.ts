import { Injectable } from '@angular/core';

export interface MockLoginResult { requiresMfa: boolean; token?: string; email: string; }
export interface MockVerifyResult { success: boolean; }

@Injectable({ providedIn: 'root' })
export class MockAuthService {
  private lastOtp: string | null = null;
  private lastEmail: string | null = null;

  login(email: string, _password: string): Promise<MockLoginResult> {
    // Regra fake: forçar MFA para demonstração
    const requiresMfa = true;
    if (requiresMfa) {
      this.lastOtp = this.generateOtp();
      this.lastEmail = email;
      console.log('[MockAuth] OTP gerado:', this.lastOtp);
    }
    return new Promise(resolve => setTimeout(() => resolve({ requiresMfa, email, token: requiresMfa ? undefined : 'fake-jwt-token' }), 800));
  }

  resendOtp(): Promise<string> {
    this.lastOtp = this.generateOtp();
    console.log('[MockAuth] OTP reenviado:', this.lastOtp);
    return new Promise(resolve => setTimeout(() => resolve(this.lastOtp as string), 500));
  }

  verifyOtp(code: string): Promise<MockVerifyResult> {
    const success = code === this.lastOtp;
    return new Promise(resolve => setTimeout(() => resolve({ success }), 600));
  }

  requestPasswordReset(email: string): Promise<boolean> {
    console.log('[MockAuth] Solicitação de reset para', email);
    return new Promise(resolve => setTimeout(() => resolve(true), 700));
  }

  private generateOtp(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }
}
