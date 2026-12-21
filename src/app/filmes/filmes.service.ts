import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { Filme, PaginaFilmes, FiltroFilmes, AnoComVencedores, EstudioComVitorias, IntervalosProdutores } from './filme.model';
import { Observable } from 'rxjs';
import { HttpParams } from '@angular/common/http';
import { map } from 'rxjs/operators';
@Injectable({
  providedIn: 'root'
})
export class FilmesService {
  private readonly url = environment.urlApi;

  constructor(private http: HttpClient) { }

   listarFilmes(filtro: FiltroFilmes): Observable<PaginaFilmes> {
    let params = new HttpParams().set('page', filtro.pagina).set('size', filtro.tamanho);

    if (filtro.ano) {
      params = params.set('year', filtro.ano);
    }
    if (filtro.vencedor) {
      params = params.set('winner', filtro.vencedor);
    }

    return this.http.get<PaginaFilmes>(this.url, { params });
  }

  buscarAnosComVariosVencedores(): Observable<AnoComVencedores[]> {
    return this.http.get<{ years: AnoComVencedores[] }>(`${this.url}/yearsWithMultipleWinners`).pipe(map(resposta => resposta.years));
  }

  buscarEstudiosComVitorias(): Observable<EstudioComVitorias[]> {
    return this.http.get<{ studios: EstudioComVitorias[] }>(`${this.url}/studiosWithWinCount`).pipe(map(resposta => resposta.studios));
  }

  buscarIntervalosProdutores(): Observable<IntervalosProdutores> {
    return this.http.get<IntervalosProdutores>(`${this.url}/maxMinWinIntervalForProducers`);
  }

  buscarVencedoresPorAno(ano: number): Observable<Filme[]> {
    return this.http.get<Filme[]>(`${this.url}/winnersByYear`, { params: { year: ano } });
  }
}
