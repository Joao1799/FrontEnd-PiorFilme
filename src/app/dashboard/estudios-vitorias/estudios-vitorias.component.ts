import { Component, OnInit } from '@angular/core';

import { EstudioComVitorias } from '../../filmes/filme.model';
import { FilmesService } from '../../filmes/filmes.service';

@Component({
  selector: 'app-estudios-vitorias',
  templateUrl: './estudios-vitorias.component.html',
  styleUrls: ['./estudios-vitorias.component.scss']
})
export class EstudiosVitoriasComponent implements OnInit {
  estudios: EstudioComVitorias[] = [];
  erro = false;

  constructor(private filmesService: FilmesService) { }

  ngOnInit(): void {
    this.filmesService.buscarEstudiosComVitorias().subscribe({
      next: estudios => this.estudios = this.selecionarTresMaiores(estudios),
      error: () => this.erro = true
    });
  }

  selecionarTresMaiores(estudios: EstudioComVitorias[]): EstudioComVitorias[] {
    return [...estudios].sort((a, b) => b.winCount - a.winCount).slice(0, 3);
  }
}