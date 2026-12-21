import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IntervaloProdutoresComponent } from './intervalo-produtores.component';

describe('IntervaloProdutoresComponent', () => {
  let component: IntervaloProdutoresComponent;
  let fixture: ComponentFixture<IntervaloProdutoresComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IntervaloProdutoresComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IntervaloProdutoresComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
