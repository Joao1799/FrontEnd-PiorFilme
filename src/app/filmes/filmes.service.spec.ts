import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AnoComVencedores, EstudioComVitorias, Filme, IntervalosProdutores, PaginaFilmes } from './filme.model';
import { FilmesService } from './filmes.service';

describe('FilmesService', () => {
  const url = 'https://challenge.outsera.tech/api/movies';
  const filme: Filme = {
    id: 197, year: 2015, title: 'Filme de teste', studios: ['Estúdio A'], producers: ['Produtor A'], winner: true
  };

  let service: FilmesService;
  let apiFalsa: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });

    service = TestBed.inject(FilmesService);
    apiFalsa = TestBed.inject(HttpTestingController);
  });

  it('busca a lista sem filtros e envia só a página e o tamanho', () => {
    const resposta: PaginaFilmes = { content: [filme], number: 0, totalPages: 14 };
    let resultado: PaginaFilmes | undefined;

    service.listarFilmes({ pagina: 0, tamanho: 15 }).subscribe(pagina => resultado = pagina);
    apiFalsa.expectOne(`${url}?page=0&size=15`).flush(resposta);

    expect(resultado).toEqual(resposta);
  });


  it('busca a lista com filtros e envia também o ano e o vencedor', () => {
    const resposta: PaginaFilmes = { content: [filme], number: 2, totalPages: 3 };
    let resultado: PaginaFilmes | undefined;

    service.listarFilmes({ pagina: 2, tamanho: 15, ano: '2015', vencedor: 'true' }).subscribe(pagina => resultado = pagina);
    apiFalsa.expectOne(`${url}?page=2&size=15&year=2015&winner=true`).flush(resposta);

    expect(resultado).toEqual(resposta);
  });

  it('busca os anos com vários vencedores e devolve só a lista de anos', () => {
    const anos: AnoComVencedores[] = [{ year: 1986, winnerCount: 2 }];
    let resultado: AnoComVencedores[] = [];

    service.buscarAnosComVariosVencedores().subscribe(resposta => resultado = resposta);
    apiFalsa.expectOne(`${url}/yearsWithMultipleWinners`).flush({ years: anos });

    expect(resultado).toEqual(anos);
  });

  it('busca os estúdios com vitórias e devolve só a lista de estúdios', () => {
    const estudios: EstudioComVitorias[] = [{ name: 'Estúdio A', winCount: 7 }];
    let resultado: EstudioComVitorias[] = [];

    service.buscarEstudiosComVitorias().subscribe(resposta => resultado = resposta);
    apiFalsa.expectOne(`${url}/studiosWithWinCount`).flush({ studios: estudios });

    expect(resultado).toEqual(estudios);
  });

  it('busca o maior e o menor intervalo dos produtores', () => {
    const intervalos: IntervalosProdutores = {
      min: [{ producer: 'Joel Silver', interval: 1, previousWin: 1990, followingWin: 1991 }],
      max: [{ producer: 'Matthew Vaughn', interval: 13, previousWin: 2002, followingWin: 2015 }]
    };
    let resultado: IntervalosProdutores | undefined;

    service.buscarIntervalosProdutores().subscribe(resposta => resultado = resposta);
    apiFalsa.expectOne(`${url}/maxMinWinIntervalForProducers`).flush(intervalos);

    expect(resultado).toEqual(intervalos);
  });

  it('busca os vencedores enviando o ano informado', () => {
    let resultado: Filme[] = [];

    service.buscarVencedoresPorAno(2015).subscribe(resposta => resultado = resposta);
    apiFalsa.expectOne(`${url}/winnersByYear?year=2015`).flush([filme]);

    expect(resultado).toEqual([filme]);
  });
});