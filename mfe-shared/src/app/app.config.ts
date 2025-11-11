import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeng/themes/aura';
import { definePreset } from '@primeng/themes';
export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideAnimationsAsync(),
    // Reaplicando Aura como preset do PrimeNG, com foco em ambiente claro (overrides via CSS)
    providePrimeNG({
      theme: { preset: definePreset(Aura, { options: { darkModeSelector: false } }) }
    })
  ]
};
