import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';

import { rotas } from './app-routing.module';
import { AppComponent } from './app.component';
import { DashboardModule } from './dashboard/dashboard.module';
import { FilmesService } from './filmes/filmes.service';
import { ListaFilmesModule } from './lista-filmes/lista-filmes.module';

describe('AppComponent', () => {
  let fixture: ComponentFixture<AppComponent>;

  beforeEach(() => {
    const servicoFalso = {
      listarFilmes: () => of({ content: [], number: 0, totalPages: 0 }),
      buscarAnosComVariosVencedores: () => of([]),
      buscarEstudiosComVitorias: () => of([]),
      buscarIntervalosProdutores: () => of({ min: [], max: [] })
    };

    TestBed.configureTestingModule({
      imports: [RouterTestingModule.withRoutes(rotas), DashboardModule, ListaFilmesModule],
      declarations: [AppComponent],
      providers: [{ provide: FilmesService, useValue: servicoFalso }]
    });

    fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
  });

  it('abre a aplicação e mostra o título e os dois links do menu', () => {
    const links = fixture.nativeElement.querySelectorAll('nav a');

    expect(fixture.nativeElement.querySelector('header').textContent).toContain('Frontend Angular Test');
    expect(links.length).toBe(2);
    expect(links[0].textContent).toContain('Dashboard');
    expect(links[1].textContent).toContain('List');
  });

  it('clica em Dashboard no menu e mostra a tela do dashboard', async () => {
    fixture.nativeElement.querySelectorAll('nav a')[0].click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('main').textContent).toContain('Top 3 studios with winners');
  });

  it('clica em List no menu e mostra a tela da lista', async () => {
    fixture.nativeElement.querySelectorAll('nav a')[1].click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('main').textContent).toContain('List movies');
  });

  it('acessa um endereço que não existe e vai para o dashboard', async () => {
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/endereco-que-nao-existe');

    expect(router.url).toBe('/dashboard');
  });
});