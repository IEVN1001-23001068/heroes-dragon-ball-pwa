import { provideHttpClient } from '@angular/common/http';
import { NgModule, isDevMode, provideBrowserGlobalErrorListeners } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { provideServiceWorker } from '@angular/service-worker';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { HeroesFilterPipe } from './heroes/heroes-filter-pipe';
import { HeroesList } from './heroes/heroes-list/heroes-list';

@NgModule({
  declarations: [App, HeroesList, HeroesFilterPipe],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerImmediately',
    }),
  ],
  bootstrap: [App],
})
export class AppModule {}
