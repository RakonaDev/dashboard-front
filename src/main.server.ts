import { BootstrapContext, bootstrapApplication } from '@angular/platform-browser';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';
import { App } from './app/app';
import { config } from './app/app.config.server';

ModuleRegistry.registerModules([AllCommunityModule]);

export default function bootstrap(context: BootstrapContext) {
  return bootstrapApplication(App, config, context);
}
