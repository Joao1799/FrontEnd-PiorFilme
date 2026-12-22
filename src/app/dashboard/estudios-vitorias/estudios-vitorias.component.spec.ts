import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { FilmesService } from '../../filmes/filmes.service';
import { EstudiosVitoriasComponent } from './estudios-vitorias.component';

describe('EstudiosVitoriasComponent', () => {

  it('recebe quatro estúdios fora de ordem e mostra só os 3 com mais vitorias, do maior para o menor', () => {
    const servicoFalso = {
      buscarEstudiosComVitorias: () => of([
        { name: 'Estúdio A', winCount: 1 },
        { name: 'Estúdio B', winCount: 7 },
        { name: 'Estúdio C', winCount: 3 },
        { name: 'Estúdio D', winCount: 5 }
      ])
    };
     

    TestBed.configureTestingModule({
      declarations: [EstudiosVitoriasComponent],
      providers: [{ provide: FilmesService, useValue: servicoFalso }]
    });
    const fixture = TestBed.createComponent(EstudiosVitoriasComponent);

    fixture.detectChanges();

    const linhas = fixture.nativeElement.querySelectorAll('tbody tr');
    expect(linhas.length).toBe(3);
    expect(linhas[0].textContent).toContain('Estúdio B');
    expect(linhas[0].textContent).toContain('7');
    expect(linhas[1].textContent).toContain('Estúdio D');
    expect(linhas[2].textContent).toContain('Estúdio C');
    expect(fixture.nativeElement.textContent).not.toContain('Erro ao carregar os estúdios.');
  });

  it('simula uma falha na API e mostra a mensagem de erro dos estúdios', () => {
    const servicoFalso = {
      buscarEstudiosComVitorias: () => throwError(() => new Error())
    };

    TestBed.configureTestingModule({
      declarations: [EstudiosVitoriasComponent],
      providers: [{ provide: FilmesService, useValue: servicoFalso }]
    });

    const fixture = TestBed.createComponent(EstudiosVitoriasComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Erro ao carregar os estúdios.');
  });
});