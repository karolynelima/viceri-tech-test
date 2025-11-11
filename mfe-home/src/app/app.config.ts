import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { HOME_ROUTES } from './app.routes';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeng/themes/aura';
import { definePreset } from '@primeng/themes';
import { MessageService } from 'primeng/api';
export const appConfig: ApplicationConfig = {
  providers:
  [
        provideZoneChangeDetection({ eventCoalescing: true }),
        provideRouter(HOME_ROUTES),
        // Reaplicando Aura como preset do PrimeNG, com overrides de CSS para foco em ambiente claro
        providePrimeNG({
          theme: {
            preset: definePreset(Aura, {
              options: { darkModeSelector: false }
            })
          }
    })

  , MessageService]
};
