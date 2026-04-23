import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http'; // optional, pentru requests
import { importProvidersFrom } from '@angular/core'; // <<< ASTA O ADAUGI!
import { FormsModule } from '@angular/forms'; // <<< ASTA!
import { CommonModule } from '@angular/common'; // <<< ADĂUGI COMMONMODULE!

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    importProvidersFrom(FormsModule, CommonModule) // <<< Aici le combini
  ]
};
