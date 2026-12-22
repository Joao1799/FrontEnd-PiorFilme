import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { FilmesService } from '../../filmes/filmes.service';
import { VariosVencedoresComponent } from './varios-vencedores.component';

describe('VariosVencedoresComponent', () => {

  it('recebe um ano da API e mostra na tabela o ano e a quantidade de vencedores', () => {
    const servicoFalso = {
      buscarAnosComVariosVencedores: () => of([{ year: 1986, winnerCount: 2 }])
    };

    TestBed.configureTestingModule({
      declarations: [VariosVencedoresComponent],
      providers: [{ provide: FilmesService, useValue: servicoFalso }]
    });

    const fixture = TestBed.createComponent(VariosVencedoresComponent);
    fixture.detectChanges();

    const tabela = fixture.nativeElement.querySelector('tbody');
    expect(tabela.textContent).toContain('1986');
    expect(tabela.textContent).toContain('2');
    expect(fixture.nativeElement.textContent).not.toContain('Erro ao carregar os anos.');
  });

  it('simula uma falha na API e mostra a mensagem de erro dos anos', () => {
    const servicoFalso = {
      buscarAnosComVariosVencedores: () => throwError(() => new Error())
    };

    TestBed.configureTestingModule({
      declarations: [VariosVencedoresComponent],
      providers: [{ provide: FilmesService, useValue: servicoFalso }]
    });

    const fixture = TestBed.createComponent(VariosVencedoresComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Erro ao carregar os anos.');
  });
});