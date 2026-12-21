import { Component, OnInit } from '@angular/core';

import { IntervalosProdutores } from '../../filmes/filme.model';
import { FilmesService } from '../../filmes/filmes.service';

@Component({
  selector: 'app-intervalo-produtores',
  templateUrl: './intervalo-produtores.component.html',
  styleUrls: ['./intervalo-produtores.component.scss']
})
export class IntervaloProdutoresComponent implements OnInit {
  intervalos: IntervalosProdutores = { min: [], max: [] };
  erro = false;

  constructor(private filmesService: FilmesService) { }

  ngOnInit(): void {
    this.filmesService.buscarIntervalosProdutores().subscribe({
      next: intervalos => this.intervalos = intervalos,
      error: () => this.erro = true
    });
  }
}