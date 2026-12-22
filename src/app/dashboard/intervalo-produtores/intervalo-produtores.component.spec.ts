import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { FilmesService } from '../../filmes/filmes.service';
import { IntervaloProdutoresComponent } from './intervalo-produtores.component';

describe('IntervaloProdutoresComponent', () => {

  it('recebe o maior e o menor intervalo da API e mostra cada um na sua tabela', () => {
    const servicoFalso = {
      buscarIntervalosProdutores: () => of({
        min: [{ producer: 'Joel Silver', interval: 1, previousWin: 1990, followingWin: 1991 }],
        max: [{ producer: 'Matthew Vaughn', interval: 13, previousWin: 2002, followingWin: 2015 }]
      })
    };

    TestBed.configureTestingModule({
      declarations: [IntervaloProdutoresComponent],
      providers: [{ provide: FilmesService, useValue: servicoFalso }]
    });

    const fixture = TestBed.createComponent(IntervaloProdutoresComponent);
    fixture.detectChanges();

    const tabelas = fixture.nativeElement.querySelectorAll('tbody');
    expect(tabelas.length).toBe(2);

    expect(tabelas[0].textContent).toContain('Matthew Vaughn');
    expect(tabelas[0].textContent).toContain('13');
    expect(tabelas[0].textContent).toContain('2002');
    expect(tabelas[0].textContent).toContain('2015');

    expect(tabelas[1].textContent).toContain('Joel Silver');
    expect(tabelas[1].textContent).toContain('1990');
    expect(tabelas[1].textContent).toContain('1991');

    expect(fixture.nativeElement.textContent).not.toContain('Erro ao carregar os produtores.');
  });

  it('simula uma falha na API e mostra a mensagem de erro dos produtores', () => {
    const servicoFalso = {
      buscarIntervalosProdutores: () => throwError(() => new Error())
    };

    TestBed.configureTestingModule({
      declarations: [IntervaloProdutoresComponent],
      providers: [{ provide: FilmesService, useValue: servicoFalso }]
    });

    const fixture = TestBed.createComponent(IntervaloProdutoresComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Erro ao carregar os produtores.');
  });
});