import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { config as browserConfig } from './app.config';
import { serverRoutes } from './app.routes.server';

const serverConfig: ApplicationConfig = {
  providers: [provideServerRendering(withRoutes(serverRoutes))]
};

// Config usata per il rendering server-side (SSR),
// ottenuta unendo la config browser con quella server
export const config = mergeApplicationConfig(browserConfig, serverConfig);
