import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { FilmesService } from '../filmes/filmes.service';
import { DashboardComponent } from './dashboard.component';
import { DashboardModule } from './dashboard.module';

describe('DashboardComponent', () => {

  it('abre o dashboard e mostra os quatro painéis', () => {
    const servicoFalso = {
      buscarAnosComVariosVencedores: () => of([]),
      buscarEstudiosComVitorias: () => of([]),
      buscarIntervalosProdutores: () => of({ min: [], max: [] })
    };

    TestBed.configureTestingModule({
      imports: [DashboardModule],
      providers: [{ provide: FilmesService, useValue: servicoFalso }]
    });

    const fixture = TestBed.createComponent(DashboardComponent);
    fixture.detectChanges();

    const texto = fixture.nativeElement.textContent;
    expect(texto).toContain('List years with multiple winners');
    expect(texto).toContain('Top 3 studios with winners');
    expect(texto).toContain('Producers with longest and shortest interval between wins');
    expect(texto).toContain('List movie winners by year');
  });
});