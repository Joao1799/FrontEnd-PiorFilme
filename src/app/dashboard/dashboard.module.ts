import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './dashboard.component';
import { VariosVencedoresComponent } from './varios-vencedores/varios-vencedores.component';
import { EstudiosVitoriasComponent } from './estudios-vitorias/estudios-vitorias.component';
import { IntervaloProdutoresComponent } from './intervalo-produtores/intervalo-produtores.component';
import { VencedoresPorAnoComponent } from './vencedores-por-ano/vencedores-por-ano.component';
import { ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    DashboardComponent,
    VariosVencedoresComponent,
    EstudiosVitoriasComponent,
    IntervaloProdutoresComponent,
    VencedoresPorAnoComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule
  ]
})
export class DashboardModule { }
