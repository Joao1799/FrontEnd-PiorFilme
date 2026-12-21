import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VencedoresPorAnoComponent } from './vencedores-por-ano.component';

describe('VencedoresPorAnoComponent', () => {
  let component: VencedoresPorAnoComponent;
  let fixture: ComponentFixture<VencedoresPorAnoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VencedoresPorAnoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VencedoresPorAnoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
