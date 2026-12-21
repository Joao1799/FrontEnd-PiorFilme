import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListaFilmesComponent } from './lista-filmes.component';
import { ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    ListaFilmesComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule
  ]
})
export class ListaFilmesModule { }
