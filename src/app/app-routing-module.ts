import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HeroesList } from './heroes/heroes-list/heroes-list';

const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'heroes' },
  { path: 'heroes', component: HeroesList },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
