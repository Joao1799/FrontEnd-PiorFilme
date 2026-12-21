import { Component } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { Filme } from '../../filmes/filme.model';
import { FilmesService } from '../../filmes/filmes.service';

@Component({
  selector: 'app-vencedores-por-ano',
  templateUrl: './vencedores-por-ano.component.html',
  styleUrls: ['./vencedores-por-ano.component.scss']
})
export class VencedoresPorAnoComponent {
  ano = new FormControl<number|null>(null,[Validators.required,]);
  vencedores: Filme[] = [];
  buscando = false;
  semResultado = false;
  erro = false;

  constructor(private filmesService: FilmesService) { }

  buscar(): void {
    if (this.ano.value === null || this.buscando) {
      return;
    }
    this.vencedores = [];
    this.semResultado = false;
    this.erro = false;
    this.buscando = true;

    this.filmesService.buscarVencedoresPorAno(this.ano.value).subscribe({
      next: vencedores => {
        this.vencedores = vencedores;
        this.buscando = false;
        if(vencedores.length === 0) {
          this.semResultado = true;
        }
      },
      error: () => {
        this.erro = true;
        this.buscando = false;
      }
    });
  }
}