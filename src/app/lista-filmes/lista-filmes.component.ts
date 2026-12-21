import { Component, OnInit } from '@angular/core';
import { Filme } from '../filmes/filme.model';
import { FilmesService } from '../filmes/filmes.service';
import { PaginaFilmes } from '../filmes/filme.model';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-lista-filmes',
  templateUrl: './lista-filmes.component.html',
  styleUrls: ['./lista-filmes.component.scss']
})
export class ListaFilmesComponent implements OnInit {
  filmes: Filme[] = [];
  erro = false;
  filmesPorPagina = 15;
  maximoPaginasVisiveis = 5;
  paginaAtual = 0;           
  totalPaginas = 0;  
  paginasVisiveis: number[] = [];
  ano = new FormControl('');
  vencedor = new FormControl('');
  semResultado = false;

  constructor(private filmesService: FilmesService) { }

  ngOnInit(): void {
    this.carregarPagina(0);
  }

  carregarPagina(pagina: number): void {
    this.erro = false;

    this.filmesService.listarFilmes
    ({ pagina: pagina, tamanho: this.filmesPorPagina, ano: this.ano.value || '',vencedor: this.vencedor.value || ''}).
    subscribe({
      next: resposta => this.exibirPagina(resposta),
      error: () => this.erro = true
    });
  }

  exibirPagina(resposta: PaginaFilmes): void {
    this.semResultado = resposta.content.length === 0;

    this.filmes = resposta.content;
    this.totalPaginas = resposta.totalPages;
    this.paginaAtual = resposta.number;
    this.atualizarPaginasVisiveis();
  }

  atualizarPaginasVisiveis(): void {
    const paginas: number[] = [];
    const meio = Math.floor(this.maximoPaginasVisiveis / 2);

    let inicio = Math.max(this.paginaAtual - meio, 0);
    let fim = inicio + this.maximoPaginasVisiveis;

    if (fim > this.totalPaginas) {
      fim = this.totalPaginas;
      inicio = Math.max(fim - this.maximoPaginasVisiveis, 0);
    }

    for (let i = inicio; i < fim; i++) {
      paginas.push(i);
    }
    this.paginasVisiveis = paginas;
  }

}