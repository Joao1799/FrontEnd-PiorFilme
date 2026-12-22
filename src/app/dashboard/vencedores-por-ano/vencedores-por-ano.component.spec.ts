import { TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { of, throwError } from 'rxjs';
import { FilmesService } from '../../filmes/filmes.service';
import { VencedoresPorAnoComponent } from './vencedores-por-ano.component';

describe('VencedoresPorAnoComponent', () => {

  it('digita um ano, clica em Search e mostra na tabela o vencedor daquele ano', () => {
    const servicoFalso = {
      buscarVencedoresPorAno: (ano: number) => of([{ id: 197, year: ano, title: 'Filme vencedor' }])
    };

    TestBed.configureTestingModule({
      imports: [ReactiveFormsModule],
      declarations: [VencedoresPorAnoComponent],
      providers: [{ provide: FilmesService, useValue: servicoFalso }]
    });

    const fixture = TestBed.createComponent(VencedoresPorAnoComponent);
    fixture.detectChanges();

    const campo = fixture.nativeElement.querySelector('input');
    campo.value = '2018';
    campo.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    fixture.nativeElement.querySelector('button').click();
    fixture.detectChanges();

    const tabela = fixture.nativeElement.querySelector('tbody');
    expect(tabela.textContent).toContain('197');
    expect(tabela.textContent).toContain('2018');
    expect(tabela.textContent).toContain('Filme vencedor');
    expect(tabela.textContent).not.toContain('Nenhum vencedor encontrado.');
  });

  it('digita um ano sem vencedores, aperta Enter e mostra a mensagem de nenhum resultado', () => {
    const servicoFalso = {
      buscarVencedoresPorAno: () => of([])
    };

    TestBed.configureTestingModule({
      imports: [ReactiveFormsModule],
      declarations: [VencedoresPorAnoComponent],
      providers: [{ provide: FilmesService, useValue: servicoFalso }]
    });

    const fixture = TestBed.createComponent(VencedoresPorAnoComponent);
    fixture.detectChanges();

    const campo = fixture.nativeElement.querySelector('input');
    campo.value = '2050';
    campo.dispatchEvent(new Event('input'));
    campo.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter' }));
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Nenhum vencedor encontrado.');
  });

  it('simula falha na API e mostra a mensagem de erro dos vencedores', () => {
    const servicoFalso = {
      buscarVencedoresPorAno: () => throwError(() => new Error())
    };

    TestBed.configureTestingModule({
      imports: [ReactiveFormsModule],
      declarations: [VencedoresPorAnoComponent],
      providers: [{ provide: FilmesService, useValue: servicoFalso }]
    });

    const fixture = TestBed.createComponent(VencedoresPorAnoComponent);
    fixture.detectChanges();

    const campo = fixture.nativeElement.querySelector('input');
    campo.value = '2018';
    campo.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    fixture.nativeElement.querySelector('button').click();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Erro ao carregar os vencedores.');
  });

  it('abre a tela sem ano digitado e deixa o botão Search desabilitado', () => {
    TestBed.configureTestingModule({
      imports: [ReactiveFormsModule],
      declarations: [VencedoresPorAnoComponent],
      providers: [{ provide: FilmesService, useValue: {} }]
    });

    const fixture = TestBed.createComponent(VencedoresPorAnoComponent);
    fixture.detectChanges();

    const botao = fixture.nativeElement.querySelector('button');
    expect(botao.disabled).toBe(true);
  });
});