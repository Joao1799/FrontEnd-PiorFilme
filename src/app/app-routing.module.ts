import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListaFilmesComponent } from './lista-filmes/lista-filmes.component';
import { DashboardComponent } from './dashboard/dashboard.component';

export const rotas: Routes = [
  { path: 'dashboard', component: DashboardComponent },
  { path: 'list', component: ListaFilmesComponent },
  { path: '**', redirectTo: 'dashboard' }
];
  
@NgModule({
  imports: [RouterModule.forRoot(rotas)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
