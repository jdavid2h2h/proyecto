import { bootstrapApplication } from '@angular/platform-server';
import { App } from './app/app';
import { appConfig } from './app/app.config';
import { appConfigServer } from './app/app.config.server';

export default function render() {
  return bootstrapApplication(App, {
    ...appConfig,
    providers: [
      ...(appConfig.providers ?? []),
      ...(appConfigServer.providers ?? []),
    ],
  });
}
