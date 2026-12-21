import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EstudiosVitoriasComponent } from './estudios-vitorias.component';

describe('EstudiosVitoriasComponent', () => {
  let component: EstudiosVitoriasComponent;
  let fixture: ComponentFixture<EstudiosVitoriasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EstudiosVitoriasComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EstudiosVitoriasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
