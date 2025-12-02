import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

// Configurazione principale dell'app (browser)
export const config: ApplicationConfig = {
  providers: [provideRouter(routes)]
};