import { Component, OnInit } from '@angular/core';

import { AnoComVencedores } from '../../filmes/filme.model';
import { FilmesService } from '../../filmes/filmes.service';

@Component({
  selector: 'app-varios-vencedores',
  templateUrl: './varios-vencedores.component.html',
  styleUrls: ['./varios-vencedores.component.scss']
})
export class VariosVencedoresComponent implements OnInit {
  anos: AnoComVencedores[] = [];
  erro = false;

  constructor(private filmesService: FilmesService) { }

  ngOnInit(): void {
    this.filmesService.buscarAnosComVariosVencedores().subscribe({
      next: anos => this.anos = anos,
      error: () => this.erro = true
    });
  }
}