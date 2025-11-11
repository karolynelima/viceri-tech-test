import { ApplicationConfig, LOCALE_ID, provideZoneChangeDetection } from '@angular/core';
import  ptBr  from '@angular/common/locales/pt';
import { provideRouter } from '@angular/router';
import { AGENDA_ROUTES } from './app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeng/themes/aura';
import { definePreset } from '@primeng/themes';
import { registerLocaleData } from '@angular/common';
import { MessageService } from 'primeng/api';
registerLocaleData(ptBr)
export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(AGENDA_ROUTES),
      provideAnimationsAsync(),
        providePrimeNG({
            theme: {
                // definePreset permite customizar tokens mantendo base Aura.
                preset: definePreset(Aura, {
                  semantic: {
                    // Paleta primária (roxo) ajustada para clareza em light mode
                    primary: {
                      50: '#f5f3ff',
                      100: '#ede9fe',
                      200: '#ddd6fe',
                      300: '#c4b5fd',
                      400: '#a78bfa',
                      500: '#8b5cf6',
                      600: '#7c3aed',
                      700: '#6d28d9',
                      800: '#5b21b6',
                      900: '#4c1d95',
                      950: '#3b0d82'
                    },
                    colorScheme: {
                      light: {
                        // Superfícies claras e bordas sutis
                        surface: '#ffffff',
                        'surface-50': '#f9fafb',
                        'surface-100': '#f3f4f6',
                        'surface-200': '#ebeef0',
                        'surface-300': '#e2e5e9',
                        primary: '#5b21b6',
                        'primary-hover': '#6d28d9',
                        'primary-active': '#4c1d95',
                        'border-color': '#d9dce1',
                        'focus-ring': '#c4b5fd'
                      }
                    }
                  },
                  options: {
                    darkModeSelector: false
                  }
                })
            }
        }),
          {provide:LOCALE_ID, useValue:'pt-BR'},
     MessageService
  ]
};
