import { TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { of, throwError } from 'rxjs';
import { FiltroFilmes } from '../filmes/filme.model';
import { FilmesService } from '../filmes/filmes.service';
import { ListaFilmesComponent } from './lista-filmes.component';

describe('ListaFilmesComponent', () => {

  const servicoFalso = {
    listarFilmes: (filtro: FiltroFilmes) => of({
      content: [{ id: 197, year: filtro.ano, title: 'Filme de teste', winner: filtro.vencedor === 'true' }],
      number: filtro.pagina,
      totalPages: 14
    })
  };

  it('abre a lista e mostra os filmes da primeira página', () => {
    TestBed.configureTestingModule({
      imports: [ReactiveFormsModule],
      declarations: [ListaFilmesComponent],
      providers: [{ provide: FilmesService, useValue: servicoFalso }]
    });

    const fixture = TestBed.createComponent(ListaFilmesComponent);
    fixture.detectChanges();

    const tabela = fixture.nativeElement.querySelector('tbody');
    expect(tabela.textContent).toContain('197');
    expect(tabela.textContent).toContain('Filme de teste');
    expect(tabela.textContent).toContain('No');

    const paginaAtual = fixture.nativeElement.querySelector('.atual');
    expect(paginaAtual.textContent.trim()).toBe('1');

    const botoes = fixture.nativeElement.querySelectorAll('.paginacao button');
    expect(botoes[0].disabled).toBe(true);
    expect(botoes[1].disabled).toBe(true);
  });

  it('clica em próxima e depois em última e mostra a página certa', () => {
    TestBed.configureTestingModule({
      imports: [ReactiveFormsModule],
      declarations: [ListaFilmesComponent],
      providers: [{ provide: FilmesService, useValue: servicoFalso }]
    });

    const fixture = TestBed.createComponent(ListaFilmesComponent);
    fixture.detectChanges();

    const botoes = fixture.nativeElement.querySelectorAll('.paginacao button');
    const proxima = botoes[7];
    const ultima = botoes[8];

    proxima.click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.atual').textContent.trim()).toBe('2');

    ultima.click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.atual').textContent.trim()).toBe('14');
    expect(proxima.disabled).toBe(true);
    expect(ultima.disabled).toBe(true);
  });

  it('clica na página 5 e mostra os números de 3 a 7 na paginação', () => {
    TestBed.configureTestingModule({
      imports: [ReactiveFormsModule],
      declarations: [ListaFilmesComponent],
      providers: [{ provide: FilmesService, useValue: servicoFalso }]
    });

    const fixture = TestBed.createComponent(ListaFilmesComponent);
    fixture.detectChanges();

    fixture.nativeElement.querySelectorAll('.paginacao button')[6].click();
    fixture.detectChanges();

    const botoes = fixture.nativeElement.querySelectorAll('.paginacao button');
    expect(botoes[2].textContent.trim()).toBe('3');
    expect(botoes[6].textContent.trim()).toBe('7');
  });

  it('filtra por ano e vencedor e volta para a primeira página', () => {
    TestBed.configureTestingModule({
      imports: [ReactiveFormsModule],
      declarations: [ListaFilmesComponent],
      providers: [{ provide: FilmesService, useValue: servicoFalso }]
    });

    const fixture = TestBed.createComponent(ListaFilmesComponent);
    fixture.detectChanges();

    fixture.nativeElement.querySelectorAll('.paginacao button')[8].click();
    fixture.detectChanges();

    const campoAno = fixture.nativeElement.querySelector('input');
    campoAno.value = '2015';
    campoAno.dispatchEvent(new Event('input'));
    campoAno.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    const tabela = fixture.nativeElement.querySelector('tbody');
    expect(tabela.textContent).toContain('2015');
    expect(fixture.nativeElement.querySelector('.atual').textContent.trim()).toBe('1');

    const campoVencedor = fixture.nativeElement.querySelector('select');
    campoVencedor.value = 'true';
    campoVencedor.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    expect(tabela.textContent).toContain('2015');
    expect(tabela.textContent).toContain('Yes');
  });

  it('recebe uma lista vazia e mostra a mensagem de nenhum resultado', () => {
    const servicoVazio = {
      listarFilmes: () => of({ content: [], number: 0, totalPages: 0 })
    };

    TestBed.configureTestingModule({
      imports: [ReactiveFormsModule],
      declarations: [ListaFilmesComponent],
      providers: [{ provide: FilmesService, useValue: servicoVazio }]
    });

    const fixture = TestBed.createComponent(ListaFilmesComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Resultados não encontrados.');
    expect(fixture.nativeElement.querySelector('.paginacao')).toBeNull();
  });

  it('falha na API e mostra a mensagem de erro dos filmes', () => {
    const servicoComErro = {
      listarFilmes: () => throwError(() => new Error())
    };

    TestBed.configureTestingModule({
      imports: [ReactiveFormsModule],
      declarations: [ListaFilmesComponent],
      providers: [{ provide: FilmesService, useValue: servicoComErro }]
    });

    const fixture = TestBed.createComponent(ListaFilmesComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Erro ao carregar os filmes.');
  });
});