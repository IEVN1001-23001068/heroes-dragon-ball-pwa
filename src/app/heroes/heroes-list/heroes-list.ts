import { HttpClient } from '@angular/common/http';
import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { SwUpdate } from '@angular/service-worker';
import { EMPTY, expand, fromEvent, Observable, of, race, reduce, switchMap, take, timer } from 'rxjs';
import { IHeroes } from '../heroes';

interface DragonBallPage {
  items: {
    image: string;
    name: string;
    description: string;
    race: string;
    ki: string;
  }[];
  links: { next: string };
}

@Component({
  selector: 'app-heroes-list',
  standalone: false,
  styleUrl: './heroes-list.css',
  templateUrl: './heroes-list.html',
})
export class HeroesList implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly destroyRef = inject(DestroyRef);
  private readonly swUpdate = inject(SwUpdate);
  readonly heroes = signal<IHeroes[]>([]);
  readonly status = signal<'loading' | 'loaded' | 'error'>('loading');

  imageWidth: number = 40;
  imageMargin: number = 2;
  muestraImage: boolean = true;
  listFilter: string = '';

  showImage(): void {
    this.muestraImage = !this.muestraImage;
  }

  ngOnInit(): void {
    const serviceWorker = this.swUpdate.isEnabled ? navigator.serviceWorker : undefined;
    // Let the worker cache the first request when it can take control promptly.
    const ready: Observable<unknown> = serviceWorker && !serviceWorker.controller
      ? race(fromEvent(serviceWorker, 'controllerchange'), timer(3000)).pipe(take(1))
      : of(undefined);

    ready
      .pipe(
        switchMap(() => this.http.get<DragonBallPage>('https://dragonball-api.com/api/characters?limit=100')),
        expand(({ links }) => links.next ? this.http.get<DragonBallPage>(links.next) : EMPTY),
        reduce((heroes, { items }) => heroes.concat(items.map(({ image, name, description, race, ki }) => ({
          imagen: image,
          nombre: name,
          description,
          race,
          ki,
        }))), [] as IHeroes[]),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (heroes) => {
          this.heroes.set(heroes);
          this.status.set('loaded');
        },
        error: () => this.status.set('error'),
      });
  }
}
